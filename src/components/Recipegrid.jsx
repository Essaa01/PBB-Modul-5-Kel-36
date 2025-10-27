// src/components/resep/RecipeGrid.jsx
import { ChefHat, Coffee } from "lucide-react";

export default function RecipeGrid({ recipes }) {
  const getImageUrl = (recipe) => {
    // Properti gambar di data adalah 'image_url'
    return (
      recipe.image_url ||
      recipe.image ||
      recipe.img ||
      "https://via.placeholder.com/400x300?text=No+Image"
    );
  };

  const getTime = (recipe) => {
    return recipe.cookTime || recipe.prepTime || recipe.time || "30 menit";
  };

  const getServings = (recipe) => {
    return recipe.servings || recipe.serving || "4";
  };

  const getIngredientsCount = (recipe) => {
    if (recipe.ingredients && Array.isArray(recipe.ingredients)) {
      return recipe.ingredients.length;
    }
    return 0;
  };

  return (
    <div>
      {/* Recipe Grid */}
      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe, index) => {
            const Icon = recipe.type === "makanan" ? ChefHat : Coffee;

            return (
              <div
                key={`${recipe.type}-${index}`}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <img
                    src={getImageUrl(recipe)}
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        recipe.name
                      )}&size=400&background=4F46E5&color=fff&bold=true`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Badge Type */}
                  <span
                    className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg backdrop-blur-sm ${
                      recipe.type === "makanan"
                        ? "bg-orange-600/90 text-white"
                        : "bg-green-600/90 text-white"
                    }`}
                  >
                    {recipe.type === "makanan" ? "🍽️ Makanan" : "🥤 Minuman"}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {recipe.name}
                  </h3>

                  {/* Description */}
                  {recipe.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {recipe.description}
                    </p>
                  )}

                  {/* Info Row */}
                  <div className="flex items-center justify-between text-sm text-gray-600 border-t pt-3">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Icon className="w-4 h-4" />
                        {getIngredientsCount(recipe) > 0
                          ? `${getIngredientsCount(recipe)} bahan`
                          : getTime(recipe)}
                      </span>
                      {getServings(recipe) && (
                        <span className="flex items-center gap-1">
                          👥 {getServings(recipe)} porsi
                        </span>
                      )}
                    </div>
                    <span className="text-blue-600 font-medium group-hover:underline">
                      Lihat →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-gray-500 text-lg">Resep tidak ditemukan</p>
        </div>
      )}
    </div>
  );
}
