const cookieParser = require("cookie-parser");
const express = require("express");
const app = express();
const path = require("path")
const userRoutes = require("./routes/userRoutes");
const ownerRoutes = require("./routes/ownerRoutes");
const productRoutes = require("./routes/productRoutes");

const db = require("./config/mongoose-connect");



app.set("view engine" , "ejs");
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended : true}));
app.use(express.static(path.join(__dirname , "public")))

app.use("/users" , userRoutes);
app.use("/owners" , ownerRoutes);
app.use("/products" , productRoutes);

app.get("/" , (req ,res)=>{
    res.send("HEY");
})



app.listen(3000 , (req ,res) =>{
    console.log("Server is Running on Port 3000.");
})

