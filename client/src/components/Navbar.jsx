import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";


const Navbar = () => {


  const navigate = useNavigate();


  const [loggedIn,setLoggedIn] = useState(false);



  useEffect(()=>{

    setLoggedIn(
      localStorage.getItem("loggedIn") === "true"
    );

  },[]);




  const logout = ()=>{


    localStorage.removeItem("loggedIn");


    setLoggedIn(false);


    navigate("/login");


  };




  return (

    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">


      <Link
        to="/"
        className="text-2xl font-bold text-blue-600"
      >

        Chat
        <span className="text-slate-800">
          Support
        </span>

      </Link>




      <div className="flex gap-6 items-center">


        <Link to="/">
          Home
        </Link>



        {
        !loggedIn ?


        <>


        <Link to="/login">
          Login
        </Link>


        <Link to="/register">
          Register
        </Link>


        </>


        :


        <>


        <Link to="/chat">
          Chat
        </Link>


        <Link to="/agent/dashboard">
          Dashboard
        </Link>


        <button

        onClick={logout}

        className="bg-red-500 text-white px-4 py-2 rounded-xl"

        >

        Logout

        </button>


        </>


        }



      </div>


    </nav>

  );

};


export default Navbar;