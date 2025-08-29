import React from "react";
import loader from "/loading_animation.gif";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
const Loading = ()=>{
  return(
    <div className="w-screen h-screen flex justify-center items-center bg-black bg-opacity-50 z-50">
      <DotLottieReact
      src="https://lottie.host/91580c77-9ce1-473b-acce-3528f3adf34d/Q5fR1IE0X1.lottie"
      loop
      autoplay
    />
 

      
    </div>
  
  );
  
};
export default Loading;