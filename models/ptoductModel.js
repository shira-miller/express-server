const mongoose = require("mongoose");
let ProductSchema = new mongoose.Schema({
    cat: {type:String, required:true},
    name: {type:String, required:true},
    price: {type:Number, required:true},
    image: {type:String, required:true}
})
exports.ProductModel = mongoose.model("products", ProductSchema);