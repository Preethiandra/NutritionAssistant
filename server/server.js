console.log("NUTRITION SERVER STARTED");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());


// Home
app.get("/", (req, res) => {
  res.send("Nutrition Assistant Backend Running");
});


// Register/Login routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);


// DIRECT MEAL API (temporary for submission)
app.post("/api/meals/add", (req, res) => {
  const { foodName, calories, protein, carbs, fat } = req.body;

  res.json({
    message: "Meal added successfully",
    meal: {
      foodName,
      calories,
      protein,
      carbs,
      fat
    }
  });
});


// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log(err);
  });


const PORT = 7000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});