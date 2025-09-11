// src/Components/AuthButtons.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase"; 

import { Button } from "./ui/button";

const AuthButton = ({ user }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return user ? (
    <div className="relative">
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="px-4 py-2 rounded-full bg-indigo-500 text-white"
      >
        {user.displayName || user.email}
      </button>

      {dropdownOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg">
          <button
            onClick={() => {
              signOut(auth)
                .then(() => setDropdownOpen(false))
                .catch((error) => console.error("Logout failed:", error));
            }}
            className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  ) : (
    <>
      <Link to="/Register">
        <Button className="rounded-full text-base px-6 py-2.5">
          Register Now
        </Button>
      </Link>
      <Link to="/Login">
        <Button
          variant="outline"
          className="rounded-full text-base px-6 py-2.5"
        >
          Sign In
        </Button>
      </Link>
    </>
  );
};

export default AuthButton;
