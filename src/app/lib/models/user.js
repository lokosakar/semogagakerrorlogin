// src/lib/models/User.js
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "member" },
  avatar: { type: String },
  createdAt: { type: Date, default: Date.now },
});

// Cek apakah model sudah ada biar gak error saat reload
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;