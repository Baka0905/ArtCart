require("dotenv").config();
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");
const flash = require("connect-flash");
const expressSession = require("express-session");


const usersRouter = require("./routes/usersRouter");
const ownersRouter = require("./routes/ownersRouter");
const productRouter = require("./routes/productsRouter");
const indexRouter = require("./routes/index");


app.set("view engine", "ejs");

const db = require("./config/mongoose-connection");

app.use(expressSession({    
        secret: process.env.EXPRESS_SESSION_SECRET,                        //flash session par kaam krta h 
        resave: false,
        saveUninitialized:false
    })
);
app.use(flash());


app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.use("/owners", ownersRouter);
app.use("/products", productRouter);
app.use("/users", usersRouter);
app.use("/", indexRouter);

app.listen(3000);