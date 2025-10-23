import React from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function PostDetail({ posts, setPosts }: any) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p: any) => p.id === Number(id));

  if (!post) return <p>Bài viết không tồn tại</p>;

  const handleDelete = () => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p: any) => p.id !== post.id));
      navigate("/");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>
      <p><b>Tác giả:</b> {post.author}</p>
      <p><b>Ngày đăng:</b> {post.date}</p>
      <img src={post.thumbnail} width="400px" alt={post.title} />
      <p>{post.content}</p>
      <button onClick={() => navigate("/")}> Quay lại</button>{" "}
      <button onClick={() => navigate(`/posts/edit/${post.id}`)}> Chỉnh sửa</button>{" "}
      <button onClick={handleDelete}> Xóa</button>
    </div>
  );
}
