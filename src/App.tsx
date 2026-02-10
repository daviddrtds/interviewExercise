import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserList from "./pages/userList/UserList";
import UserCard from "./components/userCard/UserCard";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/users/:id" element={<UserCard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
