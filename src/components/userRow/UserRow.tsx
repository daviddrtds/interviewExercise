import { Link } from "react-router-dom";
import type { User } from "../../types/user";
import "./UserRow.css";

type Props = {
  user: User;
};

export default function UserRow({ user }: Props) {
  return (
    <div className="user-row-container">
      <div className="user-row">
        <div className="user-row-img">
          <img src={user.avatar} alt="avatar of the user" />
        </div>

        <div className="user-row-name">
          {`${user.first_name} ${user.last_name}`}
        </div>

        <div className="user-row-email">{user.email}</div>
        {user.phone_number ? (
          <div className="user-row-phone">{user.phone_number}</div>
        ) : null}

        <div
          className={`user-row-status-${user.active ? "active" : "inactive"}`}
        >
          {user.active ? "Active" : "Inactive"}
        </div>

        <div className="user-row-button">
          <Link to={`/users/${user.id}`}>View</Link>
        </div>
      </div>
    </div>
  );
}
