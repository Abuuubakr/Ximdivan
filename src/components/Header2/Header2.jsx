
import { Link } from 'react-router-dom'


function Header2() {
    let list = [ 
      {
        text : "Наше оборудование",
        link : "/"
      },
      {
        text : "Услуги",
        link : "/contact"
      },
      {
        text : "Обучение",
        link : "/about"
      }
    ]
  return (
    <div className="Header2">
      <ul className='flex justify-around items-center h-[60px]'>
        {list.map((elem, index) => {
            return(
                <li key={index}><Link to={elem.link}>{elem.text}</Link></li>
            )
        })}
      </ul>
    </div>
  );
}

export default Header2;
