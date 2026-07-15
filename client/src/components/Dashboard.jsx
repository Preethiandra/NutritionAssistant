import { useNavigate } from "react-router-dom";

function Dashboard({ foodList, deleteFood, water, addWater }) {

  const navigate = useNavigate();

  const calorieGoal = 2000;
  const waterGoal = 10;


  const totalCalories = foodList.reduce(
    (total, food) => total + Number(food.calories),
    0
  );


  const calorieProgress =
    Math.min((totalCalories / calorieGoal) * 100, 100);


  const waterProgress =
    Math.min((water / waterGoal) * 100, 100);


  return (
    <div className="container mt-5">

      <h1 className="text-center text-success">
        Nutrition Dashboard
      </h1>

      <p className="text-center">
        Welcome to your Nutrition Assistant!
      </p>


      <div className="row mt-4">


        <div className="col-md-4">
          <div className="card shadow p-3 text-center">

            <h3>🔥 Calories</h3>

            <h4>
              {totalCalories} kcal
            </h4>

          </div>
        </div>



        <div className="col-md-4">
          <div className="card shadow p-3 text-center">

            <h3>💧 Water</h3>

            <h4>
              {water} glasses
            </h4>

            <button
              className="btn btn-primary mt-2"
              onClick={addWater}
            >
              Add Water
            </button>

          </div>
        </div>



        <div className="col-md-4">
          <div className="card shadow p-3 text-center">

            <h3>🥗 Meals</h3>

            <h4>
              {foodList.length} meals
            </h4>

          </div>
        </div>


      </div>



      <div className="mt-5">

        <h3>
          📊 Daily Progress
        </h3>


        <p>
          Calories: {totalCalories} / {calorieGoal} kcal
        </p>


        <div className="progress mb-3">

          <div
            className="progress-bar bg-success"
            style={{
              width: `${calorieProgress}%`
            }}
          >
            {Math.round(calorieProgress)}%
          </div>

        </div>



        <p>
          Water: {water} / {waterGoal} glasses
        </p>


        <div className="progress">

          <div
            className="progress-bar bg-info"
            style={{
              width: `${waterProgress}%`
            }}
          >
            {Math.round(waterProgress)}%
          </div>

        </div>


      </div>




      <div className="mt-4">

        <h3>
          🍎 Added Foods
        </h3>


        {
          foodList.length === 0 ? (

            <p>
              No food added yet
            </p>

          ) : (

            foodList.map((food, index) => (

              <div
                className="card shadow p-3 my-2"
                key={index}
              >

                <h5>
                  {food.name}
                </h5>


                <p>
                  Calories: {food.calories} kcal
                </p>


                <p>
                  Protein: {food.protein} g
                </p>


                <p>
                  Carbs: {food.carbs} g
                </p>



                <button
                  className="btn btn-danger"
                  onClick={() => deleteFood(index)}
                >
                  Delete
                </button>


              </div>

            ))

          )
        }


      </div>




      <div className="text-center mt-4">

        <button
          className="btn btn-success"
          onClick={() => navigate("/add-food")}
        >
          Add More Food
        </button>

      </div>


    </div>
  );
}

export default Dashboard;