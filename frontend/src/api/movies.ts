// src/api/movies.ts - FIXED VERSION
import { createServerFn } from '@tanstack/react-start';
import { Movie } from '@/types';

// Fetch trending movies
export const getTrendingMovies = createServerFn().handler(async (): Promise<Movie[]> => {
  const res = await fetch(
    `${process.env.BASE_URL}/trending/all/week?language=en-US`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_AUTH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch trending movies: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return data.results || [];
});

// Fetch TV shows
export const getTrendingTvShows = createServerFn().handler(async (): Promise<Movie[]> => {
  const res = await fetch(
    `${process.env.BASE_URL}/trending/tv/week?language=en-US`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_AUTH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch TV shows: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return data.results || [];
});

// Fetch popular movies
export const getPopularMovies = createServerFn().handler(async (): Promise<Movie[]> => {
  const res = await fetch(
    `${process.env.BASE_URL}/movie/popular?language=en-US`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_AUTH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch popular movies: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return data.results || [];
});

// Fetch upcoming movies
export const getUpcomingMovies = createServerFn().handler(async (): Promise<Movie[]> => {
  const res = await fetch(
    `${process.env.BASE_URL}/movie/upcoming?language=en-US`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_AUTH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch upcoming movies: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return data.results || [];
});