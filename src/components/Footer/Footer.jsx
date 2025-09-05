import './Footer.css';
import { Grid } from '@mui/material';
import logo from "../images/Логотип.png"



function Footer() {
    let list  = ["Услуги", "Химчистка мебели", "Химчистка ковровых покрытий", "Клининговые услуги", "Специальные работы"]
    let list2 = ["Цены", "Наше оборудование", "Видео", "Новости"]
    let list3 = ["Отзывы", "Обучение", "Франшиза", "Контакты"]
  return (
    <div className="Footer">
        <Grid container spacing={2} sx={{pl : "50px", background : "rgba(72, 184, 223, 0.2)"}}>
            <Grid item lg={3} md={6} xs={12}>
                <img src={logo} alt="logo" /><br />
                <span>+7 (495) 649-62-46</span><br />
                <b>doc@himdivan.ru info@himdivan.ru</b>
                <p>для документов</p>
            </Grid>
            <Grid item lg={3} md={6} xs={12}>
                <ul>
                {list.map((elem, index) => {
                    return(
                        <li key={index}><a href="">{elem}</a></li>
                    )
                })}
                </ul>
            </Grid>
            <Grid item lg={3} md={6} xs={12}>
                <ul>
                {list2.map((elem, index) => {
                    return(
                        <li key={index}><a href=""><b>{elem}</b></a></li>
                    )
                })}
                </ul>
            </Grid>
            <Grid item lg={3} md={6} xs={12}>
                <ul>
                {list3.map((elem, index) => {
                    return(
                        <li key={index}><a href=""><b>{elem}</b></a></li>
                    )
                })}
                </ul>
            </Grid>
        </Grid>
    </div>
  );
}

export default Footer;
