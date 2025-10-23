import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Login = () => {

  const [error , setError] = useState("");

  const {signinUser} = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signinUser(email,password)
    .then(() => {
      alert('Login Successfull')
      navigate(`${location.state? location.state : '/'}`)
      
    })
    .catch(error=>{
      // alert(error.message);
      const errorCode = error.code;
      setError(errorCode);
    })

  }


  return (
    <div className=" flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className=" text-center text-2xl font-bold p-10">
          Login to your account{" "}
        </h2>
        <hr className=" w-10/12 mx-auto" />
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
            {/* Email */}
            <label className="label">Email</label>
            <input name="email" type="email" className="input" placeholder="Email" />

            {/* Password */}
            <label className="label">Password</label>
            <input name="password" type="password" className="input" placeholder="Password" />

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">Login</button>
            {
              error && <p className=" text-secondary">{error}</p>
            }


            <p className=" font-medium text-center pt-3">
              Dont't Have An Account ?
              <Link to="/auth/register" className=" text-secondary font-bold">
                {" "}
                Register
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;
