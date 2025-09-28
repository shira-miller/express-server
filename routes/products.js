const express = require("express");
const { ProductModel } = require("../models/ptoductModel");
const router = express.Router();
router.get("/", async (req, res) => {
    let Products = await ProductModel.find();
    res.json(Products);
})
router.get("/:id", async (req, res) => {
    let id = req.params.id;
    let product = await ProductModel.findOne({ _id: id });
    res.json(product);
})
router.post("/", async (req, res) => {
    let newProduct = new ProductModel(req.body);
    await newProduct.save();
    res.json(newProduct);
})
router.delete("/:id", async (req, res) => {
    let id = req.params.id;
    await ProductModel.deleteOne({ _id: id });
    res.json({ msg: "deleted" });
})
module.exports = router;