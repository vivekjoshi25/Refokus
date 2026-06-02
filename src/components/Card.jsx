import { motion } from "motion/react";
import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

function Card({width,start,para,hover='false'}){
    return(
        <motion.div whileHover={{backgroundColor:hover && "#7443ff",padding:"25px"}} className={`bg-zinc-800 p-5 rounded-xl ${width} min-h-[30rem] flex flex-col justify-between`}>
            <div>
            <div className="w-full flex justify-between items-center">
                <h3>heading</h3>
                <IoIosArrowRoundForward/>
            </div>
            <h1 className="text-3xl font-medium mt-5">whatever</h1>
     </div>
     <div className="down w-full">
        {start &&(
            <>
             <h1 className="text-6xl font-semibold tracking-tight leading-none">start a project</h1>
        <button className="rounded-full border-[1px] mt-5 py-2 px-5 border-zinc-50">Contact us</button>
        </>
        ) }
       {para &&
        <p className="font-medium text-zinc-500 text-sm">Lorem ipsum dolor sit amet.</p>
       }
       
     </div>
        </motion.div>
    )
}
export default Card;