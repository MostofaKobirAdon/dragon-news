import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { use } from "react";
import { Link } from "react-router";
import auth from "../firebase/firebase.config";
import AuthContext from "../context/AuthContext";

const Register = () => {
  const { setUser } = use(AuthContext);
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const pw = form.pw.value;
    const photo = form.photo.value;
    const email = form.email.value;
    createUserWithEmailAndPassword(auth, email, pw)
      .then((result) => {
        setUser(result);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div className="card-body bg-white w-1/3 mx-auto shadow-2xl rounded-lg mt-20">
      <h1 className="text-2xl font-bold mb-1">Register your account</h1>
      <form onSubmit={() => handleSubmit(event)} className="fieldset">
        <label className="label">Name</label>
        <input
          type="text"
          name="name"
          className="input w-full bg-gray-200"
          placeholder="your name"
        />
        <label className="label">Photo Url</label>
        <input
          type="text"
          name="photo"
          className="input w-full bg-gray-200"
          placeholder="Image link"
        />
        <label className="label">Email</label>
        <input
          type="email"
          name="email"
          className="input w-full bg-gray-200"
          placeholder="email"
          required
        />
        <label className="label">Password</label>
        <input
          type="password"
          name="pw"
          className="input w-full bg-gray-200"
          placeholder="password"
          required
        />
        <div>
          <a className="link link-hover">Forgot password?</a>
        </div>
        <button className="btn btn-neutral mt-4">Register</button>
        <p className=" text-lg">
          Already have an account ?{" "}
          <Link to={"/auth/login"} className="text-red-400">
            Log In
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
