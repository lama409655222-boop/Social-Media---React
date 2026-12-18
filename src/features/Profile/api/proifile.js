import axios from "axios";

export async function getUserProfile(id) {
  if (!id) {
    throw new Error("User ID is missing");
  }

  const rawToken =
    localStorage.getItem("Usertoken") || localStorage.getItem("userToken");
  const token = rawToken?.replace(/^"|"$/g, "").trim();

  if (!token) {
    throw new Error("No auth token found");
  }

  const { data } = await axios.get(
    `https://route-posts.routemisr.com/users/${id}/profile`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data;
}