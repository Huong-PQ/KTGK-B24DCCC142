import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import PostCard from "./component/PostCard";
import PostDetail from "./component/PostDetail";
import PostForm from "./component/PostForm";
import PostList from "./component/PostList";
import image from "./assets/react.svg";

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "Công nghệ AI hiện nay",
      author: "Nguyễn Văn A",
      date: "2025-10-23",
      thumbnail: image,
      content: "Trí tuệ nhân tạo đang phát triển mạnh trong nhiều lĩnh vực...",
      category: "Công nghệ",
    },
    {
      id: 2,
      title: "Du lịch Đà Lạt",
      author: "Nguyễn Văn C",
      date: "2025-10-20",
      thumbnail: image,
      content: "Đà Lạt là một thành phố tuyệt đẹp với khí hậu mát mẻ quanh năm...",
      category: "Du lịch",
    },
    {
      id: 3,
      title: "Du lịch Đà Nẵng",
      author: "Nguyễn Văn B",
      date: "2025-10-20",
      thumbnail: image,
      content: "Đà Nẵng là một thành phố biển với thiên nhiên tuyệt đẹp ...",
      category: "Du lịch",
    },
  ]);

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} setPosts={setPosts} />} />
        <Route path="/posts/:id" element={<PostDetail posts={posts} setPosts={setPosts} />} />
        <Route path="/create" element={<PostForm posts={posts} setPosts={setPosts} />} />
        <Route path="/posts/edit/:id" element={<PostForm posts={posts} setPosts={setPosts} />} />
      </Routes>
    </div>
  );
}

export default App;
