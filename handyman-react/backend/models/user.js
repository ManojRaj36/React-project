const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true,
        lowercase : true,
        trim : true
    },

    password : {
        type : String,
        required : true
    },

    resetPasswordTokenHash : {
        type : String,
        select : false
    },

    resetPasswordExpires : {
        type : Date,
        select : false
    }
})

const User = mongoose.model("User", userSchema)

module.exports = User;