const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const fs = require('fs')

const signUp = async (req, res) => {
    const {name, email, phone, birth, password, agree} = req.body;

    if(!name || !email || !password || !phone || !birth || !agree){
        return res.status(400).send({
                success:false,
                message:"Field can't be empty",
        });
    };

    const isExist = await User.findOne({email});

    if(isExist){
        if(req.files.cover){
            fs.unlinkSync(req.files.cover[0].path);
        }
        if(req.files.profile){
            fs.unlinkSync(req.files.profile[0].path);
        }
        return res.status(401).send({
            success:false,
            message:"User already exist"
        });
    };

    const hashPass = await bcrypt.hash(password, 10);

    const coverFile = req.files.cover ? req.files.cover[0] : null;
    const profileFile = req.files.profile ? req.files.profile[0] : null;

    const coverData = coverFile ? {
        fileName: coverFile.filename,
        path: coverFile.path,
        size: coverFile.size
    } : null;
    const profileData = profileFile ? {
        fileName: profileFile.filename,
        path: profileFile.path,
        size: profileFile.size
    } : null;

    const userCreate = new User({
        name,
        email,
        phone,
        birth,
        password: hashPass,
        cover: coverData,
        profile: profileData,
        agree
    });

    await userCreate.save();

    res.status(201).send({
        success:true,
        message:"User created successfull"
    })

}

module.exports = signUp;
