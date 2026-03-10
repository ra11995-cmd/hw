import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const UserCard = ({ user }) => {
  const { addFavorite, removeFavorite, favorites } =
    useContext(FavoritesContext);

  const isFav = favorites.find((f) => f.id === user.id);

  return (
    <div className="user-card">
      <img src={user.image} alt={user.firstName} />

      <h3>
        {user.firstName} {user.lastName}
      </h3>

      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>

      {isFav ? (
        <button onClick={() => removeFavorite(user.id)}>
          Remove
        </button>
      ) : (
        <button onClick={() => addFavorite(user)}>
          Add to Favorites
        </button>
      )}
    </div>
  );
};

export default UserCard;