import { useEffect, useState, useContext, useMemo } from "react";
import { UsersContext } from "../context/UsersContext";
import UserCard from "../components/UserCard";

const UsersPage = () => {
  const { users, setUsers } = useContext(UsersContext);

  const [search, setSearch] = useState("");
  const [maxAge, setMaxAge] = useState("");

  useEffect(() => {
    const url = search
      ? `https://dummyjson.com/users/search?q=${search}`
      : `https://dummyjson.com/users`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setUsers(data.users));
  }, [search, setUsers]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      maxAge ? user.age <= maxAge : true
    );
  }, [users, maxAge]);

  return (
    <div>

      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        type="number"
        placeholder="Max age"
        value={maxAge}
        onChange={(e) => setMaxAge(e.target.value)}
      />

      {filteredUsers.length === 0 && (
        <p>Пользователи не найдены</p>
      )}

      <div className="users">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

    </div>
  );
};

export default UsersPage;