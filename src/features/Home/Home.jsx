"use client"; // احذف هذا السطر فقط إذا كنت تستخدم React عادي أو Pages Router

import { useState } from "react";
import Login from "../auth/login/Login";
import Regidter from "../auth/register/Regidter";

export default function Home() {
  const [auth, setAuth] = useState("Login");

  return (
    <div className="min-h-screen flex items-center py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="w-full lg:w-7/12">
            <h1 className="text-5xl font-extrabold text-[#00338d] tracking-tight">
              Route Posts
            </h1>
            <p className="mt-4 text-xl text-slate-900 leading-relaxed max-w-lg">
              Connect with friends and the world around you on Route Posts.
            </p>

            {/* البطاقة البيضاء: About Route Academy */}
            <div className="mt-3 bg-white rounded-2xl p-2 sm:p-8 shadow border border-[#c9d5ff]">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#00338d]">
                ABOUT ROUTE ACADEMY
              </h2>
              <h3 className="mt-1 text-md font-bold text-slate-900">
                Egypt&apos;s Leading IT Training Center Since 2012
              </h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                Route Academy is the premier IT training center in Egypt,
                established in 2012. We specialize in delivering high-quality training courses
                in programming, web development, and application development. We&apos;ve identified
                the unique challenges people may face when learning new technology and made efforts
                to provide strategies to overcome them.
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-[#f2f6ff] border border-blue-100 rounded-xl p-2">
                  <h5 className="text-base font-extrabold text-[#00338d]">2012</h5>
                  <span className="mt-1 inline-block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    FOUNDED
                  </span>
                </div>
                <div className="bg-[#f2f6ff] border border-blue-100 rounded-xl p-2">
                  <h5 className="text-base font-extrabold text-[#00338d]">40K+</h5>
                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    GRADUATES
                  </span>
                </div>
                <div className="bg-[#f2f6ff] border border-blue-100 rounded-xl p-2">
                  <h5 className="text-base font-extrabold text-[#00338d]">50+</h5>
                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    PARTNER COMPANIES
                  </span>
                </div>
                <div className="bg-[#f2f6ff] border border-blue-100 rounded-xl p-2">
                  <h5 className="text-base font-extrabold text-[#00338d]">5</h5>
                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    BRANCHES
                  </span>
                </div>
                <div className="bg-[#f2f6ff] border border-blue-100 rounded-xl p-2">
                  <h5 className="text-base font-extrabold text-[#00338d]">20</h5>
                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    DIPLOMAS AVAILABLE
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-5/12">
            <div className="mt-3 bg-white rounded-2xl p-2 sm:p-8 shadow border border-[#c9d5ff]">
              <div className="bg-[#f1f5f9] rounded-xl p-1 flex items-center mb-4 justify-around">
                <button
                  type="button"
                  onClick={() => setAuth("Login")}
                  className={`w-1/2 text-center rounded-lg py-2 text-md font-bold transition-all ${
                    auth === "Login"
                      ? "bg-white text-[#00338d] shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Login
                </button>

                <button
                  type="button"
                  onClick={() => setAuth("Register")}
                  className={`w-1/2 text-center rounded-lg py-2 text-md font-bold transition-all ${
                    auth === "Register"
                      ? "bg-white text-[#00338d] shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Register
                </button>
              </div>

              {auth === "Login" ? <Login /> : <Regidter />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}