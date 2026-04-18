// src/routes/index.tsx - FIXED VERSION
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import Hero from '@/components/Hero';
import TrendingNow from '@/components/TrendingNow';
import TvShows from '@/components/TvShows';
import Genre from '@/components/Genre';
import GenreMovieGrid from '@/components/GenreMovieGrid';
import MovieList from '@/components/MovieList';
import { getTrendingMovies, getTrendingTvShows, getPopularMovies } from '@/api/movies';
import { getMoviesByGenre } from '@/api/genres';
import { Movie, Genre as GenreType } from '@/types';

// Loader function to fetch initial data
export const Route = createFileRoute('/')({
  loader: async () => {
    try {
      const [movies, tvShows, popularMovies] = await Promise.all([
        getTrendingMovies(),
        getTrendingTvShows(),
        getPopularMovies()
      ]);

      return { 
        movies, 
        tvShows, 
        popularMovies, 
        error: null 
      };
    } catch (error) {
      return {
        movies: [],
        tvShows: [],
        popularMovies: [],
        error: (error as Error).message
      };
    }
  },
  component: HomePage
});

function HomePage() {
  const loaderData = Route.useLoaderData();
  const [selectedGenre, setSelectedGenre] = useState<GenreType | null>(null);
  const [genreMovies, setGenreMovies] = useState<Movie[]>([]);
  const [isLoadingGenre, setIsLoadingGenre] = useState(false);
  const [genreError, setGenreError] = useState<string | null>(null);

  const handleSelectGenre = async (genre: GenreType | null) => {
    try {
      setIsLoadingGenre(true);
      setGenreError(null);

      // If deselecting
      if (!genre || selectedGenre?.id === genre.id) {
        setSelectedGenre(null);
        setGenreMovies([]);
        return;
      }

      // Select the genre and fetch movies
      setSelectedGenre(genre);
      // Call the server function with just the genreId
      const movies = await getMoviesByGenre(genre.id);
      setGenreMovies(movies);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch genre movies';
      setGenreError(errorMessage);
      console.error('Error selecting genre:', error);
    } finally {
      setIsLoadingGenre(false);
    }
  };

  if (loaderData.error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Error Loading Movies</h1>
          <p className="text-red-500">{loaderData.error}</p>
        </div>
      </div>
    );
  }

  return (
    <main>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <Hero />

        <div className="container px-6 py-8">
          {/* Genre Selector */}
          <div className='relative z-20'>

          <Genre 
            onSelectGenre={handleSelectGenre} 
            selectedGenre={selectedGenre} 
            />
            </div>

          {/* Content based on genre selection */}
          {!selectedGenre ? (
            <div className='z-10'>
              {/* Trending Now Section */}
              <TrendingNow movies={loaderData.movies} />

              {/* TV Shows Section */}
              <TvShows tvShows={loaderData.tvShows} />

              {/* Popular Movies Section */}
              <div className="my-12">
                <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                  Popular Movies
                </h2>
                <MovieList movies={loaderData.popularMovies} />
              </div>
            </div>
          ) : (
            /* Genre Movies Grid */
            <GenreMovieGrid
              movies={genreMovies}
              genreName={selectedGenre.name}
              isLoading={isLoadingGenre}
              error={genreError}
            />
          )}
        </div>
      </div>
    </main>
  );
}