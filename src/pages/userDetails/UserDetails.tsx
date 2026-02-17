import { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import type { User } from "../../types/user";
import UserCard from "../../components/userCard/UserCard";
import Loading from "../../components/loading/Loading";
import "./UserDetails.css";

export default function UserDetailsPage() {
  const { id } = useParams();
  const location = useLocation();

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setNotFound(false);

        if (!id) {
          setNotFound(true);
          return;
        }

        const res = await fetch(`http://localhost:4000/api/users/${id}`);

        if (!res.ok) {
          setNotFound(true);
          return;
        }

        const data: User = await res.json();
        setCurrentUser(data);
      } catch (error) {
        console.error("Error fetching user:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (notFound || !currentUser) {
    return (
      <div className="user-ko-container">
        <div className="user-ko-card">
          <h1 className="user-card-ko">User not found.</h1>
          <Link className="user-card-back" to={`/users${location.search}`}>
            &#60; Back to User List
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="user-card-container">
      <Link className="user-card-back" to={`/users${location.search}`}>
        &#60; Back to User List
      </Link>
      <UserCard user={currentUser} />
    </div>
  );
}
