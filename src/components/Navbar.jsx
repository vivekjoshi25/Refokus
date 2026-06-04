import React from "react";
import Button from "./button";
function Navbar(){
    return(
       <div className="max-w-screen-xl mx-auto flex items-center py-6 justify-between border-b-[1px] border-zinc-700">
        <div className="nleft flex items-center">
            <img src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg" alt="" />
        <div className="links flex gap-14 ml-20">
            {["Home", "Work", "Culture" ,"", "News"].map((elem ,index)=>(
                elem.length===0?  <span className="w-[3px] h-7 bg-zinc-700"></span>:
                <a href="#" className="  text-sm flex items-center gap-1">
                   {index===1 && <span style ={{boxShadow: "0 0 0.45em #00FF19"}} className=" inline-block w-1 h-1 bg-green-400 rounded-full"></span>} 
                    {elem}
                </a>
            ))
        }
        </div>
        </div>
        <Button></Button>
       </div>
    )
}
export default Navbar;
//nothing just to green my github