import React, { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../App";
import axios from "axios";
import { ClipLoader } from "react-spinners";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      await axios.post(
        `${serverUrl}/api/auth/send-otp`,
        { email },
        { withCredentials: true }
      );
      setErr("");
      setLoading(false);
      setStep(2);
    } catch (error) {
      setLoading(false);
      setErr(error?.response?.data?.message);
    }
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      await axios.post(
        `${serverUrl}/api/auth/verify-otp`,
        { email, otp },
        { withCredentials: true }
      );
      setErr("");
      setLoading(false);
      setStep(3);
    } catch (error) {
      setLoading(false);
      setErr(error?.response?.data?.message);
    }
  };

  const handleResetPassword = async () => {
    if (newPassword != confirmPassword) {
      setErr("NewPassword & ConfirmPassword should be same !");
      return null;
    }
    setLoading(true);
    try {
      await axios.post(
        `${serverUrl}/api/auth/reset-password`,
        { email, newPassword },
        { withCredentials: true }
      );

      setErr("");
      setLoading(false);
      navigate("/signin");
    } catch (error) {
      setLoading(false);
      setErr(error?.response?.data?.message);
    }
  };

  return (
    <div
      className="flex w-full items-center justify-center min-h-screen p-4"
      style={{
        background: "linear-gradient(to right, #0f9b8e, #0d6efd)"
      }}
    >
      <div className="bg-[#1e2a38] rounded-2xl shadow-xl w-full max-w-md relative overflow-hidden">

        <div className="absolute left-1/2 transform -translate-x-1/2 bg-cyan-400 text-white px-12 py-2 font-bold shadow-md">
          Forgot Password
        </div>

        <div className="p-8">
          <div className="flex items-center gap-4 mb-6 mt-5">
            <IoIosArrowRoundBack
              size={30}
              className="text-cyan-400 cursor-pointer"
              onClick={() => navigate("/signin")}
            />
            <h1 className="text-xl font-bold text-white">
              Reset your password
            </h1>
          </div>

          {step == 1 && (
            <div>
              <div className="mb-6">
                <label
                  htmlFor="email"
                  className="block text-gray-300 font-medium mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  className="w-full rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 px-3 py-2 focus:outline-none"
                  placeholder="Enter your Email"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  required
                />
              </div>
              <button
                className="w-full mt-4 font-semibold py-2 rounded-md transition bg-cyan-400 text-white hover:bg-cyan-500 disabled:opacity-60"
                onClick={handleSendOtp}
                disabled={loading}
              >
                {loading ? <ClipLoader size={20} color="white" /> : "Send OTP"}
              </button>
              {err && (
                <p className="text-red-400 text-center my-[10px] text-sm">
                  *{err}
                </p>
              )}
            </div>
          )}

          {step == 2 && (
            <div>
              <div className="mb-6">
                <label
                  htmlFor="otp"
                  className="block text-gray-300 font-medium mb-1"
                >
                  OTP
                </label>
                <input
                  type="text"
                  className="w-full rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 px-3 py-2 focus:outline-none"
                  placeholder="Enter OTP"
                  onChange={(e) => setOtp(e.target.value)}
                  value={otp}
                  required
                />
              </div>
              <button
                className="w-full mt-4 font-semibold py-2 rounded-md transition bg-cyan-400 text-white hover:bg-cyan-500 disabled:opacity-60"
                onClick={handleVerifyOtp}
                disabled={loading}
              >
                {loading ? <ClipLoader size={20} color="white" /> : "Verify"}
              </button>
              {err && (
                <p className="text-red-400 text-center my-[10px] text-sm">
                  *{err}
                </p>
              )}
            </div>
          )}

          {step == 3 && (
            <div>
              <div className="mb-6">
                <label
                  htmlFor="newPassword"
                  className="block text-gray-300 font-medium mb-1"
                >
                  New Password
                </label>
                <input
                  type="password"
                  className="w-full rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 px-3 py-2 focus:outline-none"
                  placeholder="Enter New Password"
                  onChange={(e) => setNewPassword(e.target.value)}
                  value={newPassword}
                  required
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="confirmPassword"
                  className="block text-gray-300 font-medium mb-1"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  className="w-full rounded-md bg-[#2d3b4f] text-white placeholder-gray-400 px-3 py-2 focus:outline-none"
                  placeholder="Confirm Password"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  value={confirmPassword}
                  required
                />
              </div>
              <button
                className="w-full mt-4 font-semibold py-2 rounded-md transition bg-cyan-400 text-white hover:bg-cyan-500 disabled:opacity-60"
                onClick={handleResetPassword}
                disabled={loading}
              >
                {loading ? (
                  <ClipLoader size={20} color="white" />
                ) : (
                  "Reset Password"
                )}
              </button>
              {err && (
                <p className="text-red-400 text-center my-[10px] text-sm">
                  *{err}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
