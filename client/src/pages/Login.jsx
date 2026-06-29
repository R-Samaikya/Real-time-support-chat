import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";


const Login = () => {


  const navigate = useNavigate();


  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");



  const handleLogin = (e) => {

    e.preventDefault();



    const savedUser =
      JSON.parse(
        localStorage.getItem("userAccount")
      );



    if(!savedUser){

      alert("Please register first");

      navigate("/register");

      return;

    }




    if(
      savedUser.email === email &&
      savedUser.password === password
    ){


      localStorage.setItem(
        "loggedIn",
        "true"
      );


      alert("Login successful");


      navigate("/agent/dashboard");


    }else{


      alert("Invalid email or password");


    }


  };




  return (

    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">


      <form

        onSubmit={handleLogin}

        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md"

      >


        <h1 className="text-3xl font-bold text-slate-800 mb-6">

          Login 👋

        </h1>




        <input


          type="email"

          placeholder="Email"

          value={email}

          onChange={(e)=>setEmail(e.target.value)}

          className="w-full p-3 border rounded-xl mb-4"

          required


        />





        <input


          type="password"

          placeholder="Password"

          value={password}

          onChange={(e)=>setPassword(e.target.value)}

          className="w-full p-3 border rounded-xl mb-6"

          required


        />





        <button


          type="submit"

          className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"


        >

          Login

        </button>





        <p className="mt-5 text-center text-slate-500">


          New user?


          <Link

            to="/register"

            className="text-blue-600 ml-2"

          >

            Register

          </Link>


        </p>




      </form>



    </div>

  );

};



export default Login;