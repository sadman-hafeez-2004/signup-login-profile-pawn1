const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const logIn = async (req, res) => {

    const {email, password} = req.body
    if(!email || !password){
        return res.status(400).send({
            success:false,
            message:"Please give right info"
        });
    };

    const user = await User.findOne({email}).select("+password");
    if(!user){
        return res.status(400).send({
            success:false,
            message:"User not found"
        });
    };

    const isMatchPass = await bcrypt.compare(password, user.password);
    if(!isMatchPass){
        return res.status(400).send({
            success:false,
            message:"Password worng"
        });
    };

    const token = jwt.sign(
        {id: user._id, email: user.email},
        process.env.SECRET_KEY,
        {expiresIn: "7d"}
    );

    res.status(200).send({
        success:true,
        message:"Log in successful",
        token
    });

}

module.exports = logIn;
