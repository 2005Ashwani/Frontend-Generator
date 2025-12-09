import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // To get the user
  const { user } = useSelector((state) => state.auth);

  // logout delay
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleLogout = async () => {
    try {
      if (!confirm("Are You Conform to Logout?")) return;

      await delay(1000);

      await axios.post("http://localhost:3000/auth/logout");
      console.log("logout Successfully!!!!");

      navigate("/login&register");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="flex justify-evenly p-3  bg-gray-700  ">
      <button
        className="cursor-pointer hover:text-blue-400"
        onClick={() => navigate("/")}
      >
        DashBoard
      </button>

      <button
        className="cursor-pointer hover:text-blue-400"
        onClick={() => navigate("/CodeVisualizer")}
      >
        Generate
      </button>
      <button
        className="cursor-pointer hover:text-blue-400"
        onClick={() => window.open("https://github.com/2005Ashwani", "_blank")}
      >
        Github
      </button>
      <button
        className="cursor-pointer hover:text-blue-400"
        onClick={() =>
          window.open("https://ashwanitech.netlify.app/", "_blank")
        }
      >
        Contact Me
      </button>

      <div className="relative">
        {/* Profile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="px-4 py-2 text-white rounded hover:text-blue-400"
        >
          Hello,
          <span className="text-pink-400 hover:text-white">
            {user?.firstName}
          </span>
        </button>

        {/* Dropdown */}
        {open && (
          <ul className="absolute left-0 mt-2 wshadow-lg rounded-2xl ">
            <li>
              <button
                className="cursor-pointer w-full text-left px-4 py-2 bg-gray-600 rounded-2xl ml-5 "
                onClick={handleLogout}
              >
                logout
              </button>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
}
