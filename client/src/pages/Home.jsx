import React from 'react'

function Home({ user }) {
    return (
        <div className='flex flex-col items-center justify-center gap-10 p-5 bg-red-100'>
            {
                user && <h3 className='font-bold text-3xl'>Welcome {user.name}</h3>
            }
            <h3 className='font-bold text-3xl'>This is Home Page</h3>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eligendi cumque laboriosam excepturi eius culpa voluptate veritatis dolores nam ea. Porro sequi dolorum quo ipsum blanditiis voluptatum suscipit vitae, similique explicabo voluptas voluptate tempora quasi quae, esse nostrum dignissimos necessitatibus. Optio inventore aspernatur perspiciatis dolorum atque. Ipsam distinctio odio placeat aliquid. Inventore neque repudiandae facilis, ipsum ea sunt debitis autem! Praesentium delectus ratione, expedita molestiae ipsam modi iure, maiores beatae quidem harum vitae corrupti, veniam sed vel? Quia ab fuga optio, voluptatum ipsam quibusdam aspernatur nobis vitae, facilis molestias ratione sapiente cumque dolorum laborum consequuntur sequi, suscipit id. Tenetur, debitis illo!</p>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eligendi cumque laboriosam excepturi eius culpa voluptate veritatis dolores nam ea. Porro sequi dolorum quo ipsum blanditiis voluptatum suscipit vitae, similique explicabo voluptas voluptate tempora quasi quae, esse nostrum dignissimos necessitatibus. Optio inventore aspernatur perspiciatis dolorum atque. Ipsam distinctio odio placeat aliquid. Inventore neque repudiandae facilis, ipsum ea sunt debitis autem! Praesentium delectus ratione, expedita molestiae ipsam modi iure, maiores beatae quidem harum vitae corrupti, veniam sed vel? Quia ab fuga optio, voluptatum ipsam quibusdam aspernatur nobis vitae, facilis molestias ratione sapiente cumque dolorum laborum consequuntur sequi, suscipit id. Tenetur, debitis illo!</p>

        </div>
    )
}

export default Home