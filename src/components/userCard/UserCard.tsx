import { Link, useParams } from "react-router-dom";
import users from "../../data/sample_data.json";
import type { User } from "../../types/user";

export default function UserCard() {
  const { id } = useParams();
  const user = users as User[];
  const currentUser = user.find((u) => u.id === Number(id));

  if (!currentUser) {
    return (
      <div>
        <p className="user-card-ko">User not found.</p>
      </div>
    );
  }
  return (
    <div className="user-card-container">
      <div className="user-card-back">
        <Link to="/">← Back to User List</Link>
      </div>
      <div className="user-card">
        <div className="user-card-header">
          <div className="user-card-img">{currentUser.avatar}</div>
          <div className="user-card-name">{`${currentUser.first_name} ${currentUser.last_name}`}</div>
          <div className="user-card-title">{currentUser.title}</div>
          <div
            className={`user-card-status-${currentUser.active ? "active" : "inactive"}`}
          >
            {currentUser.active ? "Active" : "Inactive"}
          </div>
        </div>
        <div className="user-card-body">
          <div className="user-card-email">
            <span className="user-card-body-titles">Email:</span>
            <span className="user-card-body-text">{currentUser.email}</span>
          </div>
          <div className="user-card-phone">
            <span className="user-card-body-titles">Phone:</span>
            <span className="user-card-body-text">
              {currentUser.phone_number ? currentUser.phone_number : "-"}
            </span>
          </div>
          <div className="user-card-university">
            <span className="user-card-body-titles">University:</span>
            <span className="user-card-body-text">
              {currentUser.school ? currentUser.school : "-"}
            </span>
          </div>
          <div className="user-card-skills">
            <span className="user-card-body-titles">Skills:</span>
            <div className="user-card-skill-container">
              <span className="user-card-skill-main">
                {currentUser.main_skill}
              </span>
              {currentUser.secondary_skills
                ? currentUser.secondary_skills.map((skill) => (
                    <span className="user-card-skill-sec">{skill}</span>
                  ))
                : null}
            </div>
            <div className="user-card-body-description">
              <span>{`"${currentUser.description}"`}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
