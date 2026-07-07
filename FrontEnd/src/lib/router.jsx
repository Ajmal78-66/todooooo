import { createBrowserRouter } from "react-router-dom";
import SignMain from "../components/Login/main.jsx";
import SignupPage from "../components/Login/signup.jsx";
import MainToDo from "../components/To-do/main.jsx";

const routers = createBrowserRouter([
  {
    path: "/",
    element: <SignMain />,
  },
  {
    path: "/Signup",
    element: <SignupPage />,
  },
  {
    path: "/todo",
    element: <MainToDo />,
  },
]);

export default routers;
