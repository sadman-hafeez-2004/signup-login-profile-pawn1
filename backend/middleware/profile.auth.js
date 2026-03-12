const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    const tokenHeader = req.headers.authorization;
    const token = tokenHeader.split(" ")[1];

    if(!token){
        return res.status(401).send({
            success:false,
            message:"Token not found"
        });
    };

    try{
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = decoded;
        next();
    }catch(err){
        return res.status(400).send({
            success:false,
            message:"Token not valied",
            error:err
        });
    }

}

module.exports = auth;
