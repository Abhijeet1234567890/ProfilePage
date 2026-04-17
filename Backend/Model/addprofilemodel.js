import mongoose from "mongoose";
import { addprofileschema } from "../Schema/addprofile.js";

export const AddProfileModel= mongoose.model("addprofiles",addprofileschema);
