const Meal = require("../models/Meal");

// Add Meal
const addMeal = async (req, res) => {
  try {
    const meal = await Meal.create(req.body);

    res.status(201).json({
      message: "Meal added successfully",
      meal,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addMeal,
};