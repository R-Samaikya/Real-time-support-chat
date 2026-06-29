import { Link } from "react-router-dom";


const AgentDashboard = () => {


  const users = [
    {
      id:1,
      name:"User 1",
      status:"Online"
    },
    {
      id:2,
      name:"User 2",
      status:"Waiting"
    }
  ];



  return (

    <div className="min-h-screen bg-slate-50 p-6">


      <div className="max-w-6xl mx-auto">


        <h1 className="text-4xl font-bold text-slate-800">

          Support Agent Dashboard 🧑‍💻

        </h1>


        <p className="text-slate-500 mt-2">

          Manage customer conversations

        </p>





        <div className="grid md:grid-cols-3 gap-6 mt-8">


          <div className="bg-white p-6 rounded-2xl shadow">

            <h2 className="text-xl">
              Active Chats
            </h2>

            <p className="text-4xl font-bold text-blue-600">
              2
            </p>

          </div>



          <div className="bg-white p-6 rounded-2xl shadow">

            <h2 className="text-xl">
              Resolved
            </h2>

            <p className="text-4xl font-bold text-green-600">
              25
            </p>

          </div>



          <div className="bg-white p-6 rounded-2xl shadow">

            <h2 className="text-xl">
              Response Time
            </h2>

            <p className="text-4xl font-bold">
              2m
            </p>

          </div>



        </div>





        <div className="mt-10 bg-white rounded-2xl shadow p-6">


          <h2 className="text-2xl font-bold mb-5">

            Customer Chats

          </h2>




          <div className="space-y-4">


            {users.map(user=>(


              <div

                key={user.id}

                className="flex justify-between items-center bg-slate-100 p-4 rounded-xl"

              >


                <div>

                  <h3 className="font-bold">

                    {user.name}

                  </h3>


                  <p className="text-sm">

                    🟢 {user.status}

                  </p>


                </div>




                <Link

                  to="/chat"

                  className="bg-blue-600 text-white px-5 py-2 rounded-xl"

                >

                  Open Chat

                </Link>



              </div>


            ))}


          </div>


        </div>




      </div>


    </div>

  );

};


export default AgentDashboard;