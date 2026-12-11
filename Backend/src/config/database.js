const mongoose = require("mongoose");

async function connectToDB() {
    try{
        await mongoose.connect(process.env.MONGO_DB)

    console.log("Connected to Database");
    }
    catch(err){
        console.log(err)
    }

}

module.exports = connectToDB;