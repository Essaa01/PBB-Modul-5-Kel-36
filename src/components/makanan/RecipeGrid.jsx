// src/components/makanan/RecipeGrid.jsx
import { ChefHat, Heart } from "lucide-react";
import { useFavorites } from "../../context/FavoriteContext";

export default function RecipeGrid({ recipes, onRecipeClick, totalRecipes }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleClick = (recipe) => {
    if (onRecipeClick) {
      onRecipeClick(recipe);
    }
  };

  const handleFavoriteClick = (e, recipe) => {
    e.stopPropagation(); // Prevent card click
    toggleFavorite(recipe);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
          <ChefHat className="w-8 h-8 md:w-10 md:h-10 text-orange-600" />
          Resep Makanan Nusantara
        </h1>
        <p className="text-gray-600">
          Jelajahi berbagai resep makanan khas Indonesia
        </p>
      </div>

      {/* Recipe Grid */}
      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              onClick={() => handleClick(recipe)}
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
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {recipe.name}
                </h3>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <ChefHat className="w-4 h-4" />
                    {recipe.ingredients.length} bahan
                  </span>
                  <span className="text-blue-600 font-medium group-hover:underline">
                    Lihat Resep →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Resep tidak ditemukan</p>
        </div>
      )}
    </div>
  );
}
