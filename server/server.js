const express = require("express");
const cors = require("cors");
 dotenv = require("dotenv").config();

const connectDB = require("./config/db.js");


const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes.js"))

connectDB();

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
})