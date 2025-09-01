const mongoose = require("mongoose");

const connectDB = async ()=>{
    await mongoose.connect("mongodb+srv://coc7058484601:mohitsing@connecto.0lh4khr.mongodb.net/Connecto");
}

module.exports = {
    connectDB
}