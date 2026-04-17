import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ViewProfile() {
  const [data, setdata] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    Getdata();
  }, [id]);

  const Getdata = async () => {
    try {
      const server = import.meta.env.VITE_API_URL;
      let res = await fetch(`${server}/viewprofile/${id}`);
      let result = await res.json();
      setdata(result.result || result);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card mx-auto shadow" style={{ maxWidth: "400px" }}>
        <div className="card-body">
          <h4 className="text-center mb-3">Profile Details</h4>

          {data ? (
            <>
              <p><strong>Name:</strong> {data.name}</p>
              <p><strong>Email:</strong> {data.email}</p>
              <p><strong>Phone:</strong> {data.phone}</p>
              <p><strong>Address:</strong> {data.address}</p>
            </>
          ) : (
            <p>Loading...</p>
          )}

          <button
            className="btn btn-secondary w-100 mt-3"
            onClick={() => navigate("/profilelist")}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewProfile;