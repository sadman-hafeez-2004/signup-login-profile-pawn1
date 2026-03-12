const User = require('../models/user.model');

const profile = async (req, res) => {

    const user = await User.findById(req.user.id);

    res.status(200).send({
        success:true,
        message:"User data",
        user
    });
};

module.exports = profile;