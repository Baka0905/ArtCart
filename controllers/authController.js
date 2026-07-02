const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {genrateToken} = require("../utils/generateToken");

module.exports.registerUser = async function(req,res){
    try{
    let{email, password , fullname}=req.body;
    let user = await userModel.findOne({email:email});
    if(user){
        return res.status(401).send("user already exist");
    }

    bcrypt.genSalt(10, function(err, salt){
        bcrypt.hash(password, salt , async function(err , hash){
            if(err){return res.send(err.message);}
            else{
                    let user = await userModel.create({
                        email,
                        password: hash,
                        fullname
                    });
                    let token = genrateToken(user);
                    res.cookie("token", token);
                    res.send("user is created")
                }   
        });
    });
    }catch (err) {
        res.send(err.message);
    }
}

module.exports.loginUser = async function(req,res){
    let{email,password} = req.body;

    let user = await userModel.findOne({email:email});
    if (!user) return res.send("incorrect user or password");

    bcrypt.compare(password, user.password , function(err, result){
         if (err) {
        console.log(err);
        return res.redirect("/");
    }
        if(result){
        let token = genrateToken(user);
        res.cookie("token", token);
        res.redirect("/shop");
        }else{
            req.flash("error","email or password incorrect");
            return res.redirect("/");
        }
    } )
}

module.exports.logout = function (req, res){
    res.cookie("token"," ");
    res.redirect("/");
};