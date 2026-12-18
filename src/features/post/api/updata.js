import axios from "axios";

export async function upDatapost({id,body}) {
  const token = localStorage
    .getItem("Usertoken")
    ?.replace(/^"|"$/g, "")
    .trim();

  const { data } = await axios.put(
`https://route-posts.routemisr.com/posts/${id}`,{body},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data.data;
}