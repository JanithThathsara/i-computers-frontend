import React, { useState } from 'react'

const Test = () => {

  const [count, setCount] = useState(100)
  const [isVisible, setIsVisible] = useState(true)


  return (
    <div className="w-full h-full bg-yellow-400 flex justify-center items-center">

      <button onClick={()=> {

        setIsVisible(!isVisible)

      }} className='w-[50px] h-[50px] bg-red-600 text-white'>{isVisible ?"X" : "O"}</button>

      {isVisible && <div className='w-[400px] h-[400px] bg-white flex justify-center items-center flex-col'>
        <h1 className='text-[55px]'>{count}</h1>
        <div className='w-full h-[50px] flex justify-center items-center gap-5'>

          <button onClick={ ()=> {

            setCount(count -1)

          }} className='w-[100px] h-[45px] bg-red-600 text-white'>decrement</button>

          <button onClick={
            () => {

              setCount(count +1)

            }
          } className='w-[100px] h-[45px] bg-green-600 text-white'>increment</button>
        </div>
      </div>}

    </div>
  )
}

export default Test