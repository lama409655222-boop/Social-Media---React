import axios from "axios";

export async function creatcomment({id,formData}) {
const token = localStorage
    .getItem("Usertoken")
    ?.replace(/^"|"$/g, "")
    .trim();

  const { data } = await axios.post(
    `https://route-posts.routemisr.com/posts/${id}/comments`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data.data;
}