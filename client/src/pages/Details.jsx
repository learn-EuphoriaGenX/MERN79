import axios from 'axios'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { ThreeDot } from 'react-loading-indicators'
import { useParams } from 'react-router-dom'

function Details() {

    let { id } = useParams()
    let [data, setData] = useState(null)
    let [loading, setLoading] = useState(false)


    let getDetails = async () => {
        try {
            let res = await axios.get(`https://abc-uknd.onrender.com/api/post/${id}`)
            setData(res.data.post)
        } catch (error) {
            toast.error(error.response.data.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getDetails()
    }, [id]
    )
    if (loading) {
        return <div className='h-screen  bg-white/15 backdrop-blur-2xl w-screen flex justify-center items-center'><ThreeDot color="#009689" size="medium" text="loading..." textColor="#009689" /></div>

    }



    return (
        <div className='bg-white/15 w-screen flex justify-center items-center p-6'>

            <div className=''>
                <h1 className='text-2xl font-bold'>{data?.title}</h1>
                <div className='w-1/2 '>
                    <img className='rounded-2xl' src={data?.image} alt="" />
                </div>
                <div className='w-1/2 '>
                    <p>{data?.description}</p>
                </div>

            </div>


        </div>
    )
}

export default Details