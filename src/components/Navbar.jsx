import { FaSearch, FaUser } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";

const Navbar = () => {
  return (
    <div className="navbar w-full  bg-white/25 rounded-full flex justify-between items-center px-4 py-3 my-2  sticky top-0 shrink-0 z-10">
      <div className="logo w-max  bg-redfdd-500">
        <h1 className="text-2xl sm:text-3xl font-semibold text-red-600 tracking-wider">
          Netflix
        </h1>
      </div>
      <div className="navbar_menus w-[50%] bg-ambdfer-500 hidden   text-white font-semibold  text-sm sm:flex justify-between  tracking-wide ">
        <h2 className="py-3 px-6 rounded-full hover:bg-red-600/50">HOME</h2>
        <h2 className="py-3 px-6 rounded-full hover:bg-red-600/50">SHOWS</h2>
        <h2 className="py-3 px-6 rounded-full hover:bg-red-600/50">MOVIES</h2>
        <h2 className="py-3 px-6 rounded-full hover:bg-red-600/50">MyList</h2>
      </div>
      <div className="navbar_icons flex w-max bg-greeeren-700 gap-1 sm:gap-4">
        <div className="p-2 rounded-full hover:bg-red-600/50">
          <FaSearch size={18} color="white" />
        </div>
        <div className="p-2 rounded-full hover:bg-red-600/50">
          <IoIosNotifications size={18} color="white" />
        </div>
        <div className="p-2  bg-[#454444] rounded-full hover:bg-red-600/50">
          <FaUser size={18} color="gray" />
        </div>
      </div>
    </div>
    
    
  );
};
export default Navbar;
