import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Navbercom } from "./Navbercom";


const navItems = [
  {
    name: "Feed",
    to: "/feed",
    // أيقونة صحيفة / تغذية المنشورات
    icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2M9 7h6m-6 4h6m-6 4h4",
  },
  {
    name: "My Posts",
    to: "/mypost",
    // أيقونة تعديل / كتابة منشوراتي
    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  },
  {
    name: "Community",
    to: "/community",
    // أيقونة مجتمع / شبكة
    icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
  },
  {
    name: "Saved",
    to: "/saved",
    // أيقونة حفظ (Bookmark)
    icon: "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z",
  },
];
export default function Layout() {
const { pathname } = useLocation();
const isProfilePage = pathname.startsWith("/profile");
  return (


    <div className="min-h-screen bg-slate-100 text-slate-800  mx-auto">
      <Navbercom></Navbercom>
      {isProfilePage ? (
      <main className="mx-auto w-full max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    ) : (
      <div className="mx-auto w-full px-4 py-6 max-w-7xl">
     <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          
        <aside className="lg:col-span-3 lg:sticky lg:top-20">
  <div className="rounded-2xl bg-white p-3 shadow-sm border border-slate-200/70 space-y-1">
{navItems.map((item) => (
  <NavLink
    key={item.name}
    to={item.to}
    className={({ isActive }) =>
      `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-all ${
        isActive
          ? "bg-blue-50 text-blue-600 font-semibold"
          : "text-slate-600 font-medium hover:bg-slate-50 hover:text-slate-900"
      }`
    }
  >

    <span>{item.name}</span>
  </NavLink>
))}
  </div>
</aside>

          {/* العمود الأوسط: صندوق إنشاء المنشور + المنشورات (<Outlet />) */}
          <main className="lg:col-span-6 ">
            <Outlet />
          </main>

          {/* العمود الأيمن: Suggested Friends */}
          <aside className="lg:col-span-3 lg:sticky lg:top-20">
            <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200/70">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-800">Suggested Friends</h2>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                  5
                </span>
              </div>

              <input
                type="text"
                placeholder="Search friends..."
                className="mb-4 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
              />

              {/*<div className="space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 p-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src="https://via.placeholder.com/40"
                      alt="avatar"
                      className="h-10 w-10 rounded-full object-cover shrink-0"
                    />
                    <div className="truncate">
                      <p className="truncate text-xs font-bold text-slate-800">Alaa Ashraf</p>
                      <p className="truncate text-[11px] text-slate-400">@alaaashraf</p>
                      <div className="mt-1 flex gap-1.5">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                          539 followers
                        </span>
                        <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] text-blue-600">
                          1 mutual
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-100 transition">
                    + Follow
                  </button>
                </div>
              </div>*/}
            </div>
          </aside>

        </div>
      </div>
    )}

    </div>

  
  )
}
