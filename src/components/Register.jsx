import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    const { name, email, password } = formData;

    if (!name || !email || !password) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      const checkRes = await fetch(`http://localhost:4200/users?email=${email}`);
      const existingUsers = await checkRes.json();

      if (existingUsers.length > 0) {
        toast.error("User already registered with this email!");
        return;
      }

      const res = await fetch("http://localhost:4200/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        toast.success("Registration Successful!");
        setFormData({ name: "", email: "", password: "" });

      
        navigate("/login");
      } else {
        toast.error("Registration failed!");
      }
    } catch (error) {
      toast.error("Server error!");
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] gap-3">
      <h2 className="text-3xl font-bold mb-2">Register</h2>
      <input  name="name" type="text" placeholder="Name" value={formData.name} onChange={handleChange}
        className="border p-2 rounded-lg w-60"/>
      <input name="email" type="text" placeholder="Email" value={formData.email} onChange={handleChange}
        className="border p-2 rounded-lg w-60"/>
      <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange}
        className="border p-2 rounded-lg w-60"/>
      <button  onClick={handleRegister}
        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700" >Register
      </button>
    </div>
  );
};

export default Register;
