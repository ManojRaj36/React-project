const express = require("express")
const bcrypt = require("bcrypt")
const path = require("path")
const crypto = require("crypto")
const jwt = require("jsonwebtoken")
const cors = require("cors")
require("dotenv").config({ path: path.join(__dirname, ".env") })
const connectionDB = require("./config/db")
const User = require("./models/user")
const ContactEnquiry = require("./models/contactEnquiry")
const {
    sendWelcomeEmail,
    sendPasswordResetEmail,
    sendContactConfirmationEmail,
    sendContactAdminEmail
} = require("./config/mail")
const app = express()
connectionDB()
const PORT = process.env.PORT || 5000;




app.use(cors({
    origin: [
        "https://react-project-sepia-theta.vercel.app",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174"
    ],
    credentials: true
}))

app.use(express.json({ limit: "10kb" }))

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const hashResetToken = (token) => crypto
    .createHash("sha256")
    .update(token)
    .digest("hex")

const authenticateToken = (req, res, next) => {
    const authorization = req.headers.authorization
    const token = authorization && authorization.startsWith("Bearer ")
        ? authorization.slice(7)
        : null

    if(!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        })
    }

    if(!process.env.JWT_SECRET) {
        return res.status(500).json({
            success: false,
            message: "Authentication is not configured"
        })
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET)
        next()
    } catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token"
        })
    }
}


app.get("/api/health" , (req,res) => {
    res.status(200).json({
        success : true,
        message : "Handyman backend is running !!!"
    })
    
})

app.post("/api/auth/register", async (req,res) => {
    try {
        const {name, email, password} = req.body

        if(!name || typeof name !== "string" || !name.trim() || !email || typeof email !== "string" || !password){
            return res.status(400).json({
                success : false,
                message : "All fields are required "
            })
        }

        const normalizedEmail = email.trim().toLowerCase()

        if(!emailPattern.test(normalizedEmail)){
            return res.status(400).json({
                success : false,
                message : "Invalid email"
            })
        }

        if(typeof password !== "string" || password.length < 8){
            return res.status(400).json({
                success: false,
                message : "Password must be at least 8 characters"
            })
        }

        const existingUser = await User.findOne({email: normalizedEmail});

        if(existingUser) {
            return res.status(409).json({
                success : false,
                message : "Email already registered"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password : hashedPassword
        })

        try {
            await sendWelcomeEmail(normalizedEmail, name.trim())
        } catch (emailError) {
            console.error("Welcome email failed:", emailError.message)
            return res.status(201).json({
                success : true,
                emailSent : false,
                message : "Registration successful, but the welcome email could not be sent"
            })
        }

        return res.status(201).json({
            success : true,
            emailSent : true,
            message : "Registration successful! Welcome email sent"
        })
    } catch (error) {
        if(error.code === 11000) {
            return res.status(409).json({
                success : false,
                message : "Email already registered"
            })
        }

        console.error("Registration failed:", error.message)
        return res.status(500).json({
            success : false,
            message : "Registration failed"
        })
    }
})

app.post("/api/auth/login", async (req, res) => {
    try {
        const {email, password} = req.body

        if(!email || typeof email !== "string" || !password || typeof password !== "string") {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        if(!emailPattern.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email"
            })
        }

        const user = await User.findOne({email: normalizedEmail})
        const passwordMatches = user
            ? await bcrypt.compare(password, user.password)
            : false

        if(!user || !passwordMatches) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        if(!process.env.JWT_SECRET) {
            return res.status(500).json({
                success: false,
                message: "Authentication is not configured"
            })
        }

        const token = jwt.sign(
            {id: user._id.toString(), email: user.email, name: user.name},
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_EXPIRES_IN || "1h"}
        )

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    } catch (error) {
        console.error("Login failed:", error.message)
        return res.status(500).json({
            success: false,
            message: "Login failed"
        })
    }
})

app.get("/api/auth/me", authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
        if(!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired authentication token"
            })
        }

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token"
        })
    }
})

app.post("/api/auth/forgot-password", async (req, res) => {
    const genericResponse = {
        success: true,
        message: "If an account exists for that email, a password reset link has been sent"
    }

    try {
        const {email} = req.body
        if(!email || typeof email !== "string") {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        if(!emailPattern.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email"
            })
        }

        const user = await User.findOne({email: normalizedEmail})
        if(user) {
            const resetToken = crypto.randomBytes(32).toString("hex")
            user.resetPasswordTokenHash = hashResetToken(resetToken)
            user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000)
            await user.save()

            try {
                await sendPasswordResetEmail(user.email, resetToken)
            } catch (emailError) {
                console.error("Password reset email failed:", emailError.message)
            }
        }

        return res.status(200).json(genericResponse)
    } catch (error) {
        console.error("Forgot password failed:", error.message)
        return res.status(500).json({
            success: false,
            message: "Password reset request failed"
        })
    }
})

app.post("/api/auth/reset-password/validate", async (req, res) => {
    try {
        const {token} = req.body
        if(!token || typeof token !== "string") {
            return res.status(400).json({
                success: false,
                message: "Reset token is required"
            })
        }

        const user = await User.findOne({
            resetPasswordTokenHash: hashResetToken(token),
            resetPasswordExpires: {$gt: new Date()}
        }).select("+resetPasswordTokenHash +resetPasswordExpires")

        if(!user) {
            return res.status(400).json({
                success: false,
                message: "Reset link is invalid or has expired"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Reset token is valid"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Reset token validation failed"
        })
    }
})

app.post("/api/auth/reset-password", async (req, res) => {
    try {
        const {token, password} = req.body
        if(!token || typeof token !== "string" || !password || typeof password !== "string") {
            return res.status(400).json({
                success: false,
                message: "Reset token and new password are required"
            })
        }

        if(password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            })
        }

        const resetTokenHash = hashResetToken(token)
        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.findOneAndUpdate({
            resetPasswordTokenHash: resetTokenHash,
            resetPasswordExpires: {$gt: new Date()}
        }, {
            $set: {password: hashedPassword},
            $unset: {
                resetPasswordTokenHash: 1,
                resetPasswordExpires: 1
            }
        }, {
            new: true
        })

        if(!user) {
            return res.status(400).json({
                success: false,
                message: "Reset link is invalid or has expired"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Password reset successful"
        })
    } catch (error) {
        console.error("Password reset failed:", error.message)
        return res.status(500).json({
            success: false,
            message: "Password reset failed"
        })
    }
})

const sanitizeContactText = (value) => String(value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()

app.post("/api/contact", async (req, res) => {
    try {
        const body = req.body && typeof req.body === "object" ? req.body : {}
        const firstName = sanitizeContactText(body.firstName || "")
        const lastName = sanitizeContactText(body.lastName || "")
        const email = sanitizeContactText(body.email || "").toLowerCase()
        const phone = sanitizeContactText(body.phone || "")
        const service = sanitizeContactText(body.service || "")
        const message = sanitizeContactText(body.message || "")

        if (!firstName || !lastName || !email || !phone || !service || !message) {
            return res.status(400).json({
                success: false,
                message: "All contact fields are required"
            })
        }

        if (firstName.length > 50 || lastName.length > 50) {
            return res.status(400).json({
                success: false,
                message: "Names must be 50 characters or fewer"
            })
        }

        if (!emailPattern.test(email) || email.length > 254) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address"
            })
        }

        const phoneDigits = phone.replace(/\D/g, "")
        if (!/^[+]?[\d\s()-]{7,30}$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
            return res.status(400).json({
                success: false,
                message: "Invalid phone number"
            })
        }

        if (message.length < 10 || message.length > 2000) {
            return res.status(400).json({
                success: false,
                message: "Message must be between 10 and 2000 characters"
            })
        }

        const allowedServices = [
            "Carpentry", "Flooring", "Painting", "Electrical", "Remodeling",
            "Plumbing", "Cleaning", "Assembly", "Other"
        ]
        if (!allowedServices.includes(service)) {
            return res.status(400).json({
                success: false,
                message: "Invalid service selection"
            })
        }

        const enquiryId = `HME-${crypto.randomBytes(6).toString("hex").toUpperCase()}`
        const enquiry = await ContactEnquiry.create({
            enquiryId,
            firstName,
            lastName,
            email,
            phone,
            service,
            message,
            status: "new"
        })

        const submittedAt = enquiry.createdAt.toISOString()
        let confirmationSent = false
        let adminSent = false

        try {
            await sendContactConfirmationEmail({
                recipientEmail: email,
                recipientName: firstName,
                service,
                message,
                enquiryId,
                submittedAt
            })
            confirmationSent = true
        } catch (emailError) {
            console.error("Contact confirmation email failed:", emailError.message)
        }

        try {
            await sendContactAdminEmail({
                enquiryId,
                firstName,
                lastName,
                email,
                phone,
                service,
                message,
                submittedAt
            })
            adminSent = true
        } catch (emailError) {
            console.error("Contact admin notification email failed:", emailError.message)
        }

        const emailSent = confirmationSent && adminSent
        return res.status(201).json({
            success: true,
            emailSent,
            confirmationEmailSent: confirmationSent,
            adminEmailSent: adminSent,
            enquiryId,
            message: emailSent
                ? "Enquiry saved and emails sent"
                : "Enquiry saved successfully, but one or more emails could not be sent"
        })
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid contact enquiry"
            })
        }

        console.error("Contact enquiry failed:", error.message)
        return res.status(500).json({
            success: false,
            message: "Contact enquiry could not be saved"
        })
    }
})

app.listen(PORT, ()=> {
    console.log("Express connected Successfully! " , PORT)
})