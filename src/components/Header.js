import React from "react";
import {ReactTyped}  from "react-typed";


const Header = () => {
  return (
    <div className="header-wraper">
      <div className="main-info">
            <h1>Desenvolvimento web</h1>
            <ReactTyped
            className="type-text"
            strings={["Desenvolvimento web", "bootstrap", "react", "python"]}
            typeSpeed={40}
            backSpeed={60}
            loop
            />
            <a href="#" className="btn-main-offer">contact me</a>
      </div>

    </div>
  )
}

export default Header
