import { Routes, Route } from 'react-router';

import Dashboard from "./pages/Dashboard";
import AddUser from "./pages/AddUser";
import AddMovie from "./pages/AddMovie";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/add-user" element={<AddUser />} />
      <Route path="/add-movie" element={<AddMovie />} />
    </Routes>
  );
};

export default App;