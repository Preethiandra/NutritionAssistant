import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddFood from "./pages/AddFood";
import Profile from "./pages/Profile";


function App() {

  const [foodList, setFoodList] = useState(() => {
    const savedFood = localStorage.getItem("foodList");

    return savedFood ? JSON.parse(savedFood) : [];
  });


  const [water, setWater] = useState(() => {
    const savedWater = localStorage.getItem("water");

    return savedWater ? Number(savedWater) : 0;
  });


  const addFood = (food) => {

    const updatedFood = [...foodList, food];

    setFoodList(updatedFood);

    localStorage.setItem(
      "foodList",
      JSON.stringify(updatedFood)
    );
  };


  const deleteFood = (index) => {

    const updatedFood = foodList.filter(
      (food, i) => i !== index
    );

    setFoodList(updatedFood);

    localStorage.setItem(
      "foodList",
      JSON.stringify(updatedFood)
    );
  };


  const addWater = () => {

    const updatedWater = water + 1;

    setWater(updatedWater);

    localStorage.setItem(
      "water",
      updatedWater
    );
  };


  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />


        <Route
  path="/dashboard"
  element={<Dashboard />}
/>


        <Route
          path="/add-food"
          element={
            <AddFood
              addFood={addFood}
            />
          }
        />


        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;