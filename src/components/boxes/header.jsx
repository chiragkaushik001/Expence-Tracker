import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="h-14 w-full border-b-2 bg-white border-gray-400 flex justify-between p-3 ">
      <div>
     <h1 className="text-2xl font-bold ml-3 ">EXPENCE TRACKER</h1>
      </div>
     
     <div className="flex gap-4 font-medium mr-6">
         <Link  to='/expences'>Expences</Link>
       <Link to= '/analyse' > Analyse </Link>
      

     </div>

    </div>
  );
};

export default Header;
