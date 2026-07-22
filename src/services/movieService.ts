import axios, { type AxiosRequestConfig } from "axios";
import type { Movie } from "../types/movie";

const myKey = import.meta.env.VITE_TMDB_TOKEN;

interface TMDBResponse {
  page: number;
  results: Movie[]; // Масив наших фільмів
  total_pages: number;
  total_results: number;
}

const options: AxiosRequestConfig = {
  headers: {
    Authorization: `Bearer ${myKey}`,
  },
};

export const SearchMovies = async (
  query: string,
  page: number,
): Promise<TMDBResponse> => {
  const { data } = await axios.get<TMDBResponse>(
    `https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=en-US&page=${page}`,
    options,
  );

  return data;
};
