import { useState } from "react"
import "./index.css"
import axios from "axios"
import {Link} from "react-router-dom"
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Sign(props) {

const navigate = useNavigate()

const [UserName, SetUserName] = useState("")
const [Password, SetPassword] = useState("")

 useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/todo");
    }
  }, []);
  

const submit = (e)=>{
e.preventDefault()

if(!UserName && !Password){
  alert("Enter UserName And Password")
  return
}

 else if(!UserName){
  alert("Enter UserName")
  return
}

else if(!Password){
  alert("Enter Password")
  return

}

axios.post(`http://localhost:8998${props.api}`,{ UserName,Password})
.then((res) => {alert(res.data.message)
  if(res.data.message === "Login successful"){
     localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user._id);
navigate("/todo")
  }
})
.catch((err)=> console.log(err))

 

}

  return (
    <div>
      <div id="main">
      <form onSubmit={submit}><h1> NEXOS {props.name}</h1>
      <input type="text" id="UserName" placeholder="Enter UserName" name="UserName" onChange={(e)=> SetUserName (e.target.value)} /> 
      <br /> <input type="password" id="password" placeholder="password" name="Password" onChange={(e)=> SetPassword (e.target.value)} />
      <br /> <button id="Sing_In" type="submit" >{props.buttons}</button>
      <Link 
    to={props.login === "Sign Up" ? "/Signup" : "/"} 
    id="link"
     >{props.login}
     </Link>

      </form>
      </div> 
    </div>
  )
}
