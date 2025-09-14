import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Heart, User, Mail, Lock, Eye, EyeOff, Users, Stethoscope, Building } from "lucide-react";
import { useUser } from "../context/UserContext";

const Register = () => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null);
  const { login, user } = useUser();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setStep(2);
  };


  useEffect(() => {
    console.log("asdasdasdasdasdasdsadfsahgdashgdfash", user)
    if (user) {
      console.log("sadasdasdasdadas")
      navigate(`/dashboard/${user.role}`)
    }
  }, [user?.email])
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          cpassword: formData.confirmPassword,
          role: role
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");
      console.log("✅ Registered:", data);

      // Navigate after success
      navigate(`/dashboard/${role}`);
    } catch (err) {
      alert(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    {
      id: "pet-owner",
      title: "Pet Owner",
      description: "Manage your pets' health records and appointments",
      icon: <Users className="h-8 w-8 text-teal-500" />,
    },
    {
      id: "veterinarian",
      title: "Veterinarian",
      description: "Provide professional care and manage your practice",
      icon: <Stethoscope className="h-8 w-8 text-green-500" />,
    },
    {
      id: "shelter",
      title: "Animal Shelter",
      description: "Connect rescued animals with loving families",
      icon: <Building className="h-8 w-8 text-orange-500" />,
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-blue-50 to-green-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full p-6"
      >
        {step === 1 ? (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-teal-500 to-green-500 p-3 rounded-full">
                  <Heart className="h-8 w-8 text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Join FurShield</h2>
              <p className="mt-2 text-gray-600">Choose your account type</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {roles.map((r) => (
                <motion.button
                  key={r.id}
                  onClick={() => handleRoleSelect(r.id)}
                  whileHover={{ scale: 1.02 }}
                  className="p-6 border-2 border-gray-200 rounded-xl hover:border-teal-500 hover:bg-teal-50"
                >
                  <div className="mb-4">{r.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{r.title}</h3>
                  <p className="text-gray-600">{r.description}</p>
                </motion.button>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="text-teal-600 hover:text-teal-500 font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-2xl font-bold text-center text-gray-900">Create Account</h2>

              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Confirm Password</label>
                <input
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-teal-500 text-white p-3 rounded-lg"
              >
                {isLoading ? "Creating..." : "Create Account"}
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-sm text-gray-600 mt-2"
              >
                ← Back to role selection
              </button>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Register;
