import Card from "../companets/Card";
import { Link } from "react-router-dom";

function Elonlar() {
  return (
    <div className="min-h-screen pb-12">
      {/* ================= FIMMI BANNER ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 my-3 sm:my-6">
        <div className="relative overflow-hidden rounded-2xl shadow-xl bg-white">
          <img
            src="/FimmiBanner.png"
            alt="Fimmi — O‘zbekistonda bepul e’lonlar platformasi"
            className="w-full h-auto block"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>

      {/* ================= E'LONLAR KARTALARI ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10">
        {/* Sarlavha */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-10 rounded-full bg-red-600"></div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                  Eng so‘nggi e’lonlar
                </h2>

                <span className="hidden sm:inline-flex items-center gap-1.5 bg-red-50 text-red-600 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                  Yangi
                </span>
              </div>

              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Platformaga joylangan eng yangi e’lonlar
              </p>
            </div>
          </div>
        </div>
        {/* E'lonlar */}
        <Card />
        {/* ================= FIMMI HAQIDA SEO MATN ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mt-14">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-4">
              Fimmi — O‘zbekistonda bepul e’lonlar platformasi
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-7">
              <p>
                <strong className="text-gray-900">Fimmi.uz</strong> —
                O‘zbekiston bo‘ylab mahsulotlar, xizmatlar va turli takliflarni
                topish hamda e’lon joylashtirish uchun yaratilgan onlayn
                platforma. Fimmi orqali kerakli mahsulotni izlash, o‘z
                xizmatlaringizni tanishtirish va e’lonlaringizni keng
                auditoriyaga taqdim etish mumkin.
              </p>

              <p>
                Fimmi reklama va e’lonlar platformasida elektronika,
                kiyim-kechak, uy-ro‘zg‘or buyumlari, avtomobillar, uy-joy, ish
                o‘rinlari va boshqa ko‘plab yo‘nalishlardagi e’lonlarni
                topishingiz mumkin.
              </p>

              <p>
                O‘zingizning mahsulotingiz yoki xizmatingiz haqida e’lon berish
                uchun Fimmi saytida e’lon joylashtirish sahifasiga o‘ting,
                kerakli ma’lumotlarni kiriting va e’loningizni
                foydalanuvchilarga taqdim eting.
              </p>

              <p>
                <strong className="text-gray-900">Fimmi</strong> — O‘zbekistonda
                oldi-sotdi, xizmatlar va e’lonlar uchun qulay platforma.
                Fimmi.uz saytiga tashrif buyuring va kerakli e’lonlarni toping!
              </p>
            </div>

            <div className="mt-6">
              <Link
                to="/kategoriyalar"
                className="inline-flex items-center bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-3 rounded-xl transition"
              >
                Kategoriyalarni ko‘rish
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Elonlar;
