import React, { useState } from "react";
import './AddProfile.css';

function AddProfile() {

    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [phone, setphone] = useState("");
    const [address, setaddress] = useState("");

    const AddData = async (e) => {

        const API = import.meta.env.VITE_API_URL;

        e.preventDefault();

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const phoneRegex = /^[6-9]\d{9}$/;

        if (!name || !email || !phone || !address) {
            alert("All fields are required");
            return;
        }

        if (!emailRegex.test(email)) {
            alert("Invalid Email");
            return;
        }

        if (!phoneRegex.test(phone)) {
            alert("Invalid Phone Number");
            return;
        }

        const data = { name, email, phone, address };

        let result = await fetch(`${API}/addprofile`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(data)
        });

        result = await result.json();

        if (result) {
            alert("Profile Added Successfully");

            setname("");
            setemail("");
            setphone("");
            setaddress("");
        }
    };

    return (
        <div className="container mt-5">

            <div className="card p-4 shadow">

                <h2 className="text-center mb-4">Add Profile</h2>

                <form onSubmit={AddData}>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Name"
                            value={name}
                            onChange={(e) => setname(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Phone No"
                            value={phone}
                            onChange={(e) => setphone(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Address"
                            value={address}
                            onChange={(e) => setaddress(e.target.value)}
                        />
                    </div>

                    <div className="text-center">
                        <button className="btn btn-primary w-100">
                            Add Profile
                        </button>
                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddProfile;