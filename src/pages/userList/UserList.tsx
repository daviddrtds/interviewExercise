import { useState } from "react";
import UserRow from "../../components/userRow/UserRow";
import users from "../../data/sample_data.json";
import type { User } from "../../types/user";

export default function UserList() {
  const [search, setSearch] = useState("");
  const finalUsers = users as User[];

  const filteredUsers = finalUsers.filter((user) => {
    const fullName = `${user.first_name} ${user.last_name}`.toLowerCase();
    return (
      fullName.includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="user-list-container">
      <h1 className="user-list-title">Our Users</h1>
      <div className="user-list-search">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="user-list">
        {filteredUsers.map((user) => (
          <UserRow key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
