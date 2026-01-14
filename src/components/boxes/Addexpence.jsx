import React, { useState } from "react";

const Addexpence = ({expences , setexpences}) => {
    
  const [title, settitle] = useState('')
  const [amount, setamount] = useState('')
  const [catagory, setcatagory] = useState('')
  const [date, setdate] = useState('')
  const [error, seterror] = useState('')

  const handleSubmit = (e) =>{
      e.preventDefault();

      if (!title.trim() ) {
        seterror(" title is mandatory")
        return;
      } 

      else if (!amount ) {
        seterror(" amount is mandatory")
        return;
      } 

    const newExpence = {
         
      id: Date.now(),
        date,
        title,
        catagory,
        amount:Number(amount)
    }
     
     setexpences([...expences , newExpence])

          setamount('')
            setcatagory("")
        setdate('')
          settitle("")
          seterror('')
        }   





 

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col w-80  bg-white p-6 h-83 ">
        <h1 className="text-xl font-medium">Quick Add Expence</h1>

        <input
        onChange={(e)=>{
          settitle(e.target.value)
        }}  
        value={title}
        className="p-2 w-full h-10 border-2 border-zinc-400 outline-none rounded-lg  mt-2"
          type="text"
          placeholder="Title"
        />
           { <p  className={`   ${ title  ? 'hidden' :" text-red-500 text-sm"} `}>{error}</p>}
         
          <input
          onChange={(e)=>{
            setamount(e.target.value)
          }}
          value={amount}
          className="p-2 w-full h-10 border-2 border-zinc-400 outline-none rounded-lg mt-2"
          type="number"
          placeholder="Amount"
        />
        { <p  className={`   ${ amount  ? 'hidden' :" text-red-500 text-sm"} `}>{error}</p>}


    <select onChange={(e)=>{setcatagory(e.target.value)}} 
   value={catagory} className="p-2 w-full h-10 border-2 border-zinc-400 outline-none rounded-lg mt-2">
      
  <option className="" value=''  disabled >
  Category
  </option>

  <option value="food">Food</option>
  <option value="travel">Travel</option>
  <option value="rent">Rent</option>
  <option value="shopping">Shopping</option>
  <option value="other">Other</option>
</select>

        <input
        onChange={(e)=>{setdate(e.target.value)}}
        value={date}
          className="p-2 w-full h-10 border-2  border-zinc-400 outline-none rounded-lg mt-2"
          type="date"
          placeholder="Date"
        />
       

        <input
          className="p-2 w-full h-10 text-white mt-2 bg-blue-500 rounded-xl"
          type="submit"
          value="Add expences"
        />
      </form>
    </div>
  );
};

export default Addexpence;
