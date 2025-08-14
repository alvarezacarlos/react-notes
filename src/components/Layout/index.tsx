import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../Navbar";

const index = ({ children }) => {
  return (    
    <>      
      <Navbar />
      {children}
    </>
  );
};

export default index;