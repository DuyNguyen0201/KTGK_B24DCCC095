import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#282c34" }}>
      <Link to="/" style={{ color: "#fff", marginRight: "15px" }}>
        Trang chủ
      </Link>
      <Link to="/posts/create" style={{ color: "#fff" }}>
        Thêm bài viết
      </Link>
    </nav>
  );
}
