const UserSelector = ({ users, setSelectedUser, deleteUser }) => {
    return (
        <div className="flex gap-6 p-10 justify-center">
            {users.map(user => (
                <div
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    className="cursor-pointer text-center"
                >
                    <div className="w-20 h-20 bg-red-600 rounded-lg flex items-center justify-center text-xl text-white hover:scale-105 transition">
                        {user.name[0].toLocaleUpperCase()}
                    </div>
                    <p className="text-gray-300 mt-2">{user.name}</p>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            deleteUser(user.id);
                        }}
                        className="text-red-500 text-xs mt-1 hover:text-red-400 cursor-pointer"
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
};

export default UserSelector;