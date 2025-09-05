import img1 from "./images/img1.png"
import img2 from "./images/img2.png"
import img3 from "./images/img3.jpg"
import img4 from "./images/img4.png"
import img5 from "./images/img5.png"
import img6 from "./images/img6.png"

function Section2() {
  let list = [
    {
      img : img1,
      b : "Химчистка мягкой мебели",
      price : "2 100 руб.",
      button : "Подробнее"
    },
    {
      img : img2,
      b : "Химчистка матрасов",
      price : "500 руб.",
      button : "Подробнее"
    },
    {
      img : img3,
      b : "Химчистка штор",
      price : "50 руб.",
      button : "Подробнее"
    },
    {
      img : img4,
      b : "Химчистка ковров",
      price : "750 руб.",
      button : "Подробнее"
    },
    {
      img : img5,
      b : "Химчистка ковролина",
      price : "5 000 руб.",
      button : "Подробнее"
    },
    {
      img : img6,
      b : "Генеральная уборка",
      price : "5 000 руб.",
      button : "Подробнее"
    }
  ]
    return (
      <div className="Section2 mt-[100px] mb-[100px]">
        <h1 className="text-4xl text-center">Популярные <span className="text-cyan-700 font-semibold">услуги</span></h1>
        <div className="grid gap-5 max-w-5xl lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 max-w-4xl m-[auto] mt-[70px]">
            {list.map((elem, index) => {
                return(
                  <div key={index} className="text-center">
                    <img className="m-[auto]" src={elem.img} alt="img" />
                    <b className="mt-[20px]">{elem.b}</b><br />
                    <span className="font-semibold text-2xl my-[20px] text-[#F47220]">{elem.price}</span><br />
                    <button className="flex items-center mt-[15px] m-[auto]  h-[32px] border-solid border-[1px] border-[#F47220] rounded-[10px] p-[10px]">{elem.button}</button>
                  </div>
                )
            })}
        </div>
      </div>
    );
  }
  
  export default Section2;