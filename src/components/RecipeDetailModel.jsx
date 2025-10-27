// src/components/RecipeDetailModal.jsx
import { X, Clock, Users, ChefHat, Heart, Share2 } from "lucide-react";
import { useFavorites } from "../context/FavoriteContext";

export default function RecipeDetailModal({ recipe, onClose }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!recipe) return null;

  const handleToggleFavorite = () => {
    toggleFavorite(recipe);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[90vh]">
          {/* Header Image */}
          <div className="relative h-64 md:h-80 overflow-hidden">
            <img
              src={recipe.image_url}
              alt={recipe.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <h2 className="absolute bottom-6 left-6 text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
              {recipe.name}
            </h2>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 space-y-6">
            {/* Info Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl text-center">
                <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="text-xs text-gray-600">Waktu</p>
                <p className="text-sm font-bold text-gray-800">45 menit</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl text-center">
                <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <p className="text-xs text-gray-600">Porsi</p>
                <p className="text-sm font-bold text-gray-800">4 orang</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl text-center">
                <ChefHat className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                <p className="text-xs text-gray-600">Tingkat</p>
                <p className="text-sm font-bold text-gray-800">Mudah</p>
              </div>
            </div>

            {/* Ingredients Section */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></span>
                Bahan-Bahan
              </h3>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </span>
                      <span className="flex-1">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Steps Section */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-8 bg-gradient-to-b from-orange-600 to-red-600 rounded-full"></span>
                Langkah Memasak
              </h3>
              <div className="space-y-4">
                {recipe.steps.map((step, index) => (
                  <div
                    key={index}
                    className="flex gap-4 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                        {index + 1}
                      </div>
                    </div>
                    <p className="flex-1 text-gray-700 leading-relaxed pt-1">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            {/* <div className="flex gap-4 pt-4 pb-2">
              <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                Simpan Resep
              </button>
              <button className="flex-1 bg-gradient-to-r from-green-600 to-cyan-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                Bagikan
              </button>
            </div> */}
            <button
              onClick={handleToggleFavorite}
              className={`flex-1 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105
    ${
      isFavorite(recipe.id)
        ? "bg-gradient-to-r from-pink-600 to-red-600 text-white"
        : "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
    }`}
            >
              {isFavorite(recipe.id)
                ? "Hapus dari Favorit"
                : "Simpan ke Favorit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
