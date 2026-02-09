import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const Scroll = () => {
    const {hash}=useLocation();
    useEffect(()=>{
        if(hash){
            const element=document.querySelector(hash);
            if(element){
                element.scrollIntoView({behavior:"smooth"})
            }
        }
    },[hash])
  return null;
}

export default Scroll