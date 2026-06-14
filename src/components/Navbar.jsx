import React from "react";
import {Link} from "react-router-dom";

function Navbar() {

    return (
        <nav
            style={
                {display: "flex",
                gap:"20px",
                    padding:"10px",
                    backgroundColor:"lightgray"
                }
            }
        >
            <Link to="/"> Home </Link>
            <Link to="/about"> About Us </Link>

        </nav>
    );
}

export default Navbar;