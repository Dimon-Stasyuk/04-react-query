import { useEffect, useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar/SearchBar";
import { SearchMovies } from "./services/movieService";

import type { Movie } from "./types/movie";
import toast, { Toaster } from "react-hot-toast";
import MovieGrid from "./components/MovieGrid/MovieGrid";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import MovieModal from "./components/MovieModal/MovieModal";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Pagination from "./components/Pagination/Pagination";

function App() {
  const [query, setQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [modalMovie, setModalMovie] = useState<Movie | null>(null);

  const modalClose = () => {
    setModalMovie(null);
  };

  const { data, error, isLoading } = useQuery({
    queryKey: ["searchMovies", query, page],
    queryFn: () => SearchMovies(query, page),
    enabled: query !== "",
    placeholderData: keepPreviousData,
  });

  const movies = data?.results ?? [];

  const handleSubmit = (data: string) => {
    setQuery(data);
    setPage(1);
  };

  useEffect(() => {
    if (!isLoading && query !== "" && data && data.results.length === 0) {
      toast.error("No movies found for your request.");
    }
  }, [data, isLoading, query]);

  console.log(movies);

  const onSelectMovie = (data: Movie) => {
    setModalMovie(data);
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

      {data?.total_pages && data?.total_pages > 1 && (
        <Pagination
          page={page}
          setPage={setPage}
          totalPages={data?.total_pages ?? 1}
        />
      )}
      {modalMovie !== null && (
        <MovieModal onClose={modalClose} movie={modalMovie} />
      )}
    </div>
  );
}

export default App;
