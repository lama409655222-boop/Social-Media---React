
import { getPost } from './api/getPost';
import Post from '../../components/Post';
import { useQuery } from "@tanstack/react-query";


export default function Mypost({id}) {

      const { data} = useQuery({
        queryKey: ["post", ],
        queryFn: () => getPost(id),
      });
  return (
   <>
 
{data?.posts?.length > 0 ? (
  data.posts.map((post) => <Post key={post._id} post={post} />)
) : (
  <p className="rounded-2xl bg-white p-8 text-center text-sm text-gray-500 shadow-sm my-10">
    No posts yet. Share your first post above.
  </p>
)}
           
   </>
  )
}
