import React from 'react'
import Month from '../Timeline/Month'
import Year from '../Timeline/Year'
import Average from '../Timeline/Average'
import Highest from '../Timeline/Highest'

const Timeline = ({expences}) => {
  return (
    <div className=' h-40 w-full py-6  flex justify-between items-center' >
       
       <Month expences={expences} />
       <Year expences={expences}/>
       <Average expences={expences}/>
      <Highest expences={expences}/>

    </div>
  )
}

export default Timeline
