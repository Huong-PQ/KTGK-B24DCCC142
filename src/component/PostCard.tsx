import React from "react";
import { Link } from "react-router-dom";
import "../index.css";
export default function PostCard({ post, onDelete }: any) {
  const shortText =
    post.content.length > 100 ? post.content.slice(0, 100) + "..." : post.content;

  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "20px",
      width: "300px",
     
    }}>
      <img src={post.thumbnail} alt={post.title} width="100%" height="200px" />
      <h3>{post.title}</h3>
      <p><b>Tác giả:</b> {post.author}</p>
      <p><b>Ngày:</b> {post.date}</p>
      <p>{shortText}</p>

      <button style={{margin:20}}><Link to={`/posts/${post.id}`}>Đọc thêm</Link>{" "}</button>
      <button onClick={() => {
        if (confirm("Bạn có chắc muốn xóa bài viết này?")) onDelete(post.id);
      }}>
        Xóa
      </button>
    </div>
  );
}
