const app = require("./app");
require("dotenv").config();
require("./config/db");

app.listen(process.env.PORT, () => {
  console.log("SERVER IS RUNNING");
});
