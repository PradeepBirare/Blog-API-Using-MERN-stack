const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("MongoDB connected");
}).catch((err) => {
  console.log(err);
});

app.use("/posts", require("./routes/postRoutes"));
app.use("/comments", require("./routes/commentRoutes"));
app.use("/categories", require("./routes/categoryRoutes"));

const PORT = process.env.Port || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});