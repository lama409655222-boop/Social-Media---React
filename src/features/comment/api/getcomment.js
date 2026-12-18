import axios from "axios";

export async function getcomment(id) {
const token = localStorage
    .getItem("Usertoken")
    ?.replace(/^"|"$/g, "")
    .trim();

  const { data } = await axios.get(
    `https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data;
}