import { Link } from "react-router-dom";
import React from "react";

const RecentExpence = ({ expences }) => {
  const recentFiveExpences = expences.slice(-5);

  return (
    <div className="h-60 w-180 p-6  bg-white ">
      <h1 className="text-xl font-medium border-b-2 pb-3 border-gray-200">
        Recent Expences
      </h1>

   

      <div className="flex h-40">
        <div>
          { recentFiveExpences.reverse().map((exp, idx) => {
            return (
              <div key={idx} className="border-b-2 border-gray-200 w-100 ">
                <ul>
                  <li>
                    <div className="flex m-1 w-full justify-between ">
                      <span className="mr-2 font-bold">•</span>
                      <span className="text w-40 font-medium text-gray-700 ">
                        { !exp.title ? '' : exp.title[0].toUpperCase() + exp.title.slice(1)}
                      </span>

                      <span className=" w-15   "> ₹ {exp.amount}</span>
                      <span className="text-gray-500 w-15">
                        {" "}
                        {exp.catagory}{" "}
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            );
          })}
        </div>

        {expences.length >= 5 ? (
          <div className=" w-full h- flex items-center justify-center text-blue-500">
            <Link className="border-b-2 border-gray-300" to="/expences ">
            
              View All Expences
            </Link>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default RecentExpence;
