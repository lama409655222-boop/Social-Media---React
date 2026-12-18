import axios from "axios";

export async function postdetails(id) {
  const token = localStorage
    .getItem("Usertoken")
    ?.replace(/^"|"$/g, "")
    .trim();

  const { data } = await axios.get(
`https://route-posts.routemisr.com/posts/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data.data;
}