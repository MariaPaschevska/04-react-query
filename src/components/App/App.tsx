import { useEffect, useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import { fetchMovies } from "../../services/movieService";
import type Movie from "../../types/movie";
import toast, { Toaster } from "react-hot-toast";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import css from "./App.module.css";
import { useQuery } from "@tanstack/react-query";

const noMoviesFound = () => toast("No movies found for your request.");

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["movies", searchTerm],
    queryFn: () => fetchMovies(searchTerm),
    enabled: searchTerm !== "",
  });

  const handleSearch = (topic: string) => {
    setSearchTerm(topic);
  };

  const handleSelect = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  useEffect(() => {
    if (isSuccess && data.length === 0) {
      noMoviesFound();
    }
  }, [isSuccess, data]);

  const closeMovieModal = () => setSelectedMovie(null);

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearch} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {isSuccess && data.length > 0 && (
        <MovieGrid movies={data} onSelect={handleSelect} />
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeMovieModal} />
      )}
      <Toaster />
    </div>
  );
}
