import axios from "axios";

export async function Chang({password,newPassword}) {
  const rawToken =
    localStorage.getItem("Usertoken") || localStorage.getItem("userToken");
  const token = rawToken?.replace(/^"|"$/g, "").trim();

  if (!token) {
    throw new Error("No auth token found");
  }

const { data } = await axios.patch(
  "https://route-posts.routemisr.com/users/change-password",
{
  password:password
  ,newPassword:newPassword
},
  {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  }
);

  return data;
}