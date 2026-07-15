const express = require("express");
const router = express.Router();

console.log("MEAL ROUTES FILE LOADED");

router.post("/add", (req, res) => {
  res.json({
    message: "Meal API working"
  });
});

module.exports = router;