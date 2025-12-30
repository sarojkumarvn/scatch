const mongoose = require('mongoose');

const ownerSchema = mongoose.Schema({   
    fullname : {
        type : String  ,
        required : true,
        minLength : 3,
        maxLength : 50,
        trim : true
    } ,
    email : String ,
    password : String ,
    prouctList : {
        type  : Array ,
        default : []
    } ,
    productname : String ,
    image : String , 
    price : Number ,
    discount : Number ,
    bgclr : String ,
    panelclr : String ,
    textclr : String  
})

module.exports = mongoose.model("ownerSchema" ,  ownerSchema);