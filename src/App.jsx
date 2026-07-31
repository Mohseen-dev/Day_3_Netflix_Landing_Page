import BootomBar from "./components/BootomBar";
import HeroBanner from "./components/HeroBanner";
import MovieRow from "./components/MovieRow";
import Navbar from "./components/Navbar";

const App = () =>{
  return <div className="app w-[90%] bg-red-300 mx-auto h-auto shrink-0 relative ">
   <Navbar/>
   <HeroBanner/>
   <MovieRow/>
   <BootomBar/>
   
  </div>
}
export default App;