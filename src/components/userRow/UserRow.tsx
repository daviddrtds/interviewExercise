import { Link, useLocation } from "react-router-dom";
import type { User } from "../../types/user";
import "./UserRow.css";

type Props = {
  user: User;
};

export default function UserRow({ user }: Props) {
  const location = useLocation();

  return (
    <tr className="user-row-container">
      {/* img+name+(mail mobile) */}
      <td className="user-image-name-email-container">
        <div className="user-row-img">
          <img src={user.avatar} alt="user avatar" />
        </div>

        <div className="user-name-email-container">
          <div className="user-row-name">
            {user.first_name} {user.last_name}
          </div>

          <div className="user-row-email-mobile">{user.email}</div>
        </div>
      </td>

      {/* mail desktop */}
      <td className="user-row-email-desktop">{user.email}</td>

      <td className="user-row-phone-desktop">
        {user.phone_number ? user.phone_number : "-"}
      </td>

      <td>
        <div
          className={`user-row-status ${user.active ? "active" : "inactive"}`}
        >
          <span className="status-text">
            {user.active ? "Active" : "Inactive"}
          </span>
        </div>
      </td>

      <td>
        <Link
          className="user-row-view-button"
          to={`/users/${user.id}${location.search}`}
        >
          View
        </Link>
      </td>
    </tr>
  );
}
