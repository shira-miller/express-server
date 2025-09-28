const mongoose=require("mongoose");
const Joi = require("joi");
const FoodSchema= new mongoose.Schema({
    name:{type:String, required:true},
    price:{type:Number, required:true},
    cal:{type:Number, required:true}
})

exports.FoodModel=mongoose.model("foods", FoodSchema);
exports.validateFood=(food)=>{
    const schema=Joi.object({
        name:Joi.string().min(3).max(20).required(),
        price:Joi.number().min(1).max(1000).required(),
        cal:Joi.number().min(0).max(1000).required()
    })
    return schema.validate(food);
}