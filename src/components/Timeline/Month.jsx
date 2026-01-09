import React from "react";

const Month = ({ expences }) => {
  const currentMonth = new Date().getMonth();

  const monthlyExpences = expences
    .filter((exp) => new Date(exp.date).getMonth() === currentMonth)
    .reduce((acc, exp) => acc + Number(exp.amount), 0);

    
    

  return (
    <div className="h-30 w-80 bg-white py-4 px-8 ">
      <h1 className="text-gray-500 text-lg  ">This Month </h1>
      <p className="text-2xl mt-2 font-medium">₹{monthlyExpences}</p>
    </div>
  );
};

export default Month;
