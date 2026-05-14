import { getAllPosts } from "@/lib/api";
import PostsList from "@/components/PostsList";

export default async function page() {
  const posts = await getAllPosts();
  return (
    <>
      <div className="main-heading">
        <h2 className="heading">Daftar Tulisan</h2>
        <p className="subtitle">Ini adalah halaman utama aplikasi Next.js</p>
      </div>
      <PostsList posts={posts} />
    </>
  );
}
