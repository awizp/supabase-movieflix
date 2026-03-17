const MovieCard = ({ movie, onClick, onDelete }) => {
    return (
        <div
            className="w-full border border-white/20 p-3 rounded-lg cursor-pointer transform transition duration-300 hover:scale-105 hover:z-20"
            onClick={() => onClick && onClick(movie.id)}
        >
            <div className="w-full overflow-hidden rounded-lg">
                <img
                    src={movie.poster_url}
                    alt={movie.title}
                    className="w-full h-full object-fill"
                />
            </div>
            <h3 className="text-white text-sm mt-2">
                {movie.title}
            </h3>

            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(movie.id);
                }}
                className="text-red-500 text-xs hover:text-red-400 cursor-pointer"
            >
                Delete
            </button>
        </div>
    );
};

export default MovieCard;