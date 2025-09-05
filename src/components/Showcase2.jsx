import React from "react";
import img from "./images/towfiqu-barbhuiya--9gPKrsbGmc-unsplash 1.png"

function Showcase2() {
  return (
    <div className="bg-blue-200 flex flex-wrap justify-around">
      <div className="lg:w-[45%] md:w-[60%]  p-[20px] m-auto ">
        <h1 className="lg:text-5xl md:text-4xl sm:text-3xl min-[200px]:text-2xl  mb-[20px] font-semibold mt-[20px]">
          <span className="text-cyan-700">Обучение</span> для клининговых
          компаний
        </h1>
        <p>
          Компания «Химдиван» является официальным представителем Международного
          Консалтингового Центра Тараса Дударя в Центральной России.
        </p>
      </div>
      <div className="lg:w-[45%] md:w-[60%] p-[20px] m-auto">
        <img src={img} alt="img" />
      </div>
    </div>
  );
}

export default Showcase2;
