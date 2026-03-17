import { useState } from 'react';
import supabase from '../utils/supabase-client.js';
import { useNavigate } from 'react-router';

const MovieForm = () => {
    const [title, setTitle] = useState('');
    const [genre, setGenre] = useState('');
    const [poster, setPoster] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        await supabase.from('movies').insert([
            {
                title,
                genre,
                poster_url: poster
            }
        ]);

        navigate('/');
    };

    return (
        <form onSubmit={handleSubmit} className="p-10 max-w-md mx-auto">
            <h2 className="text-white text-xl mb-4">Add Movie</h2>

            <input
                className="w-full p-2 mb-3 bg-gray-800 text-white"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                className="w-full p-2 mb-3 bg-gray-800 text-white"
                placeholder="Genre"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
            />

            <input
                className="w-full p-2 mb-3 bg-gray-800 text-white"
                placeholder="Poster URL"
                value={poster}
                onChange={(e) => setPoster(e.target.value)}
            />

            <button className="bg-red-600 px-4 py-2 text-white rounded">
                Create Movie
            </button>
        </form>
    );
};

export default MovieForm;