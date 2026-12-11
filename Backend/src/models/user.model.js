const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

userModel = mongoose.model("User", userSchema); // Mongoose have a method called model, which states that in which collection we are gonna save our data, the schema which is gonna stored in that collection is gonna be userSchema

module.exports = userModel;