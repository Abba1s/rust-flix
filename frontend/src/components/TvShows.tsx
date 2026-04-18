
import MovieList from "./MovieList";
import type { TvShow } from '../types'

const TvShows = ({ tvShows }: { tvShows: TvShow[] }) => {

    console.log('TvShows component received tvShows:', tvShows);
    return (
        <div className="py-8">
            <h3 className="font-medium lg:text-2xl sm:text-xl px-4">Trending TV Shows</h3>

            <div className="my-4">
                <MovieList movies={tvShows} />
            </div>
        </div>
    );
};

export default TvShows;
