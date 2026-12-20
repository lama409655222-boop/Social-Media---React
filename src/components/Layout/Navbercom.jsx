import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
} from "flowbite-react";
import { useQueryClient } from "@tanstack/react-query";
import { useContext, useMemo } from "react";
import logo from "../../assets/route.png";

import { getIdUser } from "../../utiltiy/getid";
import { ContextUser } from "../../contextUser/contextUser";

function parseUserSafe(rawUser) {
  if (!rawUser) return null;
  if (typeof rawUser === "object") return rawUser;
  try {
    return JSON.parse(rawUser);
  } catch {
    return null;
  }
}

const Icon = ({ children, className = "h-4 w-4 shrink-0" }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ICONS = {
  feed: (
    <>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V19a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </>
  ),
  profile: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </>
  ),
  notifications: (
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  ),
  menu: (
    <>
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </>
  ),
};

export function Navbercom({ unreadCount = 7 }) {
  const { user, setUser, setToken } = useContext(ContextUser);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const userinfo = useMemo(() => parseUserSafe(user), [user]);
  const id =
    userinfo?._id || userinfo?.id || userinfo?.user?._id || getIdUser() || null;

  const navItems = [
    { name: "Feed", to: "/feed", icon: ICONS.feed },
    {
      name: "Profile",
      to: id ? `/profile/${id}` : "/feed",
      icon: ICONS.profile,
    },
    {
      name: "Notifications",
      to: "/notifications",
      icon: ICONS.notifications,
      badge: unreadCount,
    },
  ];

  const handleSignOut = () => {
    localStorage.removeItem("Usertoken");
    localStorage.removeItem("userToken");
    localStorage.removeItem("UserData");
    queryClient.clear();
    setToken(null);
    setUser(null);
    navigate("/");
  };

  const avatarSrc =
    userinfo?.photo ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      userinfo?.name || "User"
    )}`;

  return (
    <div className="sticky top-0 z-50 border-b border-slate-200/80 bg-white px-4 py-2 sm:px-8">
    <Navbar
      fluid
      className="max-w-7xl mx-auto"
    >
      <NavbarBrand as={Link} to="/feed" className="gap-2.5">
        <img
          src={logo}
          className="h-9 w-9 rounded-xl object-cover"
          alt="Route Posts Logo"
        />
        <span className="self-center whitespace-nowrap text-lg font-extrabold tracking-tight text-slate-900">
          Route Posts
        </span>
      </NavbarBrand>

      <div className="flex items-center gap-2 md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <div className="flex cursor-pointer items-center gap-2.5 rounded-full border border-slate-200/90 bg-white py-1 pl-1.5 pr-3 shadow-2xs transition hover:bg-slate-50">
              <Avatar
                alt="User settings"
                img={avatarSrc}
                rounded
                size="xs"
                className="object-cover"
              />
              <span className="hidden text-xs font-semibold text-slate-800 sm:inline">
                {userinfo?.name || "User"}
              </span>
              <Icon className="h-3.5 w-3.5 text-slate-500">{ICONS.menu}</Icon>
            </div>
          }
        >
          <DropdownItem onClick={() => id && navigate(`/profile/${id}`)}>
            Profile
          </DropdownItem>
          <DropdownItem onClick={() => navigate("/settings")}>
            Settings
          </DropdownItem>
          <DropdownDivider />
          <DropdownItem className="text-red-600" onClick={handleSignOut}>
            Sign out
          </DropdownItem>
        </Dropdown>

        <NavbarToggle />
      </div>

      <NavbarCollapse className="md:order-1">
        <div className="mt-2 flex flex-col gap-1 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-1 md:mt-0 md:flex-row md:items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                `relative flex items-center gap-2 rounded-xl px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-blue-50/80 text-blue-600 border border-blue-200/70 shadow-2xs"
                    : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                }`
              }
            >
              <Icon className="h-4 w-4">{item.icon}</Icon>
              <span>{item.name}</span>
              {item.badge > 0 && (
                <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold leading-none text-white">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </NavbarCollapse>
    </Navbar>
    
</div>
  );
}