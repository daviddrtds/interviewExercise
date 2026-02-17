import type { User } from "../../types/user";
import "./UserCard.css";

type Props = {
  user: User;
};

export default function UserCard({ user }: Props) {
  return (
    <div className="user-card">
      <div className="user-card-header">
        <div className="user-card-img">
          <img src={user.avatar} alt="avatar of the user" />
        </div>
        <div className="user-card-name">{`${user.first_name} ${user.last_name}`}</div>
        <div className="user-card-title">{user.title}</div>
        <div
          className={`user-card-status ${user.active ? "active" : "inactive"}`}
        >
          {user.active ? "Active" : "Inactive"}
        </div>
      </div>
      <div className="user-card-body">
        <div className="user-card-details">
          <div className="user-card-label">
            <span>Email:</span>
            <span>Phone:</span>
            <span>University:</span>
          </div>
          <div className="user-card-value">
            <span title={user.email}>{user.email}</span>
            <span title={user.phone_number ? user.phone_number : "-"}>
              {user.phone_number ? user.phone_number : "-"}
            </span>
            <span title={user.school ? user.school : "-"}>
              {user.school ? user.school : "-"}
            </span>
          </div>
        </div>

        <div className="user-card-skills">
          <span className="user-card-label">Skills:</span>
          <div className="user-card-skill-container">
            <span className="user-card-skill-main">{user.main_skill}</span>
            {user.secondary_skills
              ? user.secondary_skills.map((skill, index) => (
                  <span key={index} className="user-card-skill-sec">
                    {skill}
                  </span>
                ))
              : null}
          </div>
        </div>
        <div className="user-card-description">
          <span>{`"${user.description}"`}</span>
        </div>
      </div>
    </div>
  );
}
