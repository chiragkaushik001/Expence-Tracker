import React, { useState } from "react";
import Header from "./components/boxes/header";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./routes/Dashboard";
import Expences from "./routes/Expences";
import Analyse from "./routes/Analyse";

const App = () => {
  const [expences, setexpences] = useState([]);
 

  return (
    <div className="bg-gray-200">
     
      <Routes>
        <Route
          path="/"
          element={<Dashboard expences={expences}  setexpences={setexpences} />}
        />

        <Route
          path="/expences"
          element={<Expences expences={expences} setexpences={setexpences} />}
        />

        <Route path="/analyse" element={<Analyse />} />
      </Routes>
    </div>
  );
};

export default App;
