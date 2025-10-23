import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../index.css";
export default function PostForm({ posts, setPosts }: any) {
  const { id } = useParams();
  const navigate = useNavigate();

  const editingPost = posts.find((p: any) => p.id === Number(id));

  const [form, setForm] = useState(
    editingPost || {
      title: "",
      author: "",
      thumbnail: "",
      content: "",
      category: "Khác",
    }
  );

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (form.title.length < 10) return alert("Tiêu đề ít nhất 10 ký tự!");
    if (form.author.length < 3) return alert("Tên tác giả ít nhất 3 ký tự!");
    if (form.content.length < 50) return alert("Nội dung ít nhất 50 ký tự!");

    if (editingPost) {
      const updated = posts.map((p: any) =>
        p.id === editingPost.id ? { ...p, ...form } : p
      );
      setPosts(updated);
      alert("Cập nhật thành công!");
      navigate(`/posts/${editingPost.id}`);
    } else {
      const newPost = {
        ...form,
        id: Date.now(),
        date: new Date().toISOString().split("T")[0],
      };
      setPosts([...posts, newPost]);
      alert("Đăng bài thành công!");
      navigate("/");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      <h2>{editingPost ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>

      <input
        type="text"
        placeholder="Tiêu đề"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      /><br />

      <input
        type="text"
        placeholder="Tác giả"
        value={form.author}
        onChange={(e) => setForm({ ...form, author: e.target.value })}
      /><br />

      <input
        type="text"
        placeholder="URL ảnh"
        value={form.thumbnail}
        onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
      /><br />

      <textarea style={{width:"600px", margin:"10px"}}
        rows={10}
        placeholder="Nội dung bài viết..."
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      /><br />

      <select style={{width:"70px", padding: "10px", borderRadius:"8px"}}
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option>Công nghệ</option>
        <option>Du lịch</option>
        <option>Ẩm thực</option>
        <option>Đời sống</option>
        <option>Khác</option>
      </select><br /><br />

      <button type="submit">
        {editingPost ? "Cập nhật" : "Đăng bài"}
      </button>{" "}
      <button type="button" onClick={() => navigate("/")}>Hủy</button>
    </form>
  );
}
