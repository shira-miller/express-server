const express = require("express");
const { CountryModel } = require("../models/countryModel");
const router = express.Router();
router.get("/", async (req, res) => {
    let countries=await CountryModel.find();
    res.json(countries);
})
router.post("/", async (req, res) => {
    let newCountry=new CountryModel(req.body);
    await newCountry.save();
    res.json(newCountry);
})
router.delete("/:id", async (req, res) => {
    let id = req.params.id;
    await CountryModel.deleteOne({_id:id});
    res.json({msg:"deleted"});
})
module.exports = router;