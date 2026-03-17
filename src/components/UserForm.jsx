import { useState } from 'react';
import supabase from '../utils/supabase-client.js';
import { useNavigate } from 'react-router';

const UserForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        await supabase.from('users').insert([
            { name, email }
        ]);

        navigate('/');
    };

    return (
        <form onSubmit={handleSubmit} className="p-10 max-w-md mx-auto">
            <h2 className="text-white text-xl mb-4">Add User</h2>

            <input
                className="w-full p-2 mb-3 bg-gray-800 text-white"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                className="w-full p-2 mb-3 bg-gray-800 text-white"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button className="bg-red-600 px-4 py-2 text-white rounded">
                Create User
            </button>
        </form>
    );
};

export default UserForm;