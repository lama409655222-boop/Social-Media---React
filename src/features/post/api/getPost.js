import axios from "axios";

export async function getPost(id) {
  const token = localStorage
    .getItem("Usertoken")
    ?.replace(/^"|"$/g, "")
    .trim();

  const { data } = await axios.get(
`https://route-posts.routemisr.com/users/${id}/posts`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data.data;
}