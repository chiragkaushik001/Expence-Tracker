import React, { useState } from 'react'

const ExpenceHistory = ({expences , setexpences , data}) => {

  
  
  const deleteExpence = (id) => {
      setexpences( expences.filter( exp => exp.id !== id ))
       } 


        return (
    

          <div className="px-0.5 h-full w-full">
       <div id="history" className="h-full w-full bg-white flex flex-col ">
        
        {data.length === 0 ? " No Expences Yet" :[...data].reverse().map((exp ,idx )=> {
               
               return <div key={idx} className="h-10 w-full flex  items-center px-5 border-b-2  border-zinc-400 justify-between "> 

               <p className=" w-60 text-lg"> {exp.date} </p>

               <p className=" w-60 text-lg"> {exp.title[0].toUpperCase()+ exp.title.slice(1)} </p>

                 <p className="px-2 w-60 text-lg"> {exp.catagory[0].toUpperCase() + exp.catagory.slice(1)} </p>

                   <p className=" w-50 text-lg"> {exp.amount} </p>
                 <div className="  w-60 text-lg flex gap-5 mr-10 ">

                  <button onClick={()=> handleEdit ()} className="bg-blue-500 w-20 text-white rounded-lg hover:cursor-pointer"> Edit </button>

                  <button
                  className="bg-red-500 w-25 hover:cursor-pointer text-white rounded-lg"
                   onClick={()=> deleteExpence(exp.id)}> Delete </button>
                 </div>
               </div>
              
        }) }

      </div>
     </div>
 
  )
}

export default ExpenceHistory
