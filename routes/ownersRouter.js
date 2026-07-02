const express = require('express');
const router = express.Router();
const ownerModel = require("../models/owner-model");

router.get("/admin", function(req,res){
    let success = req.flash("success");
    res.render("createproducts", {success});
})
//adding first check point is this a development env or not
if(process.env.NODE_ENV === "development"){
router.post("/create", async function(req,res){      //this route will run only in development phase
    let owners = await ownerModel.find();
    if(owners.length>0){
        return res
        .status(501)
        .send("you dont have the permission to create a new owner");
    }
    let { fullname, email, password} = req.body;   //ye sari info body se aa rhi hogi
    let createdOwner = await ownerModel.create({
        fullname,
        email,
        password
    });
    res.status(201).send(createdOwner);
})
}

module.exports = router;