import React, { useEffect, useState } from 'react'
import axios from "axios";
import { ThreeDot } from 'react-loading-indicators';

function Blogs() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);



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
        <div className='grid grid-cols-3 gap-2 place-items-center p-5'>
            

            {
                posts.map((item, idx) =>

                    <a key={idx} className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs hover:bg-neutral-secondary-medium">
                        <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8 line-clamp-1">{item.title}</h5>
                        <p className="text-body line-clamp-3">{item.body}</p>
                    </a>

                )
            }


        </div>
    )
}

export default Blogs