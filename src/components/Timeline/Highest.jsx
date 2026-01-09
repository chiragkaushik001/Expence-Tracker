import React from 'react'

const Highest = ({expences}) => {
  
    let max = expences.reduce((max , exp) => exp.amount > max ? exp.amount : max , 0)

  return (
     <div className='h-30 w-80  bg-white  py-4 px-8  '>
      <h1 className='text-gray-500 text-lg'> Highest </h1>
     <p className='text-2xl mt-2 font-medium'>₹{max}</p>
    </div>
  )
}

export default Highest
