import React from 'react';
import { ReactTyped,Typed } from "react-typed";
import { FaFacebook, FaFacebookSquare, FaInstagram, FaLinkedin, FaTwitter, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { SiExpress, SiMongodb, SiNodedotjs, SiReact } from "react-icons/si";
function Baner() {
  return (
    <>
    <div id='home' className='max-w-screen-2xl mx-auto container px-4 md:px-20 py-20'>
      <div className='flex flex-col md:flex-row    '>
        <div className='md:w-1/2 mt-12 md:mt-10 space-y-2 order-2 md:order-1 '>
        <span className='text-2xl font-bold mb-4 mt-8'>WelCome In My Feed!..</span>
        <div className='flex space-x-2 text-2xl font-semibold mt-2 '>
        <h1>Hello i'm a</h1>
        {/* <span >Developer</span> */}
        <ReactTyped className='text-pink-700 '
          strings={["Developer..","Programmer..","Coder.."]}
          typeSpeed={40}
          backSpeed={50}
          loop={true}
        />

        </div>
        <div className='text-gray-600 mt-8 text-sm md:text items-center justify-center'>
        <p>

I’m a web developer focused on building responsive, high-performance websites with clean code and modern design.

Creative

I design and develop modern, responsive websites that turn ideas into smooth digital experiences.

Want it more personal, tech-heavy (MERN),</p>

<br />
 <div className='flex flex-col items-center md:flex-row justify-between mt-8 '> 
  <div className=' space-y-2  '>
   <h1 className=' font-semibold '>Available On</h1>
  <ul className='flex space-x-3 text-2xl'>
    
  <li><a href="https://www.facebook.com"><FaFacebook className='text-blue-600 hover:scale-105' /> </a></li>
  {/* <FaTwitter className='text-green-800 hover:scale-105'/> */}
 <li><a href="https://pk.linkedin.com"></a> <FaLinkedin className='text-blue-600 hover:scale-105'/></li>
 <li> <a href="https://www.youtube.com"><FaYoutube className='text-red-600 hover:scale-105'/></a></li>
  <li> <a href="https://www.instagram.com"> <FaInstagram className='text-green-800 hover:scale-105'/></a></li>
  {/* <FaWhatsapp className='text-green-800 hover:scale-105'/> */}
  </ul>
</div>

<div className=' space-y-2  '>

<h1 className=' font-semibold mb-3'>Currently Working On</h1>
  <ul className='flex space-y-3 space-x-3 text-2xl '>
  <li><SiMongodb className='text-green-400 hover:scale-105' /></li>
  {/* <FaTwitter className='text-green-800 hover:scale-105'/> */}
 <li> <SiExpress className='text-yellow-300 hover:scale-105'/></li>
 <li> <SiReact className='text-green-800 hover:scale-105'/></li>
  <li> <SiNodedotjs  className='text-gray-700 hover:scale-105'/></li>
  {/* <FaWhatsapp className='text-green-800 hover:scale-105'/> */}
  </ul>
  </div>
  </div>
  </div>
</div>
<div className=' md:w-1/2 md:ml-48  md:mt-10  sm:order-1'>
  <img src="myimage.jpg" alt="" className='md:w-[450px] w-[350px] h-[350px] md:h-[450px] rounded-full ' />
</div>
</div>
      </div>
<hr className='text-gray-400 py-1 px-1' />
      </> 
  );
}

export default Baner;
