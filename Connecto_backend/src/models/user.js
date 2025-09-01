const mongoose = require("mongoose")
const validator = require("validator");

const userSchema = mongoose.Schema({
    firstName : {
        type : String,
        required : true,
        maxLength : 12,
    },
    lastName : {
        type : String,
        required : true,
        maxLength : 12,
    },
    email :{
        type : String,
        required : true,
        index: {
            unique: true// email must be unique
        },
        lowercase : true,
        trim : true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Invalid Email");
            }
        }
    },
    password :{
        type : String,
        required : true, //ensures password must be required while signing up
        minLength : 8, // If the type is string use minLength and if the type is number use min
        trim : true, // if user entered spaces in email then this will remove it
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("Enter Strong Passwoed");
            }
        }
    },
    followers: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    following: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    bio:{
        type:String,
        default:"This is a default bio of user"
    },
    photourl : {
        type : String,
    }
},{
    timestamps : true,
});

module.exports = mongoose.model("User",userSchema);