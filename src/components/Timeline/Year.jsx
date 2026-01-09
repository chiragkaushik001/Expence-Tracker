import React from 'react'


const Year = ({expences}) => {

  const currentyear = new Date().getFullYear()

  const yearlyTotal = expences.reduce((sum , exp) => sum + exp.amount , 0)
  
  
  

  return (
 
       <div className=' h-30 w-80 bg-white py-4 px-8  '>
      <h1 className='text-gray-500 text-lg  ' >This Year </h1>
       <p className='text-2xl mt-2 font-medium'>₹{yearlyTotal}</p>
    </div>

  )
}

export default Year
