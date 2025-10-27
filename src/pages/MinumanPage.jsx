// src/pages/MinumanPage.jsx
import { useState, useEffect } from "react";
import { ResepMinuman } from "../data/minuman";
import RecipeGrid from "../components/minuman/RecipeGrid";
import RecipeDetailModal from "../components/RecipeDetailModel";
import SearchBar from "../components/SearchBarc";
import Pagination from "../components/Pagination";

export default function MinumanPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 6;

  const allMinuman = Object.values(ResepMinuman.resep);

  // Initial load
  useEffect(() => {
    setFilteredRecipes(allMinuman);
  }, []);

  // Filter ketika searchQuery berubah
  useEffect(() => {
    setCurrentPage(1); // Reset ke halaman 1 saat search
    if (searchQuery.trim() === "") {
      setFilteredRecipes(allMinuman);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      const filtered = allMinuman.filter((recipe) =>
        recipe.name.toLowerCase().includes(lowercasedQuery)
      );
      setFilteredRecipes(filtered);
    }
  }, [searchQuery]);

  // Pagination logic
  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(
    indexOfFirstRecipe,
    indexOfLastRecipe
  );
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleCloseModal = () => {
    setSelectedRecipe(null);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-cyan-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Cari resep minuman..."
        />

        {/* Recipe Grid */}
        <RecipeGrid
          recipes={currentRecipes}
          onRecipeClick={handleRecipeClick}
          totalRecipes={filteredRecipes.length}
        />

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </main>

      {/* Modal Detail */}
      {selectedRecipe && (
        <RecipeDetailModal recipe={selectedRecipe} onClose={handleCloseModal} />
      )}
    </div>
  );
}
