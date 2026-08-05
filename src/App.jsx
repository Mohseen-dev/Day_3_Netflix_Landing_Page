import BootomBar from "./components/BootomBar";
import HeroBanner from "./components/HeroBanner";
import MovieRow from "./components/MovieRow";
import Navbar from "./components/Navbar";

const App = () =>{
  return <div className="app  max-w-300 w-full bg-red-3000 mx-auto h-auto shrink-0 relative ">
   <Navbar/>
   <HeroBanner/>
   <MovieRow/>
   <MovieRow/>
   <MovieRow/>
   <BootomBar/>
   
  </div>
}
export default App;