import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["user", "admin"], // 👈 only allow these values
      default: "user",         // 👈 default is user
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
