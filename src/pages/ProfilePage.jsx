import {
  User,
  Users, // Mengganti User dengan Users untuk ikon grup
  Mail,
  MapPin,
  Calendar,
  Heart,
  Award,
  ChefHat,
  Coffee,
} from "lucide-react";
import { useFavorites } from "../context/FavoriteContext";

export default function ProfilePage() {
  const { favorites } = useFavorites();

  // --- DATA DIUBAH DARI USER MENJADI GROUP ---
  // Data profil kelompok
  const groupProfile = {
    groupName: "Kelompok 36",
    bio: "Kelompok Praktikum PPB 2025.",
    members: [
      { name: "SYAFIK BARDA", nim: "21120123130051" },
      { name: "ESSA BINTANG NUR ATHALLAH", nim: "21120123130067" },
      { name: "IQBAL GHIFARI", nim: "21120123140175" },
      { name: "MUHAMMAD FADLY EVANTO PRABOWO", nim: "21120123140133" },
    ],
    recipesCooked: 28,
    achievements: 5,
  };
  // ------------------------------------------

  const stats = [
    {
      icon: Heart,
      label: "Resep Favorit",
      value: favorites.length,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      icon: ChefHat,
      label: "Resep Dimasak",
      value: groupProfile.recipesCooked, // Menggunakan data grup
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Award,
      label: "Prestasi",
      value: groupProfile.achievements, // Menggunakan data grup
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-20 md:pb-8">
      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Header Section - DIUBAH */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Profil Kelompok
          </h1>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
          {/* Cover Image */}
          <div className="h-32 md:h-40 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

          {/* Profile Content */}
          <div className="px-6 md:px-8 pb-8">
            {/* Avatar - DIUBAH (ikon) */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between -mt-16 md:-mt-12">
              <div className="flex flex-col md:flex-row md:items-end gap-4">
                <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                  {/* Mengganti ikon User menjadi Users */}
                  <Users className="w-12 h-12 md:w-16 md:h-16 text-white" />
                </div>

                {/* --- DATA NAMA DAN BIO DIUBAH --- */}
                <div className="mb-2">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                    {groupProfile.groupName}
                  </h2>
                  <p className="text-gray-600 mt-1">{groupProfile.bio}</p>
                </div>
              </div>
              
              {/* Tombol Edit Profile dihapus karena ini profil grup */}
            </div>

            {/* --- BAGIAN INFO USER DIUBAH MENJADI INFO ANGGOTA --- */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-700 mb-4">Anggota Kelompok</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {groupProfile.members.map((member, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg shadow-sm border border-gray-100"
                  >
                    <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-2 rounded-full">
                      <User className="w-5 h-5 text-blue-700" />
                    </div>
                    <div>
                      <span className="font-medium text-gray-800">{member.name}</span>
                      <p className="text-sm text-gray-600">{member.nim}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* -------------------------------------------------- */}

          </div>
        </div>

        {/* Stats Section (Tidak berubah, sekarang me-representasi-kan data grup) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-4">
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Favorites Section (Data hardcoded, bisa dibiarkan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Favorite Makanan */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-orange-50 p-2 rounded-lg">
                <ChefHat className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Makanan Favorit Grup
              </h3>
            </div>
            <div className="space-y-2">
              {["Nasi Goreng", "Sate Ayam", "Rendang"].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg hover:shadow-md transition-all duration-300"
                >
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Favorite Minuman */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-cyan-50 p-2 rounded-lg">
                <Coffee className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Minuman Favorit Grup
              </h3>
            </div>
            <div className="space-y-2">
              {["Es Teh Manis", "Kopi Tubruk", "Wedang Jahe"].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg hover:shadow-md transition-all duration-300"
                >
                  <Heart className="w-4 h-4 text-blue-500 fill-blue-500" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievement Section (Tidak berubah) */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-yellow-50 p-2 rounded-lg">
              <Award className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Pencapaian Grup</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: "Pemula", emoji: "🌱" },
              { name: "Chef Rumahan", emoji: "👨‍🍳" },
              { name: "Pencinta Nusantara", emoji: "🇮🇩" },
              { name: "Explorer", emoji: "🗺️" },
              { name: "Foodie", emoji: "🍜" },
            ].map((achievement, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="text-3xl mb-2">{achievement.emoji}</span>
                <span className="text-xs md:text-sm font-medium text-gray-700 text-center">
                  {achievement.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
} 