const mongoose = require("mongoose");
require("dotenv").config();

module.exports = async (app) => {
  try {
    mongoose.connect(process.env.MONGODB_URI);
    const db = mongoose.connection;
    db.on("connected", () => {
      console.log("DB Connected");
    });
    db.on("error", () => {
      console.log("Database Error");
    });
    db.on("disconnected", () => {
      console.log("DB Disconnected");
    });
    app.listen(process.env.PORT || 3000, () => {
      console.log(
        `Server is running on http://localhost:${process.env.PORT || 8000}/`
      );
      // console.log(`Db Connected`);
    });
  } catch (error) {
    if (
      error?.message?.includes(
        'The `uri` parameter to `openUri()` must be a string, got "undefined".'
      )
    ) {
      console.log("Please add the MONGODB_URI in the .env file");
      return;
    }
    console.log(error);
  }
};
