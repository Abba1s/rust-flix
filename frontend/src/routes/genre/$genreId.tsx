// src/routes/genre.$genreId.tsx - FIXED VERSION
import { createFileRoute } from '@tanstack/react-router';
import { useNavigate } from '@tanstack/react-router';
import GenreMovieGrid from '@/components/GenreMovieGrid';
import { getMoviesByGenre, getGenres } from '@/api/genres';
import { Genre as GenreType } from '@/types';
import { ArrowLeft } from 'lucide-react';

interface GenrePageParams {
  genreId: string;
}

export const Route = createFileRoute('/genre/$genreId')({
  loader: async ({ params }) => {
    try {
      const genreId = parseInt(params.genreId, 10);
      
      // Fetch genres to find the matching genre name
      const genres = await getGenres();
      const genre = genres.find(g => g.id === genreId);

      if (!genre) {
        throw new Error(`Genre with ID ${genreId} not found`);
      }

      // Fetch movies for this genre - pass genreId directly
      const movies = await getMoviesByGenre(genreId);

      return { genre, movies, error: null };
    } catch (error) {
      return {
        genre: null,
        movies: [],
        error: (error as Error).message
      };
    }
  },
  component: GenreDetailPage
});

function GenreDetailPage() {
  const { genre, movies, error } = Route.useLoaderData();
  const navigate = useNavigate();

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Error</h1>
          <p className="text-red-500 mb-6">{error}</p>
          <button
            onClick={() => navigate({ to: '/' })}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!genre) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Genre Not Found</h1>
          <button
            onClick={() => navigate({ to: '/' })}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <main>
      <div className="min-h-screen bg-background text-foreground">
        {/* Header with back button */}
        <div className="sticky top-0 z-40 bg-gradient-to-b from-background via-background to-transparent backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
          <div className="container px-6 py-4">
            <button
              onClick={() => navigate({ to: '/' })}
              className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back to Home</span>
            </button>
          </div>
        </div>

        <div className="container px-6 py-8">
          <GenreMovieGrid
            movies={movies}
            genreName={genre.name}
            isLoading={false}
            error={error}
          />
        </div>
      </div>
    </main>
  );
}