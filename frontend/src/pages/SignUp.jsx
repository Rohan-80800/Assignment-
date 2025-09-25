import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FaUser, FaLock, FaEnvelope, FaCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split("T")[0];
  const dispatch = useDispatch();

  const handleSignUp = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { fullName, email, password, dob },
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
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(to right, #0f9b8e, #0d6efd)"
      }}
    >
    
      <div className="bg-[#1e2a38] rounded-2xl shadow-xl w-full max-w-md relative overflow-hidden">
      
        <div className="absolute  left-1/2 transform -translate-x-1/2 bg-cyan-400 text-white px-12 py-2  font-bold shadow-md">
          SIGN UP
        </div>

        <div className="p-10 flex flex-col items-center mt-5">
        
          <div className="w-20 h-20 rounded-full bg-gray-600 flex items-center justify-center mb-6">
            <FaUser className="text-4xl text-gray-300" />
          </div>

  
          <div className="w-full mb-4">
            <div className="relative">
              <FaUser className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-10 pr-3 py-2 rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 focus:outline-none"
                onChange={(e) => setFullName(e.target.value)}
                value={fullName}
                required
              />
            </div>
          </div>

          <div className="w-full mb-4">
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                placeholder="Email"
                className="w-full pl-10 pr-3 py-2 rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 focus:outline-none"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
              />
            </div>
          </div>

          <div className="w-full mb-4">
            <div className="relative">
              <FaCalendarAlt className="absolute left-3 top-3 text-gray-400" />
              <input
                type="date"
                max={today}
                className="w-full pl-10 pr-3 py-2 rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 focus:outline-none"
                placeholder="dd-mm-yyyy"
                onChange={(e) => setDob(e.target.value)}
                value={dob}
                required
              />
            </div>
          </div>

          <div className="w-full mb-6">
            <div className="relative">
              <FaLock className="absolute left-3 top-3 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full pl-10 pr-10 py-2 rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 focus:outline-none"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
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

          <button
            className="w-full bg-cyan-400 text-white font-bold py-2 rounded-md hover:bg-cyan-500 transition disabled:opacity-60"
            onClick={handleSignUp}
            disabled={loading}
          >
            {loading ? <ClipLoader size={20} color="white" /> : "SIGN UP"}
          </button>

          {err && (
            <p className="text-red-400 text-center mt-3 text-sm">*{err}</p>
          )}

          <p className="text-center mt-4 text-gray-400">
            Already have an account?{" "}
            <span
              className="text-cyan-400 cursor-pointer hover:text-white"
              onClick={() => navigate("/signin")}
            >
              Sign In
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
