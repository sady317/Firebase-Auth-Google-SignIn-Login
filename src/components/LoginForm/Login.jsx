import { useContext } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import { FaTruckLoading } from "react-icons/fa";
import { LuLoader } from "react-icons/lu";

const Login = () => {
  const { handleAuthWithEmailAndPass, isLoading } = useContext(AuthContext);

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.form.email.value;
    const password = e.target.form.pass.value;
    console.log(email, password);
    handleAuthWithEmailAndPass(email, password);
  };

  return (
    <div className="flex items-center justify-center min-h-screen mb-10  ">
      <div className="  border  p-8  rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg  focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="pass" className="block text-gray-700 mb-1">
              Password
            </label>
            <input
              type="text"
              name="pass"
              id="pass"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={(e) => {
              handleLogin(e);
            }}
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            {isLoading ? (
              <LuLoader className="animate-spin mx-auto" />
            ) : (
              "Login"
            )}
          </button>
        </form>
        <p className="text-center text-gray-500 text-sm mt-4">
          Don't have an account?{" "}
          <a href="#" className="text-blue-500">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
