const express = require("express");
const { FoodModel, validateFood } = require("../models/FoodModel");
const { route } = require(".");
const router = express.Router();
router.get("/", async (req, res) => {
    let foods=await FoodModel.find();
    res.json(foods);
})
router.post("/", async (req, res) => {
    const {error}=validateFood(req.body);
    if(error) return res.status(400).json(error.details[0].message);
    try {
    let newFood=new FoodModel(req.body);
    await newFood.save();
    res.status(201).json(newFood);
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"err",error});
    }
})
router.delete("/:id", async (req, res) => {
    try {
    let id = req.params.id;
    const food=await FoodModel.deleteOne({_id:id});
    res.json(food);
    } catch (error) {
        res.status(500).json({msg:"err",error});
    }
})
router.put("/:id", async (req, res) => {
    const {error}=validateFood(req.body);
    if(error) return res.status(400).json(error.details[0].message);
    try {
    let id = req.params.id;
    const food=await FoodModel.updateOne({_id:id}, req.body);  
    res.json(food);
    }
    catch (error) {
        res.status(500).json({msg:"err",error});
    }
})

module.exports = router;