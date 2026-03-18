import { useEffect, useState } from 'react';
import supabase from '../utils/supabase-client.js';

import { Navbar, UserSelector, Movies } from '../components';

const Dashboard = () => {
    const [users, setUsers] = useState([]);
    const [movies, setMovies] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [playlist, setPlaylist] = useState([]);

    const fetchUsers = async () => {
        const { data, error } = await supabase.from('users').select('*');
        if (error) console.log(error);
        setUsers(data);
    };

    const fetchMovies = async () => {
        const { data, error } = await supabase.from('movies').select('*');
        if (error) console.log(error);
        setMovies(data);
    };

    useEffect(() => {
        const fetchUsers = async () => {
            const { data, error } = await supabase.from('users').select('*');
            if (error) console.log(error);
            setUsers(data);
        };

        const fetchMovies = async () => {
            const { data, error } = await supabase.from('movies').select('*');
            if (error) console.log(error);
            setMovies(data);
        };

        fetchUsers();
        fetchMovies();
    }, []);

    useEffect(() => {
        const fetchPlaylist = async (userId) => {
            const { data } = await supabase
                .from('user_likes')
                .select(`movies(*)`)
                .eq('user_id', userId);

            setPlaylist(data.map(item => item.movies));
        };

        if (selectedUser) fetchPlaylist(selectedUser.id);
    }, [selectedUser]);

    const fetchPlaylist = async (userId) => {
        const { data } = await supabase
            .from('user_likes')
            .select(`movies(*)`)
            .eq('user_id', userId);

        setPlaylist(data.map(item => item.movies));
    };

    const likeMovie = async (movieId) => {
        await supabase.from('user_likes').insert([
            { user_id: selectedUser.id, movie_id: movieId }
        ]);

        fetchPlaylist(selectedUser.id);
    };

    const deleteUser = async (id) => {
        await supabase.from('users').delete().eq('id', id);
        fetchUsers();
    };

    const deleteMovie = async (id) => {
        await supabase.from('movies').delete().eq('id', id);
        fetchMovies();
    };

    return (
        <div>
            <Navbar selectedUser={selectedUser} />

            {!selectedUser ? (
                <UserSelector users={users} setSelectedUser={setSelectedUser} deleteUser={deleteUser} />
            ) : (
                <>
                    {playlist.length > 0 && (
                        <Movies
                            title="❤️ Your Playlist"
                            movies={playlist}
                        />
                    )}

                    <Movies
                        title="🔥 All Movies"
                        movies={movies}
                        onClick={likeMovie}
                        onDelete={deleteMovie}
                    />
                </>
            )}
        </div>
    );
};

export default Dashboard;