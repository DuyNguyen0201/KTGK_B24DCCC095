import { useEffect, useState } from "react";
import PostCard from "./PostCard";
import { Post } from "../types";

export default function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("posts");
    if (stored) setPosts(JSON.parse(stored));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách bài viết</h2>
      {posts.length === 0 ? (
        <p>Chưa có bài viết nào</p>
      ) : (
        posts.map((p) => <PostCard key={p.id} post={p} />)
      )}
    </div>
  );
}
