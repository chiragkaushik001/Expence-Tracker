import React, { useState } from "react";
import Addexpence from "../components/boxes/Addexpence";
import Timeline from "../components/boxes/Timeline";
import MonthlyExpence from "../components/boxes/MonthlyExpence";
import Piechart from "../components/boxes/Piechart";
import Insights from "../components/boxes/Insights";
import RecentExpence from '../components/boxes/RecentExpence'
import Header from "../components/boxes/header";

const Dashboard = ({expences , setexpences}) => {

  return (
   <div>
         <Header />
     <div className="px-6">
      
      <Timeline expences = {expences} />
      <div className="flex gap-4">
        <Addexpence expences = {expences} setexpences = {setexpences} />
        <MonthlyExpence />
      </div>

      <div className="flex gap-4 mt-4">
         <Piechart/>

         <div className="flex flex-col gap-4">
          <Insights expences={expences}/>
          <RecentExpence expences ={expences}/>
         
          </div>      
 
      </div>
    </div>
   </div>
  );
};

export default Dashboard;
