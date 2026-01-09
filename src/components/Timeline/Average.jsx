import React from 'react'

const Average = ({expences}) => {

     let total = expences.reduce((acc , exp) =>acc + exp.amount , 0) 
   const average  = Math.round(total / 12)
   
 return (
     <div className='h-30 w-80  bg-white  py-4 px-8   '>
      <h1 className='text-gray-500 text-lg  ' > Avg / Month </h1>
   <p className='text-2xl mt-2 font-medium'>₹{average} </p>

    </div>
  )
}

export default Average
