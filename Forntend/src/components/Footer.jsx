import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube } from 'react-icons/fa';
import { FaHandHoldingHeart } from "react-icons/fa";
function Footer() {
  return (
    <>
    <hr className='text-gray-200' />
    <footer className='py-10'>
    <div className='max-w-screen-2xl mx-auto contianer px-4 md:px-20 '>
        <div className='items-center justify-center flex flex-col'>
            <div className='flex text-2xl space-x-5 '>
                <FaFacebook className='text-blue-600'/>
                <FaYoutube className='text-red-500'/>
                <FaInstagram className='text-amber-950'/>
                <FaLinkedinIn className='text-blue-600'/>
                <FaTiktok/>
                  </div>
                <div className='text-sm text-gray-300 mt-8 flex  pt-8 flex-col items-center border-t border-gray-400'>
                    <p>Copy@ 2026 Is Your Pleasure Year</p>
                    <p className=''>Good Luck Azam</p>
                    <FaHandHoldingHeart className='text-red-600' />
                </div>
          

        </div>
      
    </div>
    </footer>
    </>
  );
}

export default Footer;
