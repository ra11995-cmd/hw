import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UsersProvider } from "./context/UsersContext";
import { FavoritesProvider } from "./context/FavoritesContext";

import Header from "./components/Header";
import UsersPage from "./pages/UsersPage";
import FavoritesPage from "./pages/FavoritesPage";

function App() {
  return (
    <UsersProvider>
      <FavoritesProvider>

        <BrowserRouter>

          <Header />

          <Routes>
            <Route path="/" element={<UsersPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>

        </BrowserRouter>

      </FavoritesProvider>
    </UsersProvider>
  );
}

export default App;