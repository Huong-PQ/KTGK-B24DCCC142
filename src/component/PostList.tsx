import React, { useState } from "react";
import { Link } from "react-router-dom";
import PostCard from "./PostCard";

export default function PostList({ posts, setPosts }: any) {
  const [search, setSearch] = useState("");

  const handleDelete = (id: number) => {
    setPosts(posts.filter((p: any) => p.id !== id));
  };

  const filtered = posts.filter((p: any) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tổng số bài viết: {filtered.length}</h2>
      
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        {filtered.map((p: any) => (
          <PostCard key={p.id} post={p} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
