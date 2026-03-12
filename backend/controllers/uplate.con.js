const User = require('../models/user.model');
const bcrypt = require('bcrypt');

const update = async (req, res) => {

    const userId = req.user.id;

    try {

        const data = {};

        if(req.body.name) data.name = req.body.name;
        if(req.body.email) data.email = req.body.email;
        if(req.body.phone) data.phone = req.body.phone;
        if(req.body.birth) data.birth = req.body.birth;

        // password থাকলে hash করবো
        if(req.body.password){
            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            data.password = hashedPassword;
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            data,
            { returnDocument: 'after' }
        );

        if(!updatedUser){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }

        // password response এ পাঠাবো না
        updatedUser.password = undefined;

        res.json({
            success:true,
            message:"User updated successfully",
            user: updatedUser
        });

    } catch(err){

        console.log(err);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });
    }
}

module.exports = update;