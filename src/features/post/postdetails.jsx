
import { useNavigate, useParams } from 'react-router-dom'
import { postdetails } from './api/postdetails';
import { useQuery } from '@tanstack/react-query';
import Post from '../../components/Post';

export default function Postdetails() {
        const {id}=useParams()
        const { data} = useQuery({
          queryKey: ["Postdetails", ],
          queryFn: () => postdetails(id),
        });
         const navigate=useNavigate()

  return (
 <>
<button
      type="button"
      onClick={() => navigate("/feed")}
      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition
       hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98] my-5"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 rtl:rotate-180"
        aria-hidden="true"
      >
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </svg>
      <span>Back</span>
    </button>
           <Post key={data?.post._id} post={data?.post} />

 </>
  )
}
