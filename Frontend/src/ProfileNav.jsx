import React from "react";
import { Link } from "react-router-dom";

function ProfileNav() {
    return (
       <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
  <div className="container">

    <Link className="navbar-brand" to="/">ProfileApp</Link>

    <div className="navbar-nav ms-auto flex-row gap-3">

      <Link className="nav-link" to="/">Home</Link>
      <Link className="nav-link" to="/addprofile">Add Profile</Link>
      <Link className="nav-link" to="/profilelist">Profile List</Link>
      <Link className="nav-link" to="/about">About</Link>
      <Link className="nav-link" to="/contact">Contact</Link>

    </div>

  </div>
</nav>
    );
}

export default ProfileNav;