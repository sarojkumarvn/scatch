const mongoose = require("mongoose");


const productSchema = mongoose.Schema({
    productName : String  ,
    image : String , 
    price : Number ,
    discount : Number ,
    isadmin : Boolean  ,
    bgcolor : String ,
    panelcolor : String ,
    textcolor : String  
    
})

module.exports = mongoose.model("productSchema" ,  productSchema);