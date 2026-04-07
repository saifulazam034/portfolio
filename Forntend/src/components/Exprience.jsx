
 import React from 'react';
 import  javascript  from '../../public/javascript.png';
 import html from '../../public/html.png';
 import graphic from '../../public/graphic.png';
 import tailwind from '../../public/tailwind.png';
 import  Mongo  from '../../public/Mongo.png';
import Expressjs from '../../public/Expressjs.png';
import react from '../../public/react.png';
import nodejs from '../../public/nodejs.png';
function Exprience() {
     const CartItems =[
         {
             id:1,
             logo:javascript,
             name:"JavaScript"
         },
         {
             id:2,
             logo:html,
             name:"HTML"
 
         },
         {
             id:3,
             logo:tailwind,
             name:"TailwindCSS"
         },
         {
             id:4,
             logo:graphic,
             name:"Graphic Design"
         },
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
     <div id='experience' className='max-w-screen-2xl mx-auto contianer px-4 md:px-20 mt-10'>
         <div>
             <h1 className='text-2xl font-semibold  text-blue-500'>Experience</h1>
             <p className='text-xl mt-5 font-semibold  text-gray-500'>I have more then one Exprience in this technologies.</p>
             <div className='grid grid-cols-2 md:grid-cols-4 gap-8 mt-10'>
                 {
                     CartItems.map((id)=>(
                         <div key={id} className='flex flex-col items-center justify-center md:w-[200px] md:h-[200px] border-[2px] rounded-full p-1 cursor-pointer hover:scale-105 duration-300'>
 
                             <img src={id.logo} alt="" className='w-[150px] p-1 rounded-full text-pink-200' />
                             <div className='text-gray-500 text-sm font-semibold'>{id.name}</div>
            
                         </div>
                     
                     ))
                 }
              
             </div>
         </div>
       
     </div>
   );
 }
 

 

export default Exprience;
