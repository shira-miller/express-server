const express = require("express");
const path = require("path");
const http = require("http");
const { routesInit } = require("./config_routes");
const app1 = express();
routesInit(app1);
const server1 = http.createServer(app1);
let port1 = process.env.PORT || "3001";
server1.listen(port1);