import React from "react";
import Navbar from "./components/Navbar";
import Work from "./components/Work";
import Stripes from "./components/Stripes";
import Products from "./components/Products";
import Marques from "./components/Marques";
import Cards from "./components/Cards";
import LocomotiveScroll from 'locomotive-scroll';


function App(){
    const scroll = new LocomotiveScroll();
    return(
        <div className="w-full h-screen bg-zinc-900 text-white font-['satoshi_variable']">
            <Navbar></Navbar>
            <Work></Work>
            <Stripes></Stripes>
            <Products></Products>
            <Marques/>
            <Cards/>
        </div>
    )
}
export default App;