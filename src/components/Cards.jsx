import React from "react";
import Card from "./card";
function Cards(){
    return(
        <div className="bg-zinc-900 w-full">
            <div className="max-w-screen-xl mx-auto py-20 flex gap-2">
                <Card width={"basis-1/3"} start={false} para={true} hover="true"/>
                <Card width={"basis-2/3"} start={true} para={false}/>
            </div>
             </div>
    )
}
export default Cards;