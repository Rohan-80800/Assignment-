import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FaUser, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSignIn = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        { email, password },
        { withCredentials: true }
      );
      dispatch(setUserData(result.data));
      setErr("");
      setLoading(false);
    } catch (error) {
      setLoading(false);
      setErr(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 "
      style={{
        background: "linear-gradient(to right, #0f9b8e, #0d6efd)"
      }}
    >
    
      <div className="bg-[#1e2a38] rounded-2xl shadow-xl w-full max-w-md relative overflow-hidden ">
       
        <div className="absolute left-1/2  transform -translate-x-1/2 bg-cyan-400 text-white px-12 py-2  font-bold shadow-md ">
          SIGN IN
        </div>

        <div className="p-10 flex flex-col items-center">
      
          <div className="w-20 h-20 rounded-full bg-gray-600 flex items-center justify-center mb-6 mt-5">
            <FaUser className="text-4xl text-gray-300" />
          </div>

          <div className="w-full mb-4">
            <div className="relative">
              <FaUser className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                placeholder="email"
                className="w-full pl-10 pr-3 py-2 rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 focus:outline-none"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
            </div>
          </div>

          <div className="w-full mb-2 ">
            <div className="relative">
              <FaLock className="absolute left-3 top-3 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="password"
                className="w-full pl-10 pr-10 py-2 rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 focus:outline-none"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center text-sm text-gray-400 w-full mb-6">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="accent-cyan-400" />
              <span>Remember me</span>
            </label>
            <span
              className="cursor-pointer hover:text-white"
              onClick={() => navigate("/forgot-password")}
            >
              Forgot your password?
            </span>
          </div>

          <button
            className="w-full bg-cyan-400 text-white font-bold py-2 rounded-md hover:bg-cyan-500 transition disabled:opacity-60"
            onClick={handleSignIn}
            disabled={loading}
          >
            {loading ? <ClipLoader size={20} color="white" /> : "LOGIN"}
          </button>

          {err && (
            <p className="text-red-400 text-center mt-3 text-sm">*{err}</p>
          )}

          <p
            className="text-center mt-4 text-gray-400"
            onClick={() => navigate("/signup")}
          >
            What you create a new account ?{" "}
            <span className="text-cyan-400 cursor-pointer hover:text-white">
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
