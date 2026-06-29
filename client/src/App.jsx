import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import AgentDashboard from "./pages/agent/AgentDashboard";


function App() {

  return (

    <Routes>


      <Route element={<MainLayout />}>


        <Route
          path="/"
          element={<Home />}
        />


        <Route
          path="/chat"
          element={<Chat />}
        />


        <Route
          path="/agent/dashboard"
          element={<AgentDashboard />}
        />


      </Route>



      <Route
        path="/login"
        element={<Login />}
      />


      <Route
        path="/register"
        element={<Register />}
      />


    </Routes>

  );

}


export default App;