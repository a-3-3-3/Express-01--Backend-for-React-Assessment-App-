import { Schema, model } from "mongoose";

const MemberSchema = new Schema({
  name: { type: String, require: true },
  lastname: { type: String, require: true },
  position: { type: String, require: true },
  // createdOn: { type: Date, default: new Date().getTime() },
}// ,
  // { timestamps: true }
);

export const Member = model("Model", MemberSchema)

