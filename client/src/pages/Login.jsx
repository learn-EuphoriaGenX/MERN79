import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeClosed } from 'lucide-react'
import toast from "react-hot-toast";
import axios from "axios";

const Login = ({ setUser }) => {
    const [passwordVisible, setPasswordVisible] = useState(true)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState({
        email: "",
        password: ""
    })

    let navigate = useNavigate()

    let handleSubmit = async (e) => {
        e.preventDefault()
        console.log(data);

        if (data.email == '' || data.password == '') {
            toast.error("Please fill all the fields", {
                position: "bottom-right"
            })
            return
        }


        try {
            setLoading(true)
            const res = await axios.post('https://abc-uknd.onrender.com/api/user/login', {
                email: data.email,
                password: data.password
            })

            console.log(res);


            if (res.data.status == 200) {
                toast.success(res.data.message);
                setUser(res.data.user)
                localStorage.setItem('token', res.data.token)
                navigate('/')
            } else {
                toast.error(res.data.message);
            }

        } catch (error) {
            toast.error(error.response.data.message);
        } finally {
            setLoading(false)
        }


    }






    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 to-emerald-50 flex items-center justify-center px-4 py-12">
            <div className="max-w-md w-full">
                {/* Card */}
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
                    {/* Logo & Header */}
                    <div className="flex flex-col items-center mb-8">

                        <h2 className="text-2xl font-semibold text-gray-800">Welcome Back</h2>
                        <p className="text-gray-500 mt-1">Sign in to access your account</p>
                    </div>

                    {/* Login Form */}
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <input
                                type="text"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData({ ...data, email: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div className="relative">
                            <input
                                type={passwordVisible ? "text" : "password"}
                                name="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData({ ...data, password: e.target.value })
                                }
                                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
                                placeholder="••••••••"
                            />

                            <button
                                type="button"
                                onClick={() => setPasswordVisible(!passwordVisible)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                            >
                                {passwordVisible ? <Eye /> : <EyeClosed />}
                            </button>
                        </div>
                        {/* Remember Me + Forgot Password */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="rememberMe"
                                    className="w-4 h-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500"
                                />
                                <span className="text-sm text-gray-600">Remember me</span>
                            </label>

                            <a href="#" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                                Forgot Password?
                            </a>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                            {
                                loading ? 'Logging in...' : 'Sign In'
                            }
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-white px-4 text-gray-500">or</span>
                        </div>
                    </div>

                    {/* Sign Up Link */}
                    <p className="text-center text-gray-600">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-teal-600 hover:text-teal-700 font-semibold">
                            Sign Up
                        </Link>
                    </p>
                </div>


            </div>
        </div>
    );
};

export default Login;