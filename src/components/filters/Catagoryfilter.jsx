import React, { useState } from 'react'
import {TableOfContents} from 'lucide-react'

const Catagoryfilter = ({expences , filters , setfilters , selectedCategory , setSelectedCategory}) => {

    const togglecatagory = cat => {
      setfilters( {catagory:cat })
    } 
    

  return (
    <div className='w-70 h-10 px-3  rounded-lg bg-white items-center flex border-2 border-zinc-400 gap-3'>
          <p className={`${selectedCategory !== ''  ? ' hidden ' : ''}`} > <TableOfContents size={18}  /> </p>
        <select onChange={(e)=>{setSelectedCategory(e.target.value) , togglecatagory(e.target.value)}} 
        value={selectedCategory} className=" w-full h-full  outline-none rounded-lg  ">
            
        <option className="" value=''  disabled >
        All Category
        </option>

        <option value="food">Food</option>
        <option value="travel">Travel</option>
        <option value="rent">Rent</option>
        <option value="shopping">Shopping</option>
        <option value="other">Other</option>
        </select>


      
    </div>
  )
}

export default Catagoryfilter
