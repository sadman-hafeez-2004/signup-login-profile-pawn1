const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true
    },
    birth:{
        type:Date,
        required:true
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    cover:{
        fileName:String,
        path:String,
        size:Number
    },
    profile:{
        fileName:String,
        path:String,
        size:Number
    },
    agree:{
        type:Boolean,
        require:true,
        select:false
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
