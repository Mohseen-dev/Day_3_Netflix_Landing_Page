import { FaSearch, FaUser } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";

const Navbar = () => {
  return (
    <div className="navbar bg-green-300 flex justify-between items-center p-2 sticky top-0">
      <div className="logo ">
        <h1 className="text-3xl font-semibold text-red-600 tracking-wider">
          Netflix
        </h1>
      </div>
      <div className="navbar_menus text-white font-semibold text-xs flex gap-10  tracking-wide">
        <h2>HOME</h2>
        <h2>SHOWS</h2>
        <h2>MOVIES</h2>
        <h2>MyList</h2>
      </div>
      <div className="navbar_icons flex gap-10">
        <div className="p-2 rounded-full">
          <FaSearch size={18} color="white" />
        </div>
        <div className="p-2 rounded-full">
          <IoIosNotifications size={18} color="white" />
        </div>
        <div className="p-2  bg-[#454444] rounded-full">
          <FaUser size={18} color="gray" />
        </div>
      </div>
    </div>
  );
};
export default Navbar;
