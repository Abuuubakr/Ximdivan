import Showcase from './Showcase';
import Section from './Ssection';
import Section2 from './Section2';
import Section3 from './Section3';
import Footer from "./Footer/Footer"

function Home() {
  return (
    <div className="Home">
      <Showcase/>
      <Section/>
      <Section2/>
      <Section3/>
    </div>
  );
}

export default Home;
