
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const [isRegister, setIsRegister] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            if (isRegister) {
                await register(formData);
            } else {
                await login({
                    email: formData.email,
                    password: formData.password
                });
            }

            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                (isRegister ? "Registration failed" : "Login failed")
            );
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setIsRegister(!isRegister);
        setError("");
        setFormData({
            name: "",
            email: "",
            password: ""
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
            >
                <h1 className="text-2xl font-bold text-slate-800 mb-2">
                    EyeROV Equipment Tracker
                </h1>

                <p className="text-slate-500 mb-6">
                    {isRegister
                        ? "Create an account to get started"
                        : "Login to manage your equipment"}
                </p>

                {error && (
                    <p className="text-red-500 text-sm mb-4">
                        {error}
                    </p>
                )}

                {isRegister && (
                    <input
                        type="text"
                        name="name"
                        placeholder="Full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3 mb-4"
                    />
                )}

                <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg p-3 mb-4"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    className="w-full border rounded-lg p-3 mb-5"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading
                        ? "Please wait..."
                        : isRegister
                            ? "Create Account"
                            : "Login"}
                </button>

                <p className="text-center text-sm text-slate-600 mt-5">
                    {isRegister
                        ? "Already have an account?"
                        : "Don't have an account?"}

                    <button
                        type="button"
                        onClick={toggleMode}
                        className="text-blue-600 font-semibold ml-1 hover:underline"
                    >
                        {isRegister ? "Login" : "Register"}
                    </button>
                </p>

            </form>
        </div>
    );
};

export default Login;
