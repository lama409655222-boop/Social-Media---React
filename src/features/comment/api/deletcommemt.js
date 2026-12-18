import axios from "axios";

function getToken() {
  return localStorage
    .getItem("Usertoken")
    ?.replace(/^"|"$/g, "")
    .trim();
}

export async function deletcomment({ idPost, idComment }) {
  const token = getToken();

  const { data } = await axios.delete(
    `https://route-posts.routemisr.com/posts/${idPost}/comments/${idComment}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data.data;
}