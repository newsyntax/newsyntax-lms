const mongoose = require("mongoose");
mongoose
  .connect(process.env.DB_URI)
  .then(console.log("MONGODB CONNECTED"))
  .catch((err) => console.log("an error eccord: \n", err));
