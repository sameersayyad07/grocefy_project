import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      const res = await fetch(`http://localhost:4200/users?email=${email}`);
      const users = await res.json();

      if (users.length === 0) {
        toast.error("User not registered! Please register first.");
        return;
      }

      const user = users[0];

      if (user.password === password) {
        toast.success(`Welcome back, ${user.name}!`);
        setEmail("");
        setPassword("");

        
        navigate("/");
      } else {
        toast.error("Invalid password!");
      }
    } catch (error) {
      toast.error("Server error!");
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] gap-3">
      <h2 className="text-3xl font-bold mb-2">Login</h2>
      <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
        className="border p-2 rounded-lg w-60"
      />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
        className="border p-2 rounded-lg w-60"
      />
      <button onClick={handleLogin}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700" > Login
      </button>
    </div>
  );
};

export default Login;
