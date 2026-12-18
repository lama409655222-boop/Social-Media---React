import { jwtDecode } from "jwt-decode";

export function getIdUser() {
  const rawToken =
    localStorage.getItem("Usertoken") || localStorage.getItem("userToken");
  const token = rawToken?.replace(/^"|"$/g, "").trim();

  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    return decoded?.id || decoded?._id || decoded?.userId || decoded?.sub || null;
  } catch (error) {
    console.error("Invalid token:", error);
    return null;
  }
}