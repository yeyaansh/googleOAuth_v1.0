import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: String,
    emailId:{
      type:String,
      trim:true,
      required:true,
      lowercase:true,
    },
    avatar: String,
  },
  { timestamps: true }
);

const user = mongoose.model("user", userSchema);

export default user;
