import React from "react";

function Section5() {
  let list = [
    {
        p : "Основы чистки наполненных покрытий",
        num : "/01"
    },
    {
        p : "Технологии удаления пятен с мягкой мебели и домашнего текстиля",
        num : "/02"
    },
    {
        p : "Правила подбора оборудования и чистящих средств",
        num : "/03"
    },
    {
        p : "Разнообразие технологий чистки",
        num : "/04"
    },
    {
        p :"Современные технологии по удалению сложных пятен",
        num : "/05"
    },
    {
        p : "Способы идентификации пятнообразующих веществ",
        num : "/06"
    },
    {
        p : "Техническое оснащение для удаления пятен",
        num : "/07"
    },
    {
        p : "Секреты организации успешной клининговой компании",
        num : "/08"
    },
    {
        p : "Основы чистки наполненных покрытий",
        num : "/09"
    },
  ];
  return (
    <div className="mt-[100px]">
      <div className="text-center">
        <h1 className="text-[30px] font-bold">
          <span className="text-cyan-700">«Химдиван»</span> приглашает на
          семинары
        </h1>
      </div>
      <div className="flex justify-around items-center flex-wrap ml-[2%] mt-[50px]">
        <div className="lg:w-[40%] mb-[20px]">
          <p className="text-[18px]">
            Представитель Тараса Дударя компания «Химдиван» во главе с
            директором компании <b>Максимом Сиденко</b> является постоянным
            участником в образовательных мероприятиях в качестве эксперта и
            организатором конференций и семинаров по технологиям в клининговом
            бизнесе в Центральной России.
          </p>
        </div>
        <div className="lg:w-[40%] ">
          <p className="text-[18px]">
            Мы смело можем завить, что знаем о чистоте все! И мы готовы
            поделиться своим опытом и знаниями с Вами! Приглашаем новичков
            клининговой отрасли и сотрудников клининговых компаний, желающих
            поднять свой профессиональный уровень на наши семинары.
          </p>
        </div>
      </div>
      <p className="font-bold text-center my-[40px] text-[18px] w-[70%] m-auto">
        На наших образовательных мероприятиях Вы узнаете о новинках в
        клининговой индустрии, правилах и секретах успешной работы в этом
        бизнесе:
      </p>
      <div className="grid gap-4 lg:grid-cols-3 md:grid-cols-2 m-auto w-[80%] mt-[50px]">
            {list.map((elem, index) => {
                return(
                    <div className="w-[100%] h-[150px] p-[10px] border-2 border-cyan-700 rounded-[14px] flex flex-col">
                        <p>{elem.p}</p>
                        <span className="text-cyan-700 font-bold text-[30px] text-end relative flex self-end items-end">{elem.num}</span> 
                    </div>
                )
            })}
      </div>
    </div>
  );
}

export default Section5;
