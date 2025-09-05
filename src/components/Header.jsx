import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faVk, faWhatsapp, faYoutube, faTelegram } from "@fortawesome/free-brands-svg-icons"; /// BRANDS
import logo from "./images/Логотип.png"
import btn from "./images/Group (1).png"

function Header() {
  return (
    <div className="flex justify-around items-center h-[70px] border-b border-solid">
      <div>
        <img src={logo} alt="logo" />
      </div>
      <div>
        <span>Москва</span> 
      </div>
      <div>
        <FontAwesomeIcon className='text-[30px] m-[10px] max-[960px]:hidden' icon={faVk}/>
        <FontAwesomeIcon className='text-[30px] m-[10px] max-[960px]:hidden' icon={faWhatsapp}/>
        <FontAwesomeIcon className='text-[30px] m-[10px] max-[960px]:hidden' icon={faYoutube}/>
        <FontAwesomeIcon className='text-[30px] m-[10px] max-[960px]:hidden' icon={faTelegram}/>
      </div>
      <div className='flex-col'>
        <span className='font-semibold text-cyan-700 text-xl max-[500px]:text-[0.9em] size-[18px]'>+7 (495) 649-62-46</span><br />
            <span className='max-[500px]:hidden'>Мы на связи с 9:00 до 19:00</span>
      </div>
      <div>
        <button className='w-[140px] h-[34px] bg-amber-600 rounded-lg shadow-3px 3px 5px rgba(244, 114, 32, 0.4) hover:cursor-pointer max-[400px]:hidden'>Заказать звонок</button>
        <img className=' min-[400px]:hidden' src={btn} alt="btn" />
      </div>
    </div>
  );
}

export default Header;
