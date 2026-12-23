const mongoose = require("mongoose")


const connectionDB = async () => {
    await 
    mongoose.connect("mongodb://127.0.0.1:27017/handyman");
    console.log("mongoDB connected successfully")
}



module.exports = connectionDB

