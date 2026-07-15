import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <h2 className="text-success">
          Welcome {user?.name} 👋
        </h2>

        <hr />

        <h4>Nutrition Assistant Dashboard</h4>

        <div className="row mt-4">

          <div className="col-md-4 mb-3">
            <div className="card p-3 text-center">
              <h5>🍽 Meal Plans</h5>
              <p>Manage your daily meals.</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card p-3 text-center">
              <h5>📊 Nutrition</h5>
              <p>Track calories and nutrients.</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card p-3 text-center">
              <h5>📈 Progress</h5>
              <p>View your health progress.</p>
            </div>
          </div>

        </div>

        <button
          className="btn btn-danger mt-3"
          onClick={logout}
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Dashboard;