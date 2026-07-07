import Sign from "./SignIn";

export default function SignupPage() {
  return (
    <div>
      <Sign
        name="SIGN UP"
        login="Sign In"
        buttons="Sign Up"
        api="/signup"
      />
    </div>
  );
}
