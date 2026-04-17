import dotenv from "dotenv";
dotenv.config();
import express from 'express';
//we cant create direct Route using express first we can dicler with veriable
const app=express();
import { AddProfileModel } from './Model/addprofilemodel.js';

/* It Give Permission chrom */
import cors from 'cors';

/* Use Is the Multiperpose Function  */
app.use(cors());

import mongoose from 'mongoose';
/* Connect mongodb database  */
await mongoose.connect(process.env.MONGO_URL);
console.log("Mongodb is Connected");

/* Encode The Form when we fill */
app.use(express.urlencoded({extended:true}));

/* Give The Data From Body In Json Format */
app.use(express.json());


/* For Inserting Profile  */
app.post("/addprofile", async (req, resp) => {

    const Regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    const { name, email, phone, address } = req.body;

    // validation
    if (!name || !email || !phone || !address) {
        return resp.status(400).json({
            message: "All fields are required"
        });
    }

    //  email validation
    if (!Regex.test(email)) {
        return resp.status(400).json({
            message: "Invalid Email Format"
        });
    }

    //  phone validation
    if (!phoneRegex.test(phone)) {
        return resp.status(400).json({
            message: "Invalid Phone Format"
        });
    }

    try {

        const finduser = await AddProfileModel.findOne({ email });

        if (finduser) {
            return resp.status(400).json({
                message: "User already exists"
            });
        }

        const result = await AddProfileModel.create({
            name,
            email,
            phone,
            address
        });

        resp.status(201).json({
            message: "Profile added successfully",
            profile: result
        });

    } catch (err) {
        console.log(err);
        resp.status(500).json({
            message: err.message
        });
    }
});
/* Profile List */


app.get("/getprofile",async(req,resp)=>{

    try{

        const result= await AddProfileModel.find();
        
        /* For Check Data Come Or not */
        // console.log(result);
        resp.status(200).json({
            Message:"Data Is Found",

            result
        })


    }
    
    catch (err) {
  console.log(err);
  resp.status(500).json({
    message: err.message
  });
}
});

/* View Profile */

app.get("/viewprofile/:id",async(req,resp)=>{

    /* Get Dynamic Id From Params */

    const {id}= req.params;

    try{


        const result= await AddProfileModel.findById(id);
        

        resp.status(200).json({

            Message:"Data Is Found",
            result
        })
    }
    catch (err) {
  console.log(err);
  resp.status(500).json({
    message: err.message
  });
}

});

/* Delete Profile */

app.delete("/deleteprofile/:id",async(req,resp)=>{

    const {id}=req.params;
    try{

        const result= await AddProfileModel.deleteOne({_id:id});

        resp.status(200).json({

            Message:"Data Is Deleted",
            result
        })

    }
    
    catch (err) {
  console.log(err);
  resp.status(500).json({
    message: err.message
  });
}
});

/* Edit Profile */



app.put("/editprofile/:id",async(req,resp)=>{


    const {id}=req.params;
    try
    {

        const result= await AddProfileModel.updateOne({_id:id},
            {$set:req.body}
        )

        resp.status(200).json({

            Message:"Data Is Update",
            result
        })

    }catch (err) {
  console.log(err);
  resp.status(500).json({
    message: err.message
  });
}

});


/* Server Run  */
const PORT = process.env.PORT || 2000;

app.listen(PORT, () => {
  console.log(`Server run on ${PORT}`);
});