import div1 from "./images/div1.png"
import div2 from "./images/div2.png"
import div3 from "./images/div3.png"
import div4 from "./images/div4.png"


function Section3() {
  let list = [
    {
      img : div1,
      b : "Химчистка мягкой мебели",
      arr : ["Химчистка мягкой мебели", "Химчистка кожаной мебели", "Химчистка диванов", "Химчистка матрасов", "Химчистка штор" ]
    },
    {
      img : div2,
      b : "Химчистка матрасов",
      arr : ["Химчистка ковров", "Химчистка ковролина в офисе"]
    },
    {
      img : div3,
      b : "Химчистка штор",
      arr : ["Генеральная уборка", "Уборка после ремонта", "Чистка линолеума", "Удаление запаха мочи"]
    },
    {
      img : div4,
      b : "Химчистка ковров",
      arr : ["Химчистка салонов авто", "Дезинфекция генератором ОЗОНА", "Удаление неприятных запахов из помещений", "Удаление неприятных запахов из салона авто"]
    }
  ]
    return (
      <div className="mb-[100px]">
        <h1 className="text-4xl text-center mb-[60px]">Все <span className="text-cyan-700 font-semibold">услуги</span></h1>
        <div className="grid gap-4 max-w-4xl m-[auto] lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1">
          {list.map((elem, index) => {
            return(
              <div className="bg-blue-200 p-[10px] rounded-[10px]">
                <b className="text-center ">{elem.b}</b>
                <div className="flex justify-around">
                  <ul className="mt-[20px]">
                    {elem.arr.map((element, index) => {
                      return(
                        <li key={index}><a href="">{element}</a></li>
                      )
                    })}
                  </ul>
                  <div className="">
                    <img src={elem.img} alt="img" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    );
  }
  
  export default Section3;