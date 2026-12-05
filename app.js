//requirements
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const registerRouter = require("./router/auth");

app.use(bodyParser.json());
app.use(cors());

//routes
app.use("/api/auth", registerRouter);
module.exports = app;
