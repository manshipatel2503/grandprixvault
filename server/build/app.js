"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const f1sync_1 = require("./services/f1sync");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
app.use(express_1.default.json());
const fetchSeasonsData = async () => {
    const data = await (0, f1sync_1.fetchSeasons)();
    console.log("fetched seasons", data);
};
const fetchDriverData = async () => {
    const data = await (0, f1sync_1.fetchDriverStandings)();
    console.log("driver outstandings", data);
};
fetchDriverData();
exports.default = app;
//# sourceMappingURL=app.js.map