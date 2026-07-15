function Register() {
  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <div className="card shadow p-4">
        <h2 className="text-center text-success">Register</h2>

        <input
          type="text"
          className="form-control my-3"
          placeholder="Full Name"
        />

        <input
          type="email"
          className="form-control my-3"
          placeholder="Email"
        />

        <input
          type="password"
          className="form-control my-3"
          placeholder="Password"
        />

        <button className="btn btn-success w-100">
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;