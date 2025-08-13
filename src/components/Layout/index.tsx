import React from "react";
import { Link } from "react-router-dom";

const index = ({ children }) => {
  return (
    // Main Components/Children Wrapper
    <div>
      {/* navigation */}
      <div>
        <Link to={`/`}>
          <button>Home</button>
        </Link>
        <Link to={`/contact`}>
          <button>Contact</button>
        </Link>
      </div>
      {/* rendered children */}
      {children}
    </div>
  );
};

export default index;
