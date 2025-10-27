// src/pages/FavoritePage.jsx
import { useState } from "react";
import { Heart, ChefHat, Coffee, Trash2 } from "lucide-react";
import { useFavorites } from "../context/FavoriteContext";
import RecipeDetailModal from "../components/RecipeDetailModel";
import SearchBar from "../components/SearchBarc";

export default function FavoritePage() {
  const { favorites, removeFavorite } = useFavorites();
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter favorites berdasarkan search
  const filteredFavorites = favorites.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleCloseModal = () => {
    setSelectedRecipe(null);
  };

  const handleRemoveFavorite = (e, recipeId) => {
    e.stopPropagation();
    removeFavorite(recipeId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <Heart className="w-8 h-8 md:w-10 md:h-10 text-red-600 fill-red-600" />
            Resep Favorit
          </h1>
          <p className="text-gray-600">
            Koleksi resep yang Anda sukai
            {favorites.length > 0 && ` • ${favorites.length} resep`}
          </p>
        </div>

        {/* Search Bar */}
        {favorites.length > 0 && (
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Cari resep favorit..."
          />
        )}

        {/* Empty State */}
        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <div className="mb-6 flex justify-center">
              <div className="w-24 h-24 bg-gradient-to-br from-red-100 to-pink-100 rounded-full flex items-center justify-center">
                <Heart className="w-12 h-12 text-red-400" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Belum Ada Resep Favorit
            </h2>
            <p className="text-gray-600 mb-6">
              Mulai menambahkan resep favorit Anda dengan menekan tombol love
              pada resep
            </p>
          </div>
        ) : filteredFavorites.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Resep tidak ditemukan</p>
          </div>
        ) : (
          /* Recipe Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFavorites.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => handleRecipeClick(recipe)}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={recipe.image_url}
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Remove Button */}
                  <button
                    onClick={(e) => handleRemoveFavorite(e, recipe.id)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg hover:scale-110 hover:bg-red-50 transition-all z-10 group/btn"
                    title="Hapus dari favorit"
                  >
                    <Trash2 className="w-5 h-5 text-red-500 group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors">
                    {recipe.name}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      {recipe.ingredients ? (
                        <>
                          <ChefHat className="w-4 h-4" />
                          {recipe.ingredients.length} bahan
                        </>
                      ) : (
                        <>
                          <Coffee className="w-4 h-4" />
                          Minuman
                        </>
                      )}
                    </span>
                    <span className="text-red-600 font-medium group-hover:underline">
                      Lihat Resep →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal Detail */}
      {selectedRecipe && (
        <RecipeDetailModal recipe={selectedRecipe} onClose={handleCloseModal} />
      )}
    </div>
  );
}
