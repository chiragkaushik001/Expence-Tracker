import React, { useMemo, useState } from "react";
import Catagoryfilter from "../components/filters/Catagoryfilter";
import MonthsFilter from "../components/filters/MonthsFilter";
import { Link } from "react-router-dom";
import { Home, Search } from "lucide-react";
import MinAndMax from "../components/filters/MinAndMax";
import ExpenceHistory from "../components/filters/ExpenceHistory";
import Pagination from "../components/logic/Pagination";

const Expences = ({ expences, setexpences }) => {
  const [selectedCategory, setSelectedCategory] = useState("");

  const [filters, setfilters] = useState({
    catagory: "all catagory",
  });

  const filterExpences = useMemo(() => {
    let data = [...expences];

    if (filters.catagory === 'all catagory') {
      return expences
    } 
     
    else {
      return data = data.filter((e) => filters.catagory === e.catagory);
    }
    
   
  }, [expences, filters.catagory]);

  const [page, setpage] = useState(1);
  const itemPerpage = 7;
  const startOfPage = (page - 1) * itemPerpage;
  const endOfPage = startOfPage + itemPerpage;
  const totalPages = Math.ceil(filterExpences.length / itemPerpage);

  const dataToshow = filterExpences.slice(startOfPage, endOfPage);

  const handlePagination = (pagenumber) => {
    setpage(pagenumber);
  };

  return (
    <div className="h-auto bg-white">
      <div
        id="header"
        className="h-14 w-full border-b-2 bg-white border-gray-400 flex justify-between p-3"
      >
        <h1 className="text-3xl font-bold text-gray-900 ml-3"> Expences</h1>
        <Link className="ml-[74%] mt-1 " to="/">
          {" "}
          <Home />{" "}
        </Link>

        <button className="bg-blue-600 text-white w-34 rounded-lg ">
          {" "}
          Add Expence{" "}
        </button>
      </div>

      <div id="main body" className=" h-auto w-full p-5 ">
        <div
          id="constainer"
          className="flex flex-col bg-gray-200 rounded-2xl  h-120 w-full py-3 "
        >
          <div className=" px-6">
            <div className="flex gap-3">
              <Catagoryfilter
                expences={expences}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                filters={filters}
                setfilters={setfilters}
              />
              <MonthsFilter expences={expences} />
              <MinAndMax expences={expences} />
              <button className="w-55 bg-white border-2 rounded-lg text-gray-700 border-zinc-400">
                {" "}
                Reset Filter
              </button>
            </div>

            <div className="bg-white mt-4 h-7 justify-center items-center  rounded-lg flex px-5 gap-3">
              <p>
                <Search size={17} className="text-gray-500" />
              </p>
              <input
                type="text "
                className=" h-full w-full outline-none"
                placeholder="Search expences"
              />
            </div>
          </div>

          <div
            id="heading"
            className="h-12 w-full  flex items-center px-5    mt-5 border-y-2  border-zinc-400 justify-between "
          >
            <h1 className="w-60 text-lg"> Date </h1>
            <h1 className="w-60 text-lg">Title</h1>
            <h1 className="w-60 text-lg">Category</h1>
            <h1 className="w-60 text-lg">Amount</h1>
            <h1 className="w-60 text-lg">Actions</h1>
          </div>

          <ExpenceHistory
            expences={expences}
            setexpences={setexpences}
            data={dataToshow}
          />

          <Pagination
            expences={expences}
            totalPages={totalPages}
            page={page}
            handlePagination={handlePagination}
          />
        </div>
      </div>
    </div>
  );
};

export default Expences;
