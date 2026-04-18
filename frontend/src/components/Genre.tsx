// src/components/Genre.tsx
import { useState } from 'react';
import { Genre as GenreType } from '@/types';
import { useGenre } from '@/hooks/useGenre';
import { ChevronDown, X } from 'lucide-react';

interface GenreProps {
  onSelectGenre: (genre: GenreType | null) => void;
  selectedGenre: GenreType | null;
}

export default function Genre({ onSelectGenre, selectedGenre }: GenreProps) {
  const { genres, isLoading, error } = useGenre();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleGenreSelect = (genre: GenreType) => {
    onSelectGenre(genre);
    setIsDropdownOpen(false);
  };

  const handleClear = () => {
    onSelectGenre(null);
  };

  return (
    <div className="my-8">
      <div className="relative">
        {/* Dropdown Button */}
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className={`
            w-full md:w-64 px-4 py-3 rounded-lg border-2 transition-all duration-200
            flex items-center justify-between gap-2
            ${selectedGenre 
              ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 text-purple-900 dark:text-purple-200' 
              : 'border-gray-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:border-purple-400'
            }
            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900
          `}
        >
          <span className="font-medium truncate">
            {selectedGenre ? selectedGenre.name : 'Select Genre'}
          </span>
          <div className="flex items-center gap-2">
            {selectedGenre && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleClear();
                }}
                className="hover:bg-purple-200 dark:hover:bg-purple-800 p-1 rounded transition-colors"
              >
                <X size={16} />
              </button>
            )}
            <ChevronDown
              size={18}
              className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
            />
          </div>
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
            {isLoading && (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                Loading genres...
              </div>
            )}

            {error && (
              <div className="p-4 text-center text-red-500">
                Error: {error}
              </div>
            )}

            {!isLoading && !error && genres.length === 0 && (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                No genres available
              </div>
            )}

            {!isLoading && !error && genres.map((genre) => (
              <button
                key={genre.id}
                onClick={() => handleGenreSelect(genre)}
                className={`
                  w-full text-left px-4 py-3 transition-colors duration-150 border-b last:border-b-0
                  ${selectedGenre?.id === genre.id
                    ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-900 dark:text-purple-200 font-semibold'
                    : 'text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }
                `}
              >
                {genre.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Active Genre Display */}
      {selectedGenre && (
        <div className="mt-4 inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-medium shadow-lg">
          <span>{selectedGenre.name}</span>
          <button
            onClick={() => handleClear()}
            className="hover:bg-white/20 p-1 rounded-full transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}