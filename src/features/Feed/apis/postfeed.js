import axios from "axios";

export async function postFeed(token) {
  // إزالة أي علامات اقتباس زائدة إن وُجدت
  const cleanToken = token?.replace(/^"|"$/g, "").trim();

  const {data} = await axios.get(
    "https://route-posts.routemisr.com/posts/feed",
    {
      params: {
        only: "following",
        limit: 10,
      },
      headers: {
        Authorization: `Bearer ${cleanToken}`,
      },
    }
  );

  return data.data;
}