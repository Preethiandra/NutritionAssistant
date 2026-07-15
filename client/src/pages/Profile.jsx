import { useState } from "react";

function Profile() {

  const [profile, setProfile] = useState({
    name: "",
    age: "",
    weight: "",
    height: "",
    goal: ""
  });


  const saveProfile = () => {

    localStorage.setItem(
      "profile",
      JSON.stringify(profile)
    );

    alert("Profile Saved Successfully!");
  };


  return (
    <div className="container mt-5">

      <h2 className="text-center text-success">
        User Profile
      </h2>


      <div
        className="card shadow p-4 mx-auto"
        style={{maxWidth:"450px"}}
      >

        <input
          className="form-control my-3"
          placeholder="Name"
          onChange={(e)=>
            setProfile({
              ...profile,
              name:e.target.value
            })
          }
        />


        <input
          className="form-control my-3"
          placeholder="Age"
          type="number"
          onChange={(e)=>
            setProfile({
              ...profile,
              age:e.target.value
            })
          }
        />


        <input
          className="form-control my-3"
          placeholder="Weight (kg)"
          type="number"
          onChange={(e)=>
            setProfile({
              ...profile,
              weight:e.target.value
            })
          }
        />


        <input
          className="form-control my-3"
          placeholder="Height (cm)"
          type="number"
          onChange={(e)=>
            setProfile({
              ...profile,
              height:e.target.value
            })
          }
        />


        <select
          className="form-control my-3"
          onChange={(e)=>
            setProfile({
              ...profile,
              goal:e.target.value
            })
          }
        >
          <option>Select Goal</option>
          <option>Weight Loss</option>
          <option>Maintain Weight</option>
          <option>Weight Gain</option>
        </select>


        <button
          className="btn btn-success"
          onClick={saveProfile}
        >
          Save Profile
        </button>


      </div>

    </div>
  );
}

export default Profile;