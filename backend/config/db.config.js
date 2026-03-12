const mongoose = require('mongoose');

const DBC = () => {
    try{
        mongoose.connect(process.env.DBURL);
        console.log('DB connected.')
    }catch(err){
        console.log("DB not cannected");
        console.log("Error:" + err);
    }
}

module.exports = DBC;
