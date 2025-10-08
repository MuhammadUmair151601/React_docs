import React from "react";
import { FaFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";

const Card = () => {
  return (
    <div className="relative h-72 w-60 rounded-[40px] bg-gray-400/50 text-white p-5 overflow-hidden">
      <FaFileAlt />
      <p className="mt-3 text-xs font-semibold leading-tight">
        Lorem ipsum dolor sit amet consectetur adipisicing.
      </p>
      <div className="absolute bottom-0  w-full left-0 ">
        <div className="flex items-center justify-between px-5 mb-4">
          <h5>.4mb</h5>
          <span className="flex justigy-center justify-center  bg-black/40 rounded-full w-5 h-5">
            <MdOutlineFileDownload />
          </span>
        </div>
        <div className="w-full bg-green-500 px-5 py-3 flex items-center justify-center cursor-pointer">
          <h3>Download Now</h3>
          </div>
      </div>
    </div>
  );
};

export default Card;
