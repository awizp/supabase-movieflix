import { Link } from 'react-router';

const Navbar = ({ selectedUser }) => {
    return (
        <div className="flex justify-between items-center px-6 py-4 bg-black sticky top-0 z-50">
            <Link to="/" className="text-white">
                <h1 className="text-red-600 text-2xl font-bold uppercase">
                    Movie Flix
                </h1>
            </Link>

            <div className="flex gap-4">
                <Link to="/add-user" className="text-white hover:text-red-500">Add User</Link>
                <Link to="/add-movie" className="text-white hover:text-red-500">Add Movie</Link>
            </div>
            <p className="text-gray-300">
                {selectedUser?.name || 'Select User'}
            </p>
        </div>
    );
};

export default Navbar;