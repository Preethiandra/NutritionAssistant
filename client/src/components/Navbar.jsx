import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">

      <div className="container">

        <Link className="navbar-brand" to="/">
          🥗 Nutrition Assistant
        </Link>


        <div>

          <Link 
            className="btn btn-light me-2"
            to="/dashboard"
          >
            Dashboard
          </Link>


          <Link 
            className="btn btn-warning me-2"
            to="/add-food"
          >
            Add Food
          </Link>


          <Link
            className="btn btn-info"
            to="/profile"
          >
            Profile
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;