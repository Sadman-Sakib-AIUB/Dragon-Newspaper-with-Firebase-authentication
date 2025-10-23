import React, { use } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Register = () => {

const {createUser,setUser, updateUser} = use (AuthContext); 
const navigate = useNavigate()


  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photoUrl = e.target.photoUrl.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    createUser(email,password)
    .then(result => {
      const user = result.user;
      // console.log(user);
      updateUser({displayName: name, photoURL: photoUrl})
      .then(()=>{
        setUser({...user,displayName: name, photoURL: photoUrl});
        navigate('/')
      })
      .catch(error=>{
        alert(error)
        setUser(user)
      })

    })
    .catch(error=>{
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage);
    })
  }


  return (
    <div className=" flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className=" text-center text-2xl font-bold p-5">
          Register your account{" "}
        </h2>
        <hr className=" w-10/12 mx-auto" />
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">

            {/* Name */}
            <label className="label">Name</label>
            <input name="name" type="text" className="input" placeholder="Name" />

            {/* Photo Url */}
            <label className="label">Photo URL</label>
            <input name="photoUrl" type="text" className="input" placeholder="Photo Url" />

            {/* Email */}
            <label className="label">Email</label>
            <input name="email" type="email" className="input" placeholder="Email" />

            {/* Password */}
            <label className="label">Password</label>
            <input name="password" type="password" className="input" placeholder="Password" />
            
            <button type="submit" className="btn btn-neutral mt-4">Register</button>
            <p className=" font-medium text-center pt-3">
              Already Have An Account ?
              <Link to="/auth/login" className=" text-secondary font-bold">
                {" "}
                Login
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;
