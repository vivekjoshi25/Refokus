import { motion } from "motion/react";
import React from "react";
function Marque({imagesurls,direction}){
    return(
        
        <div className="flex  w-full overflow-hidden ">
         <motion.div initial={{x:direction==='left'? '0':'-100%'}} animate={{x:direction==='left'?'-100%':'0'}} transition={{ease:"linear",duration:15,repeat:Infinity}} className="flex flex-shrink-0 gap-22 py-10 pr-40">
                {imagesurls.map(url=> <img src={url} className="flex-shrink-0 w-[6vw]"/>)}
          </motion.div>
            <motion.div initial={{x:direction==='left'? '0':'-100%'}} animate={{x:direction==='left'?'-100%':'0'}} transition={{ease:"linear",duration:15,repeat:Infinity}} className="flex flex-shrink-0 gap-22 py-10 pr-40">
                {imagesurls.map(url=> <img src={url} className="flex-shrink-0 w-[6vw]"/>)}
          </motion.div>
            
           
            
        </div>
    )
}
export default Marque;