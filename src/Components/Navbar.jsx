import { Link, NavLink } from "react-router";
import userLogo from "../assets/user.png";
import { use } from "react";
import { AuthContext } from "../Provider/AuthProvider";


const Navbar = () => {
  const { user,signoutUser } = use(AuthContext);
  // console.log(user);


  const handleLogout = ()=>{
    signoutUser()
    .then(() => {
        alert('Logged Out Successfully')
    })
    .catch(error=>{
        console.log(error.message)
    })
}


  return (
    <div className=" flex justify-between items-center">
      <div className="">{user && user.displayName}</div>
      <div className="nav flex gap-3 text-accent justify-center">
        <NavLink className="hover:text-primary" to="/">
          Home
        </NavLink>
        <NavLink className="hover:text-primary" to="/category/1">
          News
        </NavLink>
        <NavLink className="hover:text-primary" to="/about">
          About
        </NavLink>
        <NavLink className="hover:text-primary" to="/career">
          Career
        </NavLink>
      </div>
      <div className="flex gap-3">
        <img className="w-12 rounded-full" src={`${user? user.photoURL : userLogo}`} alt="userlogo" />
        {user ? (
          <Link onClick={handleLogout} to="/" className=" btn btn-secondary px-10">
            Logout
          </Link>
        ) : (
          <Link to="/auth/login" className=" btn btn-primary px-10">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
