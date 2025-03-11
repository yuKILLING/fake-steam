import LoginForm from "./login-form";

export default function Login() {
  return (
    <div className="login-form w-full mt-7">
      <div className="w-[700px] m-auto flex flex-col py-32">
        <h1 className="font-bold text-[28px] mb-7 ml-4">Sign in</h1>
        <LoginForm />
      </div>
    </div>
  );
}
