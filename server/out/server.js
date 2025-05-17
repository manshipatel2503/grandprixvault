"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var dotenv_1 = require("dotenv");
var app_ts_1 = require("./app.ts");
dotenv_1.default.config();
app_ts_1.default.get("/", function (req, res) {
    res.send("hello I am here.......");
});
app_ts_1.default
    .listen(process.env.PORT, function () {
    console.log("your server is running");
})
    .on("error", function (e) { return console.log(e); });
