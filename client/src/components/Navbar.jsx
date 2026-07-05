import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navbar({ user, setUser }) {

    let navigate = useNavigate()

    let handleLogout = () => {
        localStorage.removeItem('token')
        setUser(null)
        navigate('/login')
    }


    return (
        <nav className="bg-neutral-primary  w-full z-20 top-0  border-b border-default">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <a href="https://flowbite.com/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">BlogoPedia</span>
                </a>
                <button type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary">
                    <span className="sr-only">Open main menu</span>
                    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14" /></svg>
                </button>
                <div className="hidden w-full md:block md:w-auto" id="navbar-default">
                    <ul className="font-medium flex flex-col items-center p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
                        <li>
                            <Link to="/" className="block py-2 px-3 bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0">Home</Link>
                        </li>
                        <li>
                            <Link to="/blogs" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Blogs</Link>
                        </li>
                        {
                            user &&
                            <>

                                <li>
                                    <Link to="/create" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Create</Link>
                                </li>
                                <li>
                                    <Link to="/my-creations" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">My Creations</Link>
                                </li>
                            </>
                        }

                        {
                            !user ? (
                                <div className="flex items-center gap-4">
                                    <Link
                                        to={"/register"}
                                        className="text-teal-600 hover:text-teal-700 font-medium transition-colors"
                                    >
                                        Sign Up
                                    </Link>
                                    <Link
                                        to="/login"
                                        className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
                                    >
                                        Log In
                                    </Link>
                                </div>
                            ) :
                                (
                                    <div>
                                        <button
                                            onClick={handleLogout}
                                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
                                        >
                                            Log out
                                        </button>
                                    </div>
                                )
                        }
                    </ul>
                </div>
            </div>
        </nav>

    )
}

export default Navbar


