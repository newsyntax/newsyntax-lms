//requirements
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const registerRouter = require("./router/auth");
const usersRouter = require("./router/user");

app.use(bodyParser.json());
app.use(cors());

//routes
app.use("/api/auth", registerRouter);
app.use("/api/users", usersRouter);
module.exports = app;
