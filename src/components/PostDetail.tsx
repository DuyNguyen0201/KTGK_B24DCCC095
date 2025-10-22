import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Post } from "../types";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("posts");
    if (stored) {
      const posts: Post[] = JSON.parse(stored);
      const found = posts.find((p) => p.id === Number(id));
      if (found) setPost(found);
    }
  }, [id]);

  if (!post) return <p>Bài viết không tồn tại</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>
      <p>Tác giả: {post.author}</p>
      <p>{post.content}</p>
      <Link to={`/posts/edit/${post.id}`}>Chỉnh sửa</Link>
      <br />
      <Link to="/">Quay lại</Link>
    </div>
  );
}
