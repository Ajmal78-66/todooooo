import { createBrowserRouter } from "react-router-dom"
import SignMain from "../components/Login/main.jsx"
import Signup from"../components/Login/Signup.jsx"
import MainToDo from "../components/To-do/main.jsx"


 const routers = createBrowserRouter([
    {path: "/",
        element: <SignMain />
    },
    {
        path: "/Signup",
        element: <Signup />
    },
     {
        path: "/todo",
        element: <MainToDo />
    }
   
 ])

 export default routers