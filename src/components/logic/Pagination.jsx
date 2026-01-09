import React, { useState } from 'react'

const Pagination = ({expences , totalPages , handlePagination , page }) => {
 
   return (
     
    <div className='ml-[90%] bg-white h-14 mt-3 mr-3 '>

    {Array.from({length:totalPages}  , (_ , i) => {
    
       return <button key={i}
        onClick={() =>handlePagination(i+1)}
        className={`px-2 py-1 rounded-lg ${page === i + 1 ? "bg-blue-500 text-white " : ''} `} > {i+1}
            
           </button>

    })}  
      </div>
   
  
  )
}

export default Pagination
