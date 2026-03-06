import { signInWithEmailAndPassword } from "firebase/auth";
import React from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import auth from "../firebase/firebase.config";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const pw = form.pw.value;
    signInWithEmailAndPassword(auth, email, pw)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage);
      });
  };
  return (
    <div className="card-body bg-white w-1/3 mx-auto shadow-2xl rounded-lg mt-20">
      <h1 className="text-2xl font-bold mb-1">Log In your account</h1>
      <form onSubmit={handleLogin} className="fieldset">
        <label className="label">Email</label>
        <input
          type="email"
          name="email"
          className="input w-full bg-gray-200"
          placeholder="Email"
          required
        />
        <label className="label">Password</label>
        <input
          name="pw"
          type="password"
          className="input w-full bg-gray-200"
          placeholder="Password"
          required
        />
        <div>
          <a className="link link-hover">Forgot password?</a>
        </div>
        <button type="submit" className="btn btn-neutral mt-4">
          Login
        </button>
        <p className=" text-lg">
          Don'n have an account ?{" "}
          <Link to={"/auth/register"} className="text-red-400">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
