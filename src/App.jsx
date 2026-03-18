import React from "react";
import "./stylesheets/homepage.css";
import Navbar from "./components/Navbar";
import Homepage from "./pages/Homepage";

const App = () => {
  return (
    <>
      <div className="page-area">
        <div className="top-part">
          <Homepage />
        </div>
        <Navbar />
      </div>
    </>
  );
};

export default App;
