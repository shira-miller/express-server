const indexR=require("./shopIndex");
const shopR=require("./shopRoute");
exports.routesInit=(app)=>{
    app.use("/", indexR);
    app.use("/shop", shopR);
}