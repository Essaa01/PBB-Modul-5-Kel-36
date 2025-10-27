// src/pages/ResepPage.jsx
import { useState, useEffect } from "react";
import { ResepMakanan } from "../data/makanan";
import { ResepMinuman } from "../data/minuman";
//import RecipeGrid from "../components/RecipeGrid";
import Pagination from "./Pagination"; // ← pastikan path ini

export default function ResepPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState("all");
  const recipesPerPage = 6;

  const allMakanan = Object.values(ResepMakanan.resep).map((recipe) => ({
    ...recipe,
    type: "makanan",
  }));

  const allMinuman = Object.values(ResepMinuman.resep).map((recipe) => ({
    ...recipe,
    type: "minuman",
  }));

  const allRecipes = [...allMakanan, ...allMinuman];

  useEffect(() => {
    let recipes = allRecipes;

    if (activeTab === "makanan") {
      recipes = allMakanan;
    } else if (activeTab === "minuman") {
      recipes = allMinuman;
    }

    if (searchQuery.trim() !== "") {
      const lowercasedQuery = searchQuery.toLowerCase();
      recipes = recipes.filter((recipe) =>
        recipe.name.toLowerCase().includes(lowercasedQuery)
      );
    }

    setFilteredRecipes(recipes);
    setCurrentPage(1);
  }, [searchQuery, activeTab]);

  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(
    indexOfFirstRecipe,
    indexOfLastRecipe
  );
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Koleksi Resep Nusantara
          </h1>
          <p className="text-gray-600">
            Temukan {filteredRecipes.length} resep makanan dan minuman
            tradisional Indonesia
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="🔍 Cari resep favoritmu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
          />
        </div>

        {/* Tab Filter */}
        <div className="flex gap-3 mb-8 flex-wrap">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === "all"
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105"
                : "bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200"
            }`}
          >
            Semua ({allRecipes.length})
          </button>
          <button
            onClick={() => setActiveTab("makanan")}
            className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === "makanan"
                ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg scale-105"
                : "bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200"
            }`}
          >
            🍽️ Makanan ({allMakanan.length})
          </button>
          <button
            onClick={() => setActiveTab("minuman")}
            className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === "minuman"
                ? "bg-gradient-to-r from-green-600 to-teal-600 text-white shadow-lg scale-105"
                : "bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200"
            }`}
          >
            🥤 Minuman ({allMinuman.length})
          </button>
        </div>

        {/* Content */}
        {currentRecipes.length > 0 ? (
          <>
            <RecipeGrid recipes={currentRecipes} />

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg mb-2">
              Tidak ada resep yang ditemukan
            </p>
            <p className="text-gray-400 text-sm">
              Coba kata kunci lain atau ubah filter
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
