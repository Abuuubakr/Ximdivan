import React from "react";
import img from "./images/kovrolin_exstractor-rotor-2 2.png";
import img2 from "./images/Group 30.png";

function Section6() {
  return (
    <div>
      <h1 className="font-bold w-[80%] m-auto text-center my-[40px] text-[25px]">
        Ждем вас на своих семинарах. Мы делимся не только полезной информацией,
        но и хорошим настроением :)
      </h1>
      <div className="mb-[80px]">
        <img className="w-[60%] m-auto" src={img} alt="img" />
      </div>
      <div className="w-[80%] m-auto flex border-2 border-cyan-700 rounded-[14px] p-[35px] flex-wrap">
        <div className="lg:w-[35%] md:w-[90%] m-auto">
          <img className="m-auto" src={img2} alt="img" />
        </div>
        <div className="lg:w-[45%] md:w-[90%]">
          <p className="mt-[20px]">
            По вопросам оплаты и участия, обращайтесь к представителю Центра
            Тараса Дударя в Центральной России, <b>Максиму Сиденко</b> (компания
            «ХимДиван»)
          </p>
          <h1 className="text-[30px] mt-[20px] w-[280px] m-auto font-bold">+7 (926) 272 73 13</h1>
        </div>
      </div>
    </div>
  );
}

export default Section6;
