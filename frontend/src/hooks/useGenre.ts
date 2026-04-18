// src/hooks/useGenre.ts
import { useState, useCallback, useEffect } from 'react';
import { Genre, Movie } from '@/types';
import { getMoviesByGenre, getGenres } from '@/api/genres';

interface UseGenreReturn {
  genres: Genre[];
  selectedGenre: Genre | null;
  genreMovies: Movie[];
  isLoading: boolean;
  error: string | null;
  selectGenre: (genre: Genre | null) => Promise<void>;
  fetchGenres: () => Promise<void>;
}

export const useGenre = (): UseGenreReturn => {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [genreMovies, setGenreMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all available genres
  const fetchGenres = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const fetchedGenres = await getGenres();
      setGenres(fetchedGenres);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch genres';
      setError(errorMessage);
      console.error('Error fetching genres:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Select a genre and fetch its movies
  const selectGenre = useCallback(async (genre: Genre | null) => {
    try {
      setIsLoading(true);
      setError(null);

      // If deselecting
      if (!genre || selectedGenre?.id === genre.id) {
        setSelectedGenre(null);
        setGenreMovies([]);
        return;
      }

      // Select the genre
      setSelectedGenre(genre);

      // Fetch movies for this genre
      const movies = await getMoviesByGenre({ genreId: genre.id });
      setGenreMovies(movies);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch genre movies';
      setError(errorMessage);
      console.error('Error selecting genre:', err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedGenre]);

  // Fetch genres on mount
  useEffect(() => {
    fetchGenres();
  }, [fetchGenres]);

  return {
    genres,
    selectedGenre,
    genreMovies,
    isLoading,
    error,
    selectGenre,
    fetchGenres
  };
};