import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";


const Register = () => {


 const navigate = useNavigate();


 const [name,setName] = useState("");
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");



 const handleRegister = (e)=>{

  e.preventDefault();


  localStorage.setItem(
    "userAccount",
    JSON.stringify({
      name,
      email,
      password
    })
  );


  alert("Registration successful");


  navigate("/login");

 };




 return (

<div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">


<form
onSubmit={handleRegister}
className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md"
>


<h1 className="text-3xl font-bold mb-6">
Create Account 🚀
</h1>



<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
className="w-full p-3 border rounded-xl mb-4"
/>



<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full p-3 border rounded-xl mb-4"
/>



<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full p-3 border rounded-xl mb-4"
/>



<button
className="w-full bg-blue-600 text-white py-3 rounded-xl"
>
Register
</button>



<p className="mt-5 text-center">

Already have account?

<Link
to="/login"
className="text-blue-600 ml-2"
>
Login
</Link>

</p>


</form>


</div>

 );


};


export default Register;