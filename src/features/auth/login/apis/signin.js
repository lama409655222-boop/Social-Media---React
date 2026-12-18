import axios from "axios";

export async function signin(userData) {
  const { data } = await axios.post(
    "https://route-posts.routemisr.com/users/signin",
    userData
  );
  return data;
}