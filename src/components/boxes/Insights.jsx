import React from "react";

const Insights = ({ expences }) => {
  const categoryTotals = expences.reduce((acc, exp) => {
    const category = exp.catagory;

    if (!acc[category]) {
      acc[category] = 0;
    }

    acc[category] += Number(exp.amount);

    return acc;
  }, {});  



  const categoryArray = Object.entries(categoryTotals);

  const highestSpentCatagory =
    !categoryArray.length >= 1
      ? ""
      : categoryArray.reduce(
          (max, curr) => (curr[1] > max[1] ? curr : max),
          categoryArray[0]
        )[0];

    const monthTotals = expences.reduce((acc, exp) => {
      const month = new Date(exp.date).getMonth() 

      if ( !acc[month])
           acc[month] = 0 
        
      acc[month] += exp.amount

      return acc

    } , {} ) 

    const monthsArray = Object.entries(monthTotals)

    const monthlowest = monthsArray.length ===  0 ? '' : monthsArray.reduce ( (acc, curr) =>{ return acc[1] > curr[1] ? curr : acc} , monthsArray[0]) [0];

     const months =  ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
     
     const lowestSpentMonthName = months[monthlowest]

   return (
    <div className={` ${expences.length === 0  ? " h-40 w-180 p-6 bg-white flex items-center justify-center text-2xl" : 'h-40 w-180 p-6 bg-white'} `}>
   { expences.length === 0 ? "Start your journey " : <div>
        <h1 className="text-xl font-medium mb-4">Insights</h1>
      <p  className={ 'font-medium text-gray-700'}>
        {" "}
          Highest Catagory{" "}
        <span className="font-normal text-zinc-600">
          {highestSpentCatagory}
        </span>{" "}
      </p>
      <p className="font-medium text-gray-700">
        {" "}
        Lowest spent month : <span  className="font-normal text-zinc-600" >{ lowestSpentMonthName  } </span>{" "}
      </p>
    </div>}
    </div>
  );
};

export default Insights;
