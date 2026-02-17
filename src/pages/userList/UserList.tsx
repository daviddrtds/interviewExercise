import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import type { User } from "../../types/user";
import UserRow from "../../components/userRow/UserRow";
import Loading from "../../components/loading/Loading";
import EmptyTable from "../../components/emptyTable/EmptyTable";
import "./UserList.css";

export default function UserList() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSearch = searchParams.get("search") || "";
  const initialPage = Number(searchParams.get("page") || 1);

  const [search, setSearch] = useState(initialSearch);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [users, setUsers] = useState<User[]>([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);

  const usersPerPage = 8;
  const totalPages = Math.ceil(totalUsers / usersPerPage) || 1;

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  useEffect(() => {
    setSearchParams({
      search,
      page: String(currentPage),
    });
  }, [search, currentPage, setSearchParams]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `http://localhost:4000/api/users?search=${search}&page=${currentPage}&limit=${usersPerPage}`,
        );

        const result = await res.json();

        setUsers(result.data);
        setTotalUsers(result.total);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [search, currentPage]);

  const startItem = (currentPage - 1) * usersPerPage + 1;
  const endItem = Math.min(currentPage * usersPerPage, totalUsers);

  return (
    <div className="user-list-container">
      <h1 className="user-list-title">Our Users</h1>

      <div className="home-search-container">
        <Link to="/" className="user-back-home">
          ⟰
        </Link>

        <div className="user-list-search">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {loading ? (
        <Loading />
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Phone number</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user) => <UserRow key={user.id} user={user} />)
            ) : (
              <EmptyTable />
            )}

            <tr>
              <td colSpan={5}>
                <div className="pagination-container">
                  <div className="pagination-text">
                    {`Showing ${startItem}-${endItem} of ${totalUsers} users`}
                  </div>

                  <div className="pagination-buttons">
                    <button
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      &#60; Prev
                    </button>
                    <div className="pagination-text">
                      {`page ${currentPage} / ${totalPages}`}
                    </div>
                    <button
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next &#62;
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}
