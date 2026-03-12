const User = require('../models/user.model');

const home = async (req, res) => {
    const users = await User.find();

    res.status(200).send({
        success:true,
        message:"All user data",
        users
    });
}

module.exports = home;
