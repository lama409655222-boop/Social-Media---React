import { useContext,  } from "react";
import { ContextUser } from "../../contextUser/contextUser";
import { postFeed } from "./apis/postfeed";
import Post from "../../components/Post";
import Loading from "../../components/Loading";
import { useQuery } from "@tanstack/react-query";
import CreatePost from "../post/creatpost";

export default function Feed() {
    const { token } = useContext(ContextUser);
const { data, isLoading } = useQuery({
  queryKey: ["feed"],
  queryFn: () => postFeed(token),
  refetchInterval: 10000, 
  refetchOnWindowFocus: false,
  refetchOnMount: false,
});





  return (
    <div className="flex flex-col min-h-screen py-2">
      <div className="flex flex-col flex-1  w-full  mx-auto space-y-4">
        {isLoading && 
          <Loading/>
        }
        <CreatePost/>
        {data?.posts?.length === 0? 
                      <p className="rounded-2xl bg-white p-8 text-center text-sm text-gray-500 shadow-sm">
              No posts yet. Share your first post above.
            </p>
        :data?.posts?.map((post) => (
          <Post key={post._id} post={post} />
        ))}


      </div>
    </div>
  );
}