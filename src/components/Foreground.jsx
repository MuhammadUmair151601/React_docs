
import Card from "./Card";
import React, { useRef } from "react";

const Foreground = () => {
  const ref = useRef(null);
  const data = [ {
    desc: "This is the discription of the card that is fetched from object and is working perfectly fine.",
    fileSize: "0.9mb",
    close: false,
    tag: {
      isOpen: true,
      tagtitle: "Download Now",
      tagcolor: "green",
    },
  },
{
    desc: "This is the discription of the card that is fetched from object and is working perfectly fine.",
    fileSize: "0.9mb",
    close: false,
    tag: {
      isOpen: true,
      tagtitle: "Download Now",
      tagcolor: "green",
    },
  },
{
    desc: "This is the discription of the card that is fetched from object and is working perfectly fine.",
    fileSize: "0.9mb",
    close: false,
    tag: {
      isOpen: true,
      tagtitle: "Download Now",
      tagcolor: "green",
    },
  }
];
  return (
    <div ref={ref} className="fixed z-[3] w-full h-full flex gap-10 flex-wrap p-10">
      {data.map((item, index) => (
        <Card key={index} data={item} reference={ref} />
      ))}
    </div>
  );
};

export default Foreground;
