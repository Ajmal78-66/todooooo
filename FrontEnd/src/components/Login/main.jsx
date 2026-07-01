import Sign from "./SignIn"

export default function SignMain (){

    return(
        <div>
            <Sign 
    name="SIGN IN" 
    login="Sign Up"
    buttons="Sign In"
    api="/login"
  />

        </div>
    )
}
