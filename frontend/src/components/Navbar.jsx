import React from "react";
import {navbarStyles} from '../assets/dummyStyles';

const Navbar =() =>{
  return(
    <>
    <div className={navbarStyles.navbarBorder}>
    </div>
    <nav className={'${navbarStyles.navbarContainer} $'}>
    </nav>
    </>
  )
}
export default Navbar