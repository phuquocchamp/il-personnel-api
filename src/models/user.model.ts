import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  age: { type: Number, required: true },
  location: { type: String },
  job: { type: String },
  avatarUrl: { type: String }
});

export const User = mongoose.model("User", UserSchema);
