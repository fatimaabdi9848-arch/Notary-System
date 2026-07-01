import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

    };

    const validate = () => {

        let newErrors = {};

        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        }

        if (!form.password.trim()) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validate()) return;

        alert("Login Successful");

        navigate("/");

    };

    return (

        <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-lg p-8">

            <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
                Login
            </h2>

            <form onSubmit={handleSubmit}>

                <div className="mb-4">

                    <label className="block mb-2 font-semibold">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter Email"
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email}
                        </p>
                    )}

                </div>

                <div className="mb-4">

                    <label className="block mb-2 font-semibold">
                        Password
                    </label>

                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Enter Password"
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {errors.password && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.password}
                        </p>
                    )}

                </div>

                <div className="mb-5">

                    <label className="flex items-center gap-2 cursor-pointer">

                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={() => setShowPassword(!showPassword)}
                        />

                        Show Password

                    </label>

                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold"
                >
                    Login
                </button>

            </form>

        </div>

    );

}

export default Login;