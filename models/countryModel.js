const mongoose=require("mongoose");
let CountrySchema=new mongoose.Schema({
    name:{type:String, required:true},
    capital:{type:String, required:true},
    population:{type:Number, required:true},
    image:{type:String, required:true}
})
exports.CountryModel=mongoose.model("countries", CountrySchema);