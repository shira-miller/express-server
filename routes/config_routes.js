const indexR=require("./index");
const productsR=require("./products");
const vipR=require("./vip");
const countryR=require("./country");
const foodR=require("./foods");
exports.routesInit=(app)=>{
    app.use("/", indexR);
    app.use("/products", productsR);
    app.use("/vip", vipR);
    app.use("/countries", countryR);
    app.use("/foods", foodR);
}