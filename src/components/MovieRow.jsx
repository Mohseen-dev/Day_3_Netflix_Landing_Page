import MovieCard from "./MovieCard";

const MovieRow = () => {
  return (
    <div className=" my-5 bg-[#0a0a0a] p-2 flex flex-col gap-2 rounded-sm">
      <h1 className="text-white text-3xl font-semibold my-4">
        Trending Movies
      </h1>
      <div className="movieRow flex gap-2 overflow-x-auto ">
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
      </div>
    </div>
  );
};
export default MovieRow;
