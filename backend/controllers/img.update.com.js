const User = require('../models/user.model');
const fs = require('fs');

const updateProfile = async (req, res) => {
    try{
        const userId = req.user.id;

        let updateData = {};

        //profile
        if(req.files.profile){
            const file = req.files.profile[0];

            updateData.profile = {
                fileName: file.filename,
                path: file.path,
                size: file.size,
            };
        }

        //cover
        if(req.files.cover){
            const file = req.files.cover[0];

            updateData.cover = {
                fileName: file.filename,
                path: file.path,
                size: file.size
            };
        }

        const user = await User.findByIdAndUpdate(
            userId,
            updateData,
            {returnDocument: 'after'}
        )

        res.status(200).send({
            success: true,
            message: "Profile updated success",
            user
        });

    }catch(error){
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
}

module.exports = updateProfile;
