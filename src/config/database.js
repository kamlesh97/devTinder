const mongoose = require("mongoose");

const connectDb = async () => {
  await mongoose.connect(
    "mongodb+srv://rudhir97_db_user:FOfd5bCH2iXlefa8@devtinder.yzohmp3.mongodb.net/devTinder",
  );
};



module.exports = {connectDb}