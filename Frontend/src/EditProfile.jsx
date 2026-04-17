import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProfile() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    const API = import.meta.env.VITE_API_URL;

    useEffect(() => {
        GetData();
    }, []);

    const GetData = async () => {
        let res = await fetch(`${API}/viewprofile/${id}`);
        res = await res.json();

        setName(res.result.name);
        setEmail(res.result.email);
        setPhone(res.result.phone);
        setAddress(res.result.address);
    };

    const Update = async (e) => {
        e.preventDefault();

        const data = { name, email, phone, address };

        let res = await fetch(`${API}/editprofile/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        let result = await res.json();

        if (res.ok) {
            alert("Profile Updated Successfully");
            navigate('/profilelist');
        }
    };

    return (
        <div className="container mt-5">

            <div className="card p-4 shadow mx-auto" style={{ maxWidth: "400px" }}>

                <h2 className="text-center mb-4">Edit Profile</h2>

                <form onSubmit={Update}>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>

                    <button className="btn btn-primary w-100">
                        Update Profile
                    </button>

                </form>

            </div>

        </div>
    );
}

export default EditProfile;