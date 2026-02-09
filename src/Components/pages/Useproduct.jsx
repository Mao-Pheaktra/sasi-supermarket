import React, { createContext, useContext, useState, useEffect } from 'react'

export const Productcontext=createContext()
export const ProductProvider = ({children}) => {
    const [product,setProduct] = useState([]);
    const [likes, setLikes] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState([]);
    
const [bar, setBar] = useState(false);
    useEffect(() => {
        fetch("https://mao-pheaktra.github.io/superapi/flutter.json")
          .then((res) => res.json())
          .then((item) => {
            
            const products = item.flatMap((cat) =>
              cat.proper.map((p) => ({
              p,
                category: cat.categ,
              }))
            );
    
            setProduct(products);
            setLikes(Array(products.length).fill(false));
          })
          .catch((err) => console.log(err));
      }, []);
      const addToList = (product) => {
    setSelectedProduct((prev) => {
      const exists = prev.find((item) => item.p.code === product.p.code);
      if (exists) return prev; 
      return [...prev, product];
    });
  };
         const [add,setAdd] = useState({});
          const increasAdd=(code)=>{ setAdd(prev=>({...prev,[code]:(prev[code] || 0)+1,})) }
           const decreasAdd=(code)=>{ setAdd(prev=>({...prev,[code]:Math.max((prev[code] || 0)-1,0)})) }
            const toggleLike = (index) => {
  setLikes(prev => {
    const updated = [...prev];
    updated[index] = !updated[index];
    return updated;
  });
};
const Update = (e) => {
  setSelectedProduct(pre => {
    const up = [...pre];
    up[e] = {
      ...up[e],
      active: !up[e].active
    }
    return up;
  });
};

  return (
    <Productcontext.Provider value={{ product, add,likes, toggleLike, increasAdd,decreasAdd,selectedProduct ,bar, setBar ,addToList}}>
      {children}
    </Productcontext.Provider>
  )
}
export const Useproduct =()=> useContext(Productcontext);

export default Useproduct;