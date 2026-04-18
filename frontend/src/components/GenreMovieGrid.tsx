// src/components/GenreMovieGrid.tsx
import { Movie } from '@/types';
import MovieCard from './MovieCard';
import { AlertCircle, Film } from 'lucide-react';

interface GenreMovieGridProps {
  movies: Movie[];
  genreName: string;
  isLoading?: boolean;
  error?: string | null;
}

export default function GenreMovieGrid({
  movies,
  genreName,
  isLoading = false,
  error = null
}: GenreMovieGridProps) {
  if (isLoading) {
    return (
      <div className="my-8">
        <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
          Movies in {genreName}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-300 dark:bg-gray-700 aspect-video rounded-lg mb-3" />
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-8 p-6 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-lg">
        <div className="flex items-center gap-3">
          <AlertCircle className="text-red-600 dark:text-red-400" size={24} />
          <div>
            <h3 className="font-semibold text-red-900 dark:text-red-200">Error Loading Movies</h3>
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="my-8 py-16 text-center">
        <Film size={48} className="mx-auto mb-4 text-gray-400 dark:text-gray-600" />
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
          No movies found in {genreName}
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Try selecting a different genre or check back later.
        </p>
      </div>
    );
  }

  return (
    <div className="my-8">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
          Movies in {genreName}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          Showing {movies.length} movies
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div key={movie.id} className="transform transition-transform duration-300 hover:scale-105">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}