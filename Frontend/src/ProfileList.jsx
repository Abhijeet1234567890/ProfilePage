import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProfileList() {

    const [data, setData] = useState([]);
    const Serevr = import.meta.env.VITE_API_URL;

    useEffect(() => {
        GetData();
    }, []);

    const GetData = async () => {
        let res = await fetch(`${Serevr}/getprofile`,{

            method:"GET"
        });
        let result = await res.json();
        setData(result.result);
    };

    const Delete = async (id) => {

        

       let res= await fetch(`${Serevr}/deleteprofile/${id}`, {
            method: "DELETE"
        });
        res=await res.json();

        if(res)
        {

            alert("Data Deleted")
             GetData();
        }

       
    };

    return (
        <div className="container mt-5">

            <h2 className="text-center mb-4">Profile List</h2>

            <div className="table-responsive">

                <table className="table table-bordered table-striped text-center">

                    <thead className="table-dark">
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Address</th>
                            <th colSpan="3">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.length > 0 ? (
                            data.map((i) => (
                                <tr key={i._id}>
                                    <td>{i.name}</td>
                                    <td>{i.email}</td>
                                    <td>{i.phone}</td>
                                    <td>{i.address}</td>
                                    <td>
                                        <Link className="btn btn-info btn-sm" to={`/viewprofile/${i._id}`}>
                                            View
                                        </Link>
                                    </td>
                                    <td>
                                        <button 
                                            className="btn btn-danger btn-sm"
                                            onClick={() => Delete(i._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                    <td>
                                        <Link className="btn btn-warning btn-sm" to={`/editprofile/${i._id}`}>
                                            Edit
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7">No Data Found</td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default ProfileList;