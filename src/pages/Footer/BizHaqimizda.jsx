import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function BizHaqimizda() {
  return (
    <>
      <Helmet>
        <title>Biz haqimizda — Fimmi | O‘zbekistonda e’lonlar</title>

        <meta
          name="description"
          content="Fimmi.uz haqida: O‘zbekistonda mahsulotlar, xizmatlar, ish o‘rinlari, uy-joy va avtomobillar uchun e’lonlar platformasi."
        />

        <link rel="canonical" href="https://fimmi.uz/biz_haqimizda" />

        <meta property="og:title" content="Fimmi — Biz haqimizda" />

        <meta
          property="og:description"
          content="Fimmi — O‘zbekistonda bepul e’lonlar, reklama va oldi-sotdi platformasi."
        />

        <meta property="og:url" content="https://fimmi.uz/biz_haqimizda" />
      </Helmet>

      <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <article className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Fimmi — Biz haqimizda
            </h1>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              <strong className="text-red-600">
                Fimmi<span className="text-[#101828]">.uz</span>
              </strong>{" "}
              — O‘zbekistonda bepul e’lonlar, reklama, mahsulotlar va
              xizmatlarni topish hamda joylashtirish uchun yaratilgan zamonaviy
              onlayn platforma.
            </p>
          </div>

          <div className="mb-10 text-gray-800 leading-relaxed text-base sm:text-lg bg-red-50/60 p-6 rounded-xl border border-red-100">
            Bizning asosiy maqsadimiz — sotuvchilar va xaridorlar, xizmat
            ko‘rsatuvchilar va mijozlar o‘rtasida qulay, ishonchli hamda shaffof
            aloqa o‘rnatishga yordam berish.
          </div>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Fimmi nima?
            </h2>

            <p className="text-gray-600 leading-7">
              Fimmi — O‘zbekiston bo‘ylab turli e’lonlarni joylashtirish va
              izlash imkonini beruvchi platforma. Fimmi reklama va e’lonlar
              xizmati orqali foydalanuvchilar o‘z mahsulotlari yoki xizmatlarini
              tanishtirishlari, xaridorlar esa kerakli takliflarni topishlari
              mumkin.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Nima uchun aynan Fimmi.uz?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 bg-white rounded-xl border border-gray-200 hover:border-red-600 transition-colors">
                <div className="text-red-600 text-2xl mb-2">⚡</div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Tez va oson
                </h3>
                <p className="text-sm text-gray-600">
                  O‘z e’loningizni qulay tarzda joylashtiring va
                  foydalanuvchilarga taqdim eting.
                </p>
              </div>

              <div className="p-5 bg-white rounded-xl border border-gray-200 hover:border-red-600 transition-colors">
                <div className="text-red-600 text-2xl mb-2">📂</div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Keng imkoniyatlar
                </h3>
                <p className="text-sm text-gray-600">
                  Avtomobillar, uy-joy, elektronika, ish o‘rinlari, mahsulotlar
                  va xizmatlar — barchasi bir joyda.
                </p>
              </div>

              <div className="p-5 bg-white rounded-xl border border-gray-200 hover:border-red-600 transition-colors">
                <div className="text-red-600 text-2xl mb-2">🛡️</div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Qulay platforma
                </h3>
                <p className="text-sm text-gray-600">
                  Foydalanuvchilar uchun sodda interfeys, qidiruv va
                  kategoriyalar tizimi.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Fimmi orqali qanday e’lonlar joylashtirish mumkin?
            </h2>

            <p className="text-gray-600 leading-7">
              Fimmi.uz saytida mahsulotlar, avtomobillar, uy-joy, elektronika,
              kiyim-kechak, ish o‘rinlari va turli xizmatlar haqidagi e’lonlarni
              joylashtirish va izlash mumkin.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Bizning vazifamiz
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Foydalanuvchilarga o‘z mahsulot va xizmatlarini tanishtirish,
              kerakli e’lonlarni topish hamda oldi-sotdi jarayonini
              qulaylashtirishga yordam berish.
            </p>
          </section>

          <div className="text-center pt-6 border-t border-gray-200">
            <p className="text-gray-800 font-medium mb-4">
              Siz ham Fimmi platformasida o‘z e’loningizni joylashtiring!
            </p>

            <Link
              to="/qoshish"
              className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2.5 rounded-lg transition-all shadow-sm"
            >
              + E’lon joylashtirish
            </Link>
          </div>
        </article>
      </main>
    </>
  );
}

export default BizHaqimizda;
