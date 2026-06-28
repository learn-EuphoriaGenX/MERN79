import React, { useEffect, useState } from 'react'
import axios from "axios";
import { ThreeDot } from 'react-loading-indicators';
import { EllipsisVertical, X } from 'lucide-react';

function MyCreations() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);

    const [isMenuIconShow, setIsMenuIconShow] = useState(false)
    const [id, setId] = useState(null);
    const [isMenuShow, setIsMenuShow] = useState(false)








    let fetchBlogs = async () => {
        setLoading(true);
        try {
            const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
            setPosts(response.data)
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBlogs()
    }, [])

    if (loading) {
        return <div className='h-screen  bg-white/15 backdrop-blur-2xl w-screen flex justify-center items-center'><ThreeDot color="#009689" size="medium" text="loading..." textColor="#009689" /></div>

    }

    return (
        <div className='p-5' >


            <div className="grid grid-cols-3 gap-6">
                {posts.map((item, idx) => (
                    <div
                        key={idx}
                        onMouseEnter={() => {
                            setIsMenuIconShow(true);
                            setId(idx);
                        }}
                        onMouseLeave={() => {
                            setIsMenuIconShow(false);
                            setIsMenuShow(false);
                        }}
                        className="relative bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 p-6 cursor-pointer hover:-translate-y-1"
                    >
                        {/* Three Dot */}
                        {isMenuIconShow && id === idx && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsMenuShow(!isMenuShow);
                                }}
                                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition"
                            >
                                <EllipsisVertical className="w-5 h-5 text-gray-600" />
                            </button>
                        )}

                        {/* Dropdown */}
                        {isMenuShow && id === idx && (
                            <div className="absolute right-4 top-14 w-40 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-50">
                                <button
                                    className="w-full text-left px-4 py-3 hover:bg-red-50 hover:text-red-600 transition"
                                >
                                    🗑 Delete
                                </button>

                                <button
                                    className="w-full text-left px-4 py-3 hover:bg-emerald-50 hover:text-emerald-600 transition"
                                >
                                    ✏ Update
                                </button>
                            </div>
                        )}

                        {/* Content */}
                        <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-1">
                            {item.title}
                        </h2>

                        <p className="text-gray-600 leading-7 line-clamp-3">
                            {item.body}
                        </p>

                        {/* Footer */}
                        <div className="mt-5 flex justify-between items-center">
                            <span className="text-sm text-gray-400">
                                Post #{idx + 1}
                            </span>

                            <button className="text-[#009689] font-semibold hover:underline">
                                Read More →
                            </button>
                        </div>
                    </div>
                ))}
            </div>


        </div>
    )
}

export default MyCreations