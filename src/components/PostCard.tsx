import { Link } from "react-router-dom";
import { Post } from "../types";

type Props = {
  post: Post;
};

export default function PostCard({ post }: Props) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px",
        marginBottom: "10px",
      }}
    >
      <h3>{post.title}</h3>
      <p>Tác giả: {post.author}</p>
      <Link to={`/posts/${post.id}`}>Xem chi tiết</Link>
    </div>
  );
}
