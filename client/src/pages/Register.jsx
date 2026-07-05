import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeClosed } from "lucide-react";
import toast from "react-hot-toast";
import axios from 'axios'

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false)

    const [data, setData] = useState({
        fullName: "",
        email: "",
        phone: "",
        password: ""
    });


    let navigate = useNavigate()

    const generateRandomPassword = () => {
        const chars =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*";

        let password = "";

        for (let i = 0; i < 12; i++) {
            password += chars.charAt(
                Math.floor(Math.random() * chars.length)
            );
        }

        return password;
    };

    useEffect(() => {
        setData((prev) => ({
            ...prev,
            password: generateRandomPassword()
        }));
    }, []);

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !data.fullName.trim() ||
            !data.email.trim() ||
            !data.phone.trim() ||
            !data.password.trim()
        ) {
            toast.error("Please fill all fields");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(data.email)) {
            toast.error("Please enter a valid email");
            return;
        }

        if (data.phone.length < 10) {
            toast.error("Please enter a valid phone number");
            return;
        }


        try {
            setLoading(true)
            const res = await axios.post('https://abc-uknd.onrender.com/api/user/register', {
                name: data.fullName,
                email: data.email,
                mobile: data.phone,
                password: data.password
            })
            console.log(res.data);

            if (res.status === 200) {
                toast.success("Account Created Successfully!");
                navigate('/login')
            } else {
                toast.error(res.data.message);
            }

        } catch (error) {
            toast.error(error.response.data.message);
        } finally {
            setLoading(false)
        }





    };

    const handleGeneratePassword = () => {
        setData((prev) => ({
            ...prev,
            password: generateRandomPassword()
        }));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 to-emerald-50 flex items-center justify-center px-4 py-12">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
                    <div className="flex flex-col items-center mb-8">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            Create Account
                        </h2>
                        <p className="text-gray-500 mt-1">
                            Join us for better healthcare
                        </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {/* Full Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={data.fullName}
                                onChange={handleChange}
                                placeholder="John Doe"
                                className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={data.phone}
                                onChange={handleChange}
                                placeholder="+91 9876543210"
                                className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={data.password}
                                    readOnly
                                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                                >
                                    {showPassword ? (
                                        <Eye />
                                    ) : (
                                        <EyeClosed />
                                    )}
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={handleGeneratePassword}
                                className="mt-2 text-sm font-medium text-teal-600 hover:text-teal-700"
                            >
                                Generate New Password
                            </button>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
                        >
                            {
                                loading ? 'Creating...' : 'Create Account'
                            }
                        </button>
                    </form>

                    <p className="text-center text-gray-600 mt-6">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-teal-600 hover:text-teal-700 font-semibold"
                        >
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;