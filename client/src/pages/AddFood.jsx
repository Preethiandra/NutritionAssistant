import { useState } from "react";
import { useNavigate } from "react-router-dom";


const foodDatabase = {
  Apple: {
    calories: 95,
    protein: 0.5,
    carbs: 25
  },

  Banana: {
    calories: 105,
    protein: 1.3,
    carbs: 27
  },

  Rice: {
    calories: 205,
    protein: 4.3,
    carbs: 45
  },

  Egg: {
    calories: 78,
    protein: 6,
    carbs: 0.6
  },

  Milk: {
    calories: 120,
    protein: 8,
    carbs: 12
  }
};


function AddFood({ addFood }) {

  const navigate = useNavigate();


  const [food, setFood] = useState({
    name: "",
    calories: "",
    protein: "",
    carbs: ""
  });



  const selectFood = (e) => {

    const selected = e.target.value;


    if (foodDatabase[selected]) {

      setFood({
        name: selected,
        calories: foodDatabase[selected].calories,
        protein: foodDatabase[selected].protein,
        carbs: foodDatabase[selected].carbs
      });

    }

  };



  const handleAddFood = () => {

    addFood(food);

    alert("Food Added Successfully!");

    navigate("/dashboard");

  };



  return (

    <div className="container mt-5">

      <h2 className="text-center text-success">
        Add Food
      </h2>



      <div
        className="card shadow p-4 mx-auto"
        style={{maxWidth:"450px"}}
      >


        <select
          className="form-control my-3"
          onChange={selectFood}
        >

          <option>
            Select Food
          </option>

          <option>
            Apple
          </option>

          <option>
            Banana
          </option>

          <option>
            Rice
          </option>

          <option>
            Egg
          </option>

          <option>
            Milk
          </option>

        </select>



        <input
          className="form-control my-3"
          placeholder="Food Name"
          value={food.name}
          readOnly
        />



        <input
          className="form-control my-3"
          placeholder="Calories"
          value={food.calories}
          readOnly
        />



        <input
          className="form-control my-3"
          placeholder="Protein"
          value={food.protein}
          readOnly
        />



        <input
          className="form-control my-3"
          placeholder="Carbs"
          value={food.carbs}
          readOnly
        />



        <button
          className="btn btn-success"
          onClick={handleAddFood}
        >
          Add Food
        </button>


      </div>

    </div>

  );
}


export default AddFood;