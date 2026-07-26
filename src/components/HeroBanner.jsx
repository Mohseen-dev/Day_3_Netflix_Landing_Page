const HeroBanner = () => {
  return (
    <div className="w-full h-min mt-5 relative">
      {/* <div className="imgBanner w-full h-full bg-[url(https://getwallpapers.com/wallpaper/full/9/3/4/1267903-widescreen-movie-poster-wallpaper-1920x1080-smartphone.jpg)] bg-cover bg-no-repeat"></div> */}
      <div className="w-full h-full shrink-0 ">
        <img
          className="w-full h-full object-cover   "
          src="https://th.bing.com/th?id=OIF.Tzw%2bl7mPVkZG4S%2flW780cg&r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
          alt=""
        />
      </div>
      <div className="absolute bottom-0  left-1/2 transform -translate-x-1/2 sm:translate-x-[-90%] min-w-[50%] w-full sm:w-[55%]  h-min max-h-min gap-2 bg-greeen-800 z-2 px-4 sm:mb-3 ">
        <div className="text-center sm:text-start">
          <h1 className="text-4xl sm:text-6xl  font-semibold text-white sm:my-3 shrink-0 ">
            Obsession
          </h1>
        </div>
        <div className="flex justify-center sm:justify-start font-semibold gap-2 text-xs text-gray-400 my-1 sm:my-3">
          <h3 className=" px-2 border-r ">🌟 8.3</h3>
          <h3 className=" px-2 border-r ">Movie</h3>
          <h3 className=" px-2 border-r ">Horror</h3>
          <h3 className=" px-2 border-r "> 2026</h3>
        </div>
        <div>
          <p className="hidden sm:flex text-base my-3 pr-2 text-gray-300">
            Lorem ipsum dolor sit minima suscipit repellat inventore quidem
            molestiae expedita eius libero cupiditate, illum porro corporis.
          </p>
        </div>
        <div className="flex justify-center sm:justify-start gap-4 mt-2 sm:mt-6 pr-2">
          <button className="px-5 py-2 bg-white hover:bg-[#e0dfdf] rounded-full text-black font-semibold my-1">
            Watch
          </button>
          <button className="px-5 py-2 bg-white/15 hover:bg-white hover:text-black rounded-full text-white font-semibold my-1">
            More Info
          </button>
        </div>
      </div>
      <div className="overlay bg-black w-full h-full  absolute top-0 opacity-[.8]"></div>
    </div>
  );
};
export default HeroBanner;
