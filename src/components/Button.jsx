import React from "react";
import { IoIosReturnRight } from "react-icons/io";
function Button({title="get started"}) {
  return (
    <div className={"px-4 py-2 bg-zinc-100 text-black rounded-full flex items-center gap-2 w-fit"}>
      <span className="text-sm font-medium">{title}</span>
      <IoIosReturnRight />
    </div>
  );
}
export default Button;