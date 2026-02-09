import React from "react";
import { useLocation } from "react-router-dom";

import Useproduct from "./Useproduct";

const Properties = () => {

  const { product, add,likes, toggleLike, increasAdd,decreasAdd , setBar,addToList } = Useproduct();
 
  const location = useLocation();
  const category = new URLSearchParams(location.search).get("category");
  
  const search = new URLSearchParams(location.search).get("search");

const filteredData = (product|| []).filter(item => {
  const matchCategory = category
    ? item.category.toLowerCase() === category.toLowerCase()
    : true;
  const matchSearch = search
    ? item.p.name.toLowerCase().includes(search.toLowerCase())
    : true;
  return matchCategory && matchSearch;
});
  return (
    <div className="px-4 ">
      <h1 className="text-2xl font-bold mt-380 md:mt-250 lg:mt-10">
        {category ? category.toUpperCase() : "ALL PRODUCTS"}
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mt-20 md:mt-20 lg:mt-6">
        {filteredData.map((i, index) => (
          <div
            key={i.p.code} onClick={()=>{addToList(i);setBar(true);}} className="bg-white rounded-3xl text-center relative p-3">
            <img className="h-[200px] mx-auto"src={i.p.pic} alt={i.p.name}/>
            <h1 className="absolute top-4 text-red-600 font-bold animate-pulse text-2xl">{add[i.p.code]}</h1>
            <i onClick={() => toggleLike(index)}
              className={`absolute top-4 right-4 text-xl cursor-pointer
                ${
                  likes[index]
                    ? "fa-solid fa-heart text-red-500" : "fa-regular fa-heart text-gray-400"
                }`}
            ></i>
            <h1 className="text-xl font-bold">{i.p.name}</h1>
            <h2 className="text-sm text-gray-500">{i.p.descrip}</h2>

            <p className="text-gray-400 mt-2">
              <i onClick={()=>decreasAdd(i.p.code)} className="fa-solid fa-circle-minus text-green-500 text-xl cursor-pointer"></i>
              <span className="text-green-500 font-bold text-xl px-2">
                ${i.p.price}
              </span>
              /kg
              <i onClick={()=>increasAdd(i.p.code)} className="fa-solid fa-circle-plus px-3 text-green-500 text-xl cursor-pointer" ></i>
            
            </p>
          </div>
        ))}
      </div>
    </div>
  );
 
};

export default Properties;
