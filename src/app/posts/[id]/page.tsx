import { getDetailPost } from "@/lib/api";

interface PageProps {
  params: {
    id: number;
  };
}

export default async function page({ params }: PageProps) {
  const { id } = await params;
  const post = await getDetailPost(id);
  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      <p className="content">{post.body}</p>
    </div>
  );
}
