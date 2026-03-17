import MovieCard from './MovieCard';

const Movies = ({ title, movies, onClick, onDelete }) => {
    return (
        <div className="mb-6 px-6">
            <h2 className="text-white text-xl mb-3">{title}</h2>

            <div className="grid grid-cols-5 gap-4 items-center flex-wrap">
                {movies.map(movie => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onClick={onClick}
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </div>
    );
};

export default Movies;