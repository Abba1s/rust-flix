// export type Movie = {
//     id: number;
//     title: string;
//     poster_path?: string | null;
// };

// export type TvShow = {
//     id: number;
//     title: string;
//     poster_path?: string | null;
// };

// export type MovieListProps = {
//     movies: Movie[];
// };

// export interface TMDBResponse {
//     page: number
//     results: Movie[]
//     total_pages: number
//     total_results: number
// }



// src/types/index.ts

export interface Movie {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  media_type?: 'movie' | 'tv';
  genre_ids?: number[];
  [key: string]: any;
}

export interface Genre {
  id: number;
  name: string;
}

export interface GenreContextType {
  selectedGenre: Genre | null;
  setSelectedGenre: (genre: Genre | null) => void;
  genreMovies: Movie[];
  isLoading: boolean;
}

export interface ApiResponse<T> {
  results: T[];
  page: number;
  total_pages: number;
  total_results: number;
}