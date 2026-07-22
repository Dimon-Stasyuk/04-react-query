import { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar/SearchBar";
import { SearchMovies } from "./services/movieService";

import type { Movie } from "./types/movie";
import toast, { Toaster } from "react-hot-toast";
import MovieGrid from "./components/MovieGrid/MovieGrid";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import MovieModal from "./components/MovieModal/MovieModal";

function App() {
  const [movies, setMovies] = useState<Movie[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [modalMovie, setModalMovie] = useState<Movie | null>(null);
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  const modalClose = () => {
    setModalMovie(null);
    setModalIsOpen(false);
  };

  const handleSubmit = (query: string) => {
    setMovies(null);
    setIsLoading(true);
    setError(false);
    async function getMovies() {
      try {
        const data = await SearchMovies(query);
        if (data.results.length === 0) {
          toast.error("No movies found for your request.");
          setMovies(null);
          setIsLoading(false);
          return;
        }
        setMovies(data.results);
      } catch (error) {
        setError(true);
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }
    getMovies();
  };

  const onSelectMovie = (data: Movie) => {
    setModalMovie(data);
    setModalIsOpen(true);
  };

  return (
    <div>
      <Toaster position='top-center' reverseOrder={false} />
      <SearchBar onSubmit={handleSubmit} />
      {error && <ErrorMessage />}
      {isLoading && <Loader />}
      {!isLoading && !error && movies && movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={onSelectMovie} />
      )}
      {modalIsOpen && modalMovie !== null && (
        <MovieModal onClose={modalClose} movie={modalMovie} />
      )}
    </div>
  );
}

export default App;
