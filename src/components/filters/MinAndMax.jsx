import { Search } from 'lucide-react'
import React, { useState } from 'react'

const MinAndMax = () => {

  const [range, setrange] = useState(0)
  const [open, setopen] = useState(false)

  return (
    <div onClick={()=> {
            setopen(true)
          }}  className='w-130 h-10   rounded-lg bg-white items-center flex   ' >
           
         { !open ? <div className='w-130 border-2 border-zinc-400  h-10 px-10  rounded-lg bg-white items-center flex  gap-3  '>
           
          <Search size={17} className='text-gray-600' />
      
      <p className='text-gray-500'> Min  Amount  -  Max  Amount   </p>





         </div> 
         
         
         :<div  className='w-130 border-2 border-zinc-400  h-10 px-3  rounded-lg bg-white items-center flex  gap-3 '>
             <p className='w-22'> { !range ? 'Min - 0' :`Min - ${ range }`} </p>
        <input type="range" className='w-70 h-10' 
        min='0'
        max='10000'
        step='100'
        value={range}
        onChange={(e)=> {
            setrange(e.target.value)
        }} />
        <p>Max -10000</p>
          </div>}
      

    </div>
  )
}

export default MinAndMax
