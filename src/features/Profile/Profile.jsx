import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "./api/proifile"; // تأكد من مطابقة اسم الملف لديك
import CreatePost from "../post/creatpost";
import Mypost from "../post/mypost";
import Loading from "../../components/Loading";


export default function Profile() {
  
  const { id } = useParams();
  


  const { data, isPending } = useQuery({
    queryKey: ["profile", ],
    queryFn: () => getUserProfile(id),
  });
  const idUser=JSON.parse(localStorage.getItem("UserData"))._id
  if (isPending) {
    return <Loading></Loading>
  }

  const user = data?.data?.user || data?.user || data?.data || {};

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16">
      <section
        className="overflow-hidden rounded-b-2xl bg-white shadow-sm"
        aria-labelledby="profile-name"
      >
        <div
          id="cover"
          style={
            user.cover ? { backgroundImage: `url(${user.cover})` } : undefined
          }
          className="h-40 bg-gradient-to-r from-blue-600 to-slate-900 bg-cover bg-center sm:h-56"
        />

        <div className="px-5 pb-5 sm:px-8">
          <div className="-mt-14 flex flex-wrap items-end justify-between gap-4 sm:-mt-16">
            <img
              id="avatar"
              src={
                user.photo ||
                user.avatar ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user.name || "User"
                )}`
              }
              alt={user.name || "Avatar"}
              className="h-28 w-28 rounded-full border-4 border-white bg-gray-200 object-cover sm:h-32 sm:w-32"
            />
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-full border border-gray-300 px-5 py-2 text-sm font-semibold hover:bg-gray-50"
              >
                Edit profile
              </button>
            </div>
          </div>

          <div className="mt-4">
            <h1 id="profile-name" className="text-3xl font-bold text-gray-900">
              {user.name || "Unnamed User"}
            </h1>
            {user.username && (
              <p id="username" className="text-sm text-gray-500">
                @{user.username}
              </p>
            )}
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-600">
              {user.dateOfBirth && (
                <li id="birth">
                  Born{" "}
                  {new Date(user.dateOfBirth).toLocaleDateString("en", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "UTC",
                  })}
                </li>
              )}
            </ul>
          </div>

          <dl className="mt-5 flex gap-8 text-sm">
            <div className="rounded-2xl border border-neutral-300 bg-white px-4 py-2 text-center shadow-lg">
              <dt className="text-gray-500">Followers</dt>
              <dd
                id="followersCount"
                className="text-xl font-bold text-gray-900"
              >
                {user.followers?.length ?? user.followersCount ?? 0}
              </dd>
            </div>
            <div className="rounded-2xl border border-neutral-300 bg-white px-4 py-2 text-center shadow-lg">
              <dt className="text-gray-500">Following</dt>
              <dd
                id="followingCount"
                className="text-xl font-bold text-gray-900"
              >
                {user.following?.length ?? user.followingCount ?? 0}
              </dd>
            </div>
            <div className="rounded-2xl border border-neutral-300 bg-white px-4 py-2 text-center shadow-lg">
              <dt className="text-gray-500">Bookmarks</dt>
              <dd
                id="bookmarksCount"
                className="text-xl font-bold text-gray-900"
              >
                {user.bookmarks?.length ?? user.bookmarksCount ?? 0}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div id="posts" className="space-y-4 py-5">
              {idUser===id?<CreatePost/>:""}

        <div id="postList">
          {data?.posts?.length ==0 ?
           (
            <p className="rounded-2xl bg-white p-8 text-center text-sm text-gray-500 shadow-sm">
              No posts yet. Share your first post above.
            </p>
          ): (
           <Mypost id={id}></Mypost>
          ) }

        </div>
      </div>
    </main>
  );
}