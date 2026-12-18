import axios from "axios";

function getToken() {
  return localStorage
    .getItem("Usertoken")
    ?.replace(/^"|"$/g, "")
    .trim();
}

export async function upDatacomment({ idcomment, body, idpost }) {
  const token = getToken();

  console.log({ idcomment, body, idpost, hasToken: Boolean(token) });

  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${idpost}/comments/${idcomment}`,
    { content: body }, // غيّرها إلى { body } فقط إذا كان الـ API يطلب body تحديداً
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data.data;
}