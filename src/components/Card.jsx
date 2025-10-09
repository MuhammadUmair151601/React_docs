import React from "react";
import { FaFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import {motion} from "framer-motion"

const Card = ({data, reference}) => {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale:1.2}} className="relative h-72 w-60 rounded-[40px] bg-gray-400/50 text-white p-5 overflow-hidden flex-shrink-0">
      <FaFileAlt />
      <p className="mt-3 text-xs font-semibold leading-tight">
        {data.desc}
      </p>
      <div className="absolute bottom-0  w-full left-0 ">
        <div className="flex items-center justify-between px-5 mb-4">
          <h5>{data.fileSize}</h5>
          <span className="flex justigy-center justify-center  bg-black/40 rounded-full w-5 h-5">
            {data.close ? <IoClose /> : <MdOutlineFileDownload />} 
          </span>
        </div>
        {
          data.tag.isOpen ?  <div className="w-full bg-green-500 px-5 py-3 flex items-center justify-center cursor-pointer">
          <h3>{data.tag.tagtitle}</h3>
          </div> : null
        }
      </div>
    </motion.div>
  );
};

export default Card;
