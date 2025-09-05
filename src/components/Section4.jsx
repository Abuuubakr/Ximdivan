import React from "react";
import img from "./images/cropped-1680х400-выставка-02 1.png";

function Section4() {
  return (
    <div className="mt-[100px]">
      <div className="w-[90%] m-auto">
        <img className="m-auto" src={img} alt="" />
      </div>
      <div className="flex justify-around items-center flex-wrap ml-[2%] mt-[50px]">
        <div className="lg:w-[40%] mb-[20px]">
          <p className="text-[18px]">
            <b>Тарас Дударь</b> – признанный эксперт в области чистоты и
            гигиены. На его счету организация и проведение сотен семинаров и
            конференций в области клининга по всей России. Семинары по
            организации работы клининговых компаний и технологиям чистки сложных
          </p>
        </div>
        <div className="lg:w-[40%] ">
          <p className="text-[18px]">
            Тарас Дударь – автор уникальной образовательной программы
            «Чистомания», которая является главным пособием для начинающих
            клининговых бригад и профессиональных компаний.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Section4;
