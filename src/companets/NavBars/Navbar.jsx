import React, { useState, useRef, useEffect, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import MobilNav from "./MobilNav";
import { SearchContext } from "../../Context/SearchContext";
import SeacherModal from "./SeacherModal";
import ProfilModal from "./ProfilModal";

export default function Navbar() {
  const [isProfilModal, setProfilModal] = useState(false);
  const { handleSearch, submittedSearch } = useContext(SearchContext);
  const [search, setSearch] = useState(submittedSearch);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const searchRef = useRef(null);
  const location = useLocation();
  const [authStatus, setAuthStatus] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setAuthStatus(false);
        return;
      }

      try {
        const res = await fetch(
          "https://reklama-backend-ax7j.onrender.com/api/auth/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (res.ok) {
          setAuthStatus(true);
        } else {
          if (res.status === 401 || res.status === 403 || res.status === 404) {
            localStorage.removeItem("token");
          }

          setAuthStatus(false);
        }
      } catch (error) {
        console.error("Auth xatosi:", error);
        setAuthStatus(false);
      }
    };

    checkAuth();
  }, [location.pathname]);

  // Tashqariga bosilganda modalni yopish
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsModalOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <>
      <nav className="w-full bg-white border-b border-gray-200 hidden md:block sticky top-0 z-50 shadow-sm select-none">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-4 lg:gap-6">
          <div className=" flex items-center justify-between gap-4 lg:gap-1">
            <Link
              to="/"
              className="text-2xl font-black tracking-tight text-red-600 hover:opacity-90 transition shrink-0"
            >
              <img
                src="/logo.png"
                alt="Fimmi.uz logo"
                className="h-24 w-auto object-contain"
              />
            </Link>
          </div>

          <Link
            to="/kategoriyalar"
            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-4 py-2.5 rounded-xl transition-all duration-200 active:scale-95 shrink-0"
          >
            <svg
              className="w-5 h-5 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <span className="text-sm">Katalog</span>
          </Link>

          {/* Qidiruv formasi va relative modal konteyneri */}
          <div
            ref={searchRef}
            className="relative flex-1 max-w-xl xl:max-w-2xl"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsModalOpen(false);
                handleSearch(search);
              }}
              className="flex items-center border border-gray-300 rounded-xl overflow-hidden focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500 transition-all bg-white"
            >
              <input
                value={search}
                onFocus={() => setIsModalOpen(true)}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="E'lonlar va xizmatlarni izlash..."
                className="w-full px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent"
              />

              <button
                type="submit"
                className="bg-gray-100 hover:bg-gray-200 px-5 py-2.5 border-l border-gray-200 text-gray-600 hover:text-red-600 transition-colors flex items-center justify-center shrink-0"
              >
                <svg
                  className="w-5 h-5 fill-none stroke-current"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </form>

            {/* Input bosilganda backend ma'lumotlariga asoslangan Fuse.js modali ochiladi */}
            {isModalOpen && (
              <SeacherModal
                search={search}
                onClose={() => setIsModalOpen(false)}
              />
            )}
          </div>

          <div className="flex items-center gap-3 lg:gap-4 shrink-0">
            <Link
              to="/saralanganlar"
              className="flex items-center gap-1.5 px-3 py-2 text-gray-700 hover:text-red-600 font-medium text-sm transition-colors rounded-xl hover:bg-gray-50"
            >
              <svg
                className="w-5 h-5 stroke-current fill-none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span className="hidden lg:inline">Saralanganlar</span>
            </Link>

            {authStatus === null ? null : authStatus ? (
              <div
                className="relative"
                onMouseEnter={() => setProfilModal(true)}
                onMouseLeave={() => setProfilModal(false)}
              >
                <button className="cursor-pointer w-11 h-11 flex items-center justify-center rounded-full bg-red-50 text-red-600 hover:bg-red-100 hover:scale-105 transition-all duration-200">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="1.8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20 21a8 8 0 00-16 0"
                    />
                    <circle cx="12" cy="8" r="4" />
                  </svg>
                </button>

                {isProfilModal && (
                  <div className="absolute right-0 top-full z-50">
                    <ProfilModal />
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:text-red-600 bg-gray-100 hover:bg-red-50 border border-gray-200 hover:border-red-200 rounded-full transition-all duration-200 active:scale-95"
              >
                <svg
                  className="w-4 h-4 stroke-current"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                  />
                </svg>

                <span>Kirish</span>
              </Link>
            )}

            <Link
              to="/qoshish"
              className="bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold text-sm px-4 lg:px-5 py-2.5 rounded-xl shadow-md shadow-red-600/20 transition-all duration-200 flex items-center gap-1.5"
            >
              <span className="text-lg leading-none">+</span>
              <span>E'lon berish</span>
            </Link>
          </div>
        </div>
      </nav>
      <MobilNav />
    </>
  );
}
