import "./Section.css";
import { Box, Typography, Grid } from "@mui/material";

function Section() {
  return (
    <div className="Section">
      <Grid container display="flex">
      <Grid sx={{width :{lg:"50%",xs:"100%"}, py : "20px", px : "10px"}} item lg={6} >
        <Typography variant = "h2">Чем мы работаем в <span style={{color : "#007198"}}>Москве?</span></Typography>
      </Grid>
      <Grid sx={{width :{lg:"50%",xs:"100%"}, py : "20px", px : "10px"}} item >
        <Typography  variant = "h6">
          Для максимально качественного выполнения работ нам нужны не только
          Золотые руки, но и лучшая техника и лучшее оборудование! Итак, вот чем
          мы работаем:
        </Typography>
      </Grid>
      </Grid>
    </div>
  );
}

export default Section;
