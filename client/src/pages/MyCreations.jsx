import React, { useEffect, useState } from 'react'
import axios from "axios";
import { ThreeDot } from 'react-loading-indicators';
import { EllipsisVertical, X } from 'lucide-react';
import { Link } from 'react-router-dom';

function MyCreations({user}) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);

    const [isMenuIconShow, setIsMenuIconShow] = useState(false)
    const [id, setId] = useState(null);
    const [isMenuShow, setIsMenuShow] = useState(false)



    let handleDeletePost = async (id) => {
        try {
            let res = await axios.delete(`https://abc-uknd.onrender.com/api/post/${id}`, {
                headers: {
                    Authorization: localStorage.getItem('token')
                }
            })




            fetchBlogs()

        } catch (error) {
            toast.error(error.response.data.message)
        }
    }




    let fetchBlogs = async () => {
        setLoading(true);
        try {
            const response = await axios.get("https://abc-uknd.onrender.com/api/post", {
                headers: {
                    Authorization: localStorage.getItem('token')
                }
            });
            console.log(response.data.posts);
            let my_posts = response.data.posts.filter((item)=> item.user === user._id)

            setPosts(my_posts)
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
                {posts?.map((item, idx) => (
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
                                    onClick={() => handleDeletePost(item._id)}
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
                            {item.description}
                        </p>

                        {/* Footer */}
                        <div className="mt-5 flex justify-between items-center">
                            <span className="text-sm text-gray-400">
                                Post #{idx + 1}
                            </span>

                            <Link to={`/details/${item._id}`} className="text-[#009689] font-semibold hover:underline">
                                Read More →
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            <div>

                {
                    posts.length === 0 && (
                        <div className="text-center mt-10">
                            <h2 className="text-2xl font-bold text-gray-800">No posts found</h2>
                            <p className="text-gray-600">Create your first post to get started</p>
                        </div>
                    )
                }
            </div>


        </div>
    )
}

export default MyCreations