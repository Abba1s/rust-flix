// src/api/genres.ts - FIXED VERSION
import { createServerFn } from '@tanstack/react-start';
import { Genre, Movie } from '@/types';

// Fetch all available genres
export const getGenres = createServerFn().handler(async (): Promise<Genre[]> => {
  const res = await fetch(
    `${process.env.BASE_URL}/genre/movie/list?language=en`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_AUTH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch genres: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return data.genres || [];
});

// Fetch movies by genre ID - Using handler with genreId parameter
export const getMoviesByGenre = createServerFn().handler(
  async (genreId: number): Promise<Movie[]> => {
    if (!genreId) return [];

    const res = await fetch(
      `${process.env.BASE_URL}/discover/movie?with_genres=${genreId}&language=en-US&sort_by=popularity.desc&page=1`,
      {
        headers: {
          Authorization: `Bearer ${process.env.TMDB_AUTH_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch movies by genre: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    return data.results || [];
  }
);

// Fetch movies by multiple genres
export const getMoviesByMultipleGenres = createServerFn().handler(
  async (genreIds: number[]): Promise<Movie[]> => {
    if (!genreIds || genreIds.length === 0) return [];

    const genreString = genreIds.join(',');

    const res = await fetch(
      `${process.env.BASE_URL}/discover/movie?with_genres=${genreString}&language=en-US&sort_by=popularity.desc&page=1`,
      {
        headers: {
          Authorization: `Bearer ${process.env.TMDB_AUTH_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch movies: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    return data.results || [];
  }
);