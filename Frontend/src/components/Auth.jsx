import { useForm } from "react-hook-form";
import { useState } from "react";
import { useEffect } from "react";
import { useDispatch} from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser, loginUser } from "../redux/AuthanticationSlice";

export default function Auth() {
  const { register, handleSubmit } = useForm();
  const [mode, setMode] = useState("register");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Current mode:", mode);
  }, [mode]);
  const onSubmit = async (data) => {
    let result;

    if (mode === "register") {
      result = await dispatch(registerUser(data));

      if (registerUser.fulfilled.match(result)) {
        navigate("/");
      }
    } else {
      result = await dispatch(loginUser(data));

      if (loginUser.fulfilled.match(result)) {
        navigate("/");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {mode === "register" ? (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
          <div className="backdrop-blur-xl bg-white/10 border border-white/10 shadow-2xl w-full max-w-md rounded-2xl p-8 flex flex-col gap-6">
            <h2 className="text-3xl font-bold text-center text-white drop-shadow-sm">
              Create an Account
            </h2>

            <input
              {...register("firstName", { required: true, maxLength: 20 })}
              type="text"
              placeholder="First Name"
              className="w-full p-3 bg-white/5 border border-white/20 text-white rounded-lg 
        focus:ring-2 focus:ring-blue-500/50 focus:outline-none placeholder-gray-300"
            />

            <input
              {...register("lastName", { pattern: /^[A-Za-z]+$/i })}
              type="text"
              placeholder="Last Name"
              className="w-full p-3 bg-white/5 border border-white/20 text-white rounded-lg 
        focus:ring-2 focus:ring-blue-500/50 focus:outline-none placeholder-gray-300"
            />

            <input
              type="text"
              placeholder="Email"
              {...register("email", { required: true })}
              className="w-full p-3 bg-white/5 border border-white/20 text-white rounded-lg 
        focus:ring-2 focus:ring-blue-500/50 focus:outline-none placeholder-gray-300"
            />

            <input
              type="password"
              placeholder="Password"
              {...register("password", { required: true })}
              className="w-full p-3 bg-white/5 border border-white/20 text-white rounded-lg 
        focus:ring-2 focus:ring-blue-500/50 focus:outline-none placeholder-gray-300"
            />

            <button
              type="submit"
              className="w-full bg-blue-600/90 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg 
        transition-all duration-200 shadow-lg shadow-blue-800/40"
            >
              Submit
            </button>

            <p className="text-center text-gray-300 text-sm">
              Already have an account?{" "}
              <button
                className="text-blue-400 font-medium cursor-pointer hover:underline"
                onClick={() => setMode("login")}
              >
                Login
              </button>
            </p>
          </div>
        </div>
      ) : (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
          <div className="backdrop-blur-xl bg-white/10 border border-white/10 shadow-2xl w-full max-w-md rounded-2xl p-8 flex flex-col gap-6">
            <h2 className="text-3xl font-bold text-center text-white drop-shadow-sm">
              Login Your Account
            </h2>

            <input
              type="text"
              placeholder="Email"
              {...register("email", { required: true })}
              className="w-full p-3 bg-white/5 border border-white/20 text-white rounded-lg 
        focus:ring-2 focus:ring-blue-500/50 focus:outline-none placeholder-gray-300"
            />

            <input
              type="password"
              placeholder="Password"
              {...register("password", { required: true })}
              className="w-full p-3 bg-white/5 border border-white/20 text-white rounded-lg 
        focus:ring-2 focus:ring-blue-500/50 focus:outline-none placeholder-gray-300"
            />

            <button
              type="submit"
              className="w-full bg-blue-600/90 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg 
        transition-all duration-200 shadow-lg shadow-blue-800/40"
            >
              Login
            </button>

            <p className="text-center text-gray-300 text-sm">
              Already have an account?{" "}
              <button
                className="text-blue-400 font-medium cursor-pointer hover:underline"
                onClick={() => setMode("register")}
              >
                sign up
              </button>
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
