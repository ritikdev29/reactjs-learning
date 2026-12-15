import React from 'react'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <form className='flex items-start  flex-col gap-4 p-10 justify-between' >
        <input
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 py-2 border-2 rounded' />
        <input
          type="text"
          className='h-20 px-5 py-2 border-2 rounded'
          placeholder='Write Details' />

        <button className='bg-white text-black px-5 py-2 rounded cursor-pointer'>Add Notes</button>


      </form >
      Hey !
    </div>
  )
}

export default App
