import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Post } from "../types";

export default function PostForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    if (id) {
      setMode("edit");
      const stored = localStorage.getItem("posts");
      if (stored) {
        const posts: Post[] = JSON.parse(stored);
        const post = posts.find((p) => p.id === Number(id));
        if (post) {
          setTitle(post.title);
          setContent(post.content);
          setAuthor(post.author);
        }
      }
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content || !author) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const stored = localStorage.getItem("posts");
    const posts: Post[] = stored ? JSON.parse(stored) : [];

    if (mode === "create") {
      const newPost: Post = {
        id: Date.now(),
        title,
        content,
        author,
      };
      posts.push(newPost);
      alert("Thêm bài viết thành công!");
    } else if (mode === "edit" && id) {
      const index = posts.findIndex((p) => p.id === Number(id));
      if (index !== -1) {
        posts[index] = { ...posts[index], title, content, author };
        alert("Cập nhật bài viết thành công!");
      }
    }

    localStorage.setItem("posts", JSON.stringify(posts));
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{mode === "create" ? "Thêm bài viết mới" : "Chỉnh sửa bài viết"}</h2>
      <form onSubmit={handleSubmit}>
        <label>Tiêu đề:</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />

        <label>Tác giả:</label>
        <input value={author} onChange={(e) => setAuthor(e.target.value)} />

        <label>Nội dung:</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} />

        <button type="submit">Lưu</button>
      </form>
    </div>
  );
}
