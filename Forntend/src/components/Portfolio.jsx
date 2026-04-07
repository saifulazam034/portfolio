import React from 'react';
import  Mongo  from '../../public/Mongo.png';
import Expressjs from '../../public/Expressjs.png';
import react from '../../public/react.png';
import nodejs from '../../public/nodejs.png';
function Portfolio() {
    const CartItems =[
        {
            id:1,
            logo:Mongo,
            name:"MongoDB"
        },
        {
            id:2,
            logo:Expressjs,
            name:"ExpressJs"

        },
        {
            id:3,
            logo:react,
            name:"ReactJs"
        },
        {
            id:4,
            logo:nodejs,
            name:"NodeJs"
        }
    ]
  return (
    <div id='portfolio' className='max-w-screen-2xl mx-auto contianer px-4 md:px-20 mt-10'>
        <div>
            <h1 className='text-2xl font-semibold  text-blue-500'>PORTFOLIO</h1>
            <span className='underline text-xl mt-5 font-semibold  text-gray-500'>Featured Project</span>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-8'>
                {
                    CartItems.map((id)=>(
                        <div key={id} className='md:w-[300px] md:h-[300px] border-[2px] shadow-lg rounded-lg p-1 cursor-pointer hover:scale-105 duration-300'>

                            <img src={id.logo} alt="" className='w-[120px] h-[120px] rounded-full border-[2px] p-1 bg-amber-400' />
                            <div className='text-xl font-semibold'>{id.name}</div>
                            <p className='px-2 text-gray-500'>I am a proficient MERN Stack Developer with strong experience in building scalable, full-stack web</p>
                            <div className='justify-between flex mt-3'>
                                <button className='bg-pink-600 hover:bg-pink-400 text-white duration-200 px-6 py-3 rounded font-bold'>Video</button>
                                <button className='bg-pink-600 hover:bg-pink-400 text-white duration-200 px-6 py-3 rounded font-bold  '>Source Code</button>
                            </div>
                        </div>
                    
                    ))
                }
             
            </div>
        </div>
      
    </div>
  );
}

export default Portfolio;
