import React from 'react'

const App = () => {
  return (
    <div className='h-screen bg-slate-900 flex items-center justify-center'>
      <div className='h-[500px] w-[500px] bg-amber-500/50 rounded-xl p-10 space-y-4'>
      <div className='flex flex-col items-center gap-2.5'>
        <img src="https://img.freepik.com/premium-photo/memoji-emoji-handsome-smiling-man-white-background_826801-6987.jpg?semt=ais_hybrid&w=740&q=80" alt="" 
        className='h-32 w-32 rounded-full border-4 border-black object-cover'
        />
        <div className='w-full flex flex-col items-center'>
        <h1 className="text-3xl font-bold">Avatar Generator</h1>
        <p className='font-semibold'>Generate unlimited Avtar for your website</p>
        </div>
      </div>
      <div className='w-full flex flex-col items-center gap-4'>

      <select className='w-full p-2  bg-sl rounded bg-rose-300'>
        <option>Male</option>
      </select>
      <input type="text" placeholder="Enter Your Name" className='w-full p-2 bg-slate-700 rounded'/>
      </div>
      <div className='flex gap-2'>
        <button className='bg-cyan-500 p-3 rounded-xl flex-1 hover:scale-105 transition-transform'>Change</button>
        <button className='bg-cyan-500 p-3 rounded-xl flex-1 hover:scale-105 transition-transform'>Download</button>
        <button className='bg-cyan-500 p-3 rounded-xl flex-1 hover:scale-105 transition-transform'>Copy</button>
      </div>
      </div>
    </div>
  )
}

export default App
