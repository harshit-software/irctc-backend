const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("IRCTC App is running");
});

app.get("/health", (req, res) => {
  res.send("Health is OK");
});

module.exports = app;
