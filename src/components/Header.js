import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const Header = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <header className="header">
      <Link to="/">Users</Link>
      <Link to="/favorites">
        Favorites ({favorites.length})
      </Link>
    </header>
  );
};

export default Header;