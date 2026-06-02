import React, { useState } from "react";
import Product from "./Product";
import { motion } from "motion/react";
import arqitelVideo from "./Arqitel project video 4_3.webm";
import ttrVideo from "./TTR project video 4_3_H.264.webm";
import culaVideo from "./Cula_promo_new_4_3.mp4";
import manivVideo from "./Maniv-Compressed.mp4";
function Products(){
    const [pos,setPos]=useState(0)
    
    const mover=(val)=>
    {
        setPos(val*23);
        setCurrentVideo(products[val].video);
    }
    var products=[
        {title:"Arqitel", des:"With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate.", live:true , case:false ,video:arqitelVideo},
         {title:"TTR", des:"We've created an interactive site using generative AI to allow users to engage with our thinking about Ai, industry trends and design", live:true , case:false, video:ttrVideo},
          {title:"Cula", des:"We immersed ourselves in a 3D world we created to explain how Cula's platform collects data from carbon removal processes and converts them into carbon credit certificates.", live:true , case:true ,video:culaVideo},
           {title:"Maniv", des:"A global early-stage venture fund partnering with founders to advance cleaner, safer, and more sustainable movement of people and goods.", live:true , case:true, video:manivVideo}
    ]
    const [currentVideo, setCurrentVideo]=useState(products[0].video);
    return(
        <div className="bg-zinc-900 mt-20 relative ">
            {products.map((val,index)=><Product val={val} mover={mover} count={index}></Product>
            )}
            <div className="absolute top-0 w-full h-full pointer-events-none ">
                <motion.div initial={{y:pos ,x:"-50%"}} animate={{y:pos+`rem`}} transition={{ease:[0.76,0,0.24,1],duration:0.6}} className="absolute w-[28rem] h-[23rem] left-[44%]  bg-white overflow-hidden rounded-md ">
                    <video
                       key={currentVideo} // 👈 IMPORTANT (reload video on change)
                     src={currentVideo}
    className="w-full h-full object-cover"
    autoPlay
    loop
    muted
  />
                    

                   
                </motion.div>
            </div>
            
        </div>
    )
}
export default Products;