import React from 'react';

function Contact() {
  return (
    <div id='contact' className='max-w-screen-2xl container mx-auto px-4 md:px-20 mt-10 '>
        <h1 className='text-3xl font-bold mb-5'>Contact Me</h1>
        <span className='text-xl text-gray-500 mt-5'>Fill Out Of Form Below To Contact Me</span>
        <div className='flex  flex-col items-center justify-center mt-5'>

            <form action="" className='bg-slate-100 w-95 px-6 py-6 rounded-xl'>
                <h1 className='text-xl font-bold text-gray-600 mb-5'>Send Me your Message</h1>
                <div className='flex flex-col mb-4'>
                    <label htmlFor="">Full Name</label>
                <input type="text"
                id='name'
                placeholder='Enter your name' className='shadow rounded-lg appearance-none outline-none px-3 py-2 ' />
                </div>
                <div className='flex flex-col mb-4'>
                    <label htmlFor="">Email</label>
                <input type="email"
                id='name'
                placeholder='Enter your email ' className='shadow rounded-lg appearance-none outline-none px-3 py-2 ' />
                </div>
                <div className='flex flex-col mb-4'>
                    <label htmlFor="">Full Name</label>
                <textarea type="text"
                id='message'
                placeholder='Enter your message' className='shadow rounded-lg appearance-none outline-none px-3 py-2 ' />
                </div>
                <button className='font-bold bg-amber-800 hover:bg-amber-600 text-green-700 py-2 px-4 rounded duration-300 cursor-pointer'>Send</button>
            </form>

        </div>
      
    </div>
  );
}

export default Contact;
