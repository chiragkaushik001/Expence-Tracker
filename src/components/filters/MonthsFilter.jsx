import React, { useState } from 'react'
import  DatePicker  from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css";



const MonthsFilter = ({expences}) => {


    const [date, setdate] = useState(null)

  return (
    <div className='w-70 h-10  rounded-lg bg-white'>

      <DatePicker
        
        selected={date}
        onChange={(d)=> setdate(d)}
        className= "px-3 w-70 h-10 border-2 border-zinc-400 outline-none rounded-lg placeholder-black"
      maxDate={new Date ()}
      dateFormat='dd/MM/yyyy'
        showMonthDropdown
         showYearDropdown 
         dropdownMode='select'
        placeholderText='All Months' />


  </div>
  )
}

export default MonthsFilter
