import { getLastPosts } from "../lib/api";
import PostsList from "@/components/PostsList";

export default async function Home() {
  const posts = await getLastPosts();
  return (
    <>
      <div className="main-heading">
        <h1 className="heading">Selamat Datang di Next.js!</h1>
        <p className="subtitle">Ini adalah halaman utama aplikasi Next.js</p>
      </div>
      <PostsList posts={posts} />
    </>
  );
}
