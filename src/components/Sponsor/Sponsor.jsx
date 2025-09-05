import "./Sponsor.css";
import { Grid, Container } from "@mui/material";
import logo1 from "../images/ChemspecLogo_NewLook_4cp 1.png"
import logo2 from "../images/Group 28 1.png"
import logo3 from "../images/iP_sGfpKYps 1.png"
import logo4 from "../images/prochem 1.png"
import logo5 from "../images/KIEHL_LOGO 1.png"

function Sponsor() {
  return (
    <div className="Sponsor">
      <h1>
        А так же мы используем различные пятновыводители и химию для уборки
        таких фирм как: CHEMSPEK, BUTCHERS, ХИМИТЕК, PROCHEM, KIEHL.
      </h1>
      <Container sx={{m : "auto"}}>
        <Grid container spacing={4}>
            <Grid item lg={4} md={6} xs={12}>
                <img src={logo1} alt="logo" />
            </Grid>
            <Grid item lg={4} md={6} xs={12}>
                <img src={logo2} alt="logo" />
            </Grid>
            <Grid item lg={4} md={6} xs={12}>
                <img src={logo3} alt="logo" />
            </Grid>
            <Grid item lg={4} md={6} xs={12}>
                <img src={logo4} alt="logo" />
            </Grid>
            <Grid item lg={4} md={6} xs={12}>
                <img src={logo5} alt="logo" />
            </Grid>
        </Grid>
      </Container>
    </div>
  );
}

export default Sponsor;
