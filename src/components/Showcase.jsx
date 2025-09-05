import img1 from "./images/Карточка 1.png"
import img2 from "./images/Карточка 2.png"
import img3 from "./images/Карточка 3.png"
import img4 from "./images/Карточка 4.png"

function Showcase() {
    let list = [img1, img2, img3, img4]
    return (
      <div className="bg-blue-200 h-[70vh]  bg-cover pt-[60px]">
        <div className="w-[80%] ml-[13%] bg-blue-200">
            <h1 className="lg:text-5xl md:text-4xl sm:text-3xl min-[200px]:text-2xl font-semibold">Профессиональная <span className="text-cyan-700">химчистка мебели и клининговые услуги</span>  по доступным ценам</h1>
        </div>
        <div className="grid gap-4  lg:grid-cols-4 md:grid-cols-2 sm;grid-cols-1 max-w-7xl pl-[11%] pb-[60px] my-[40px]  bg-blue-200">
            {list.map((elem, index) => {
                return(
                    <div className="m-[auto]"><img  className=" m-[10px]" key={index} src={elem} alt="img" /></div>
                )
            })}
        </div>
      </div>
    );
  }
  
  export default Showcase;
  