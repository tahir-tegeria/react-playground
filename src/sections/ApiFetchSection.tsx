// Explore: Fetching data from an API
// useFetch handles the async lifecycle: loading → data (or error).
// JSONPlaceholder is a free fake REST API — great for practice.

import { useState } from "react";
import { useFetch } from "../hooks";
import Card from "../components/Card/Card";
import Button from "../components/Button/Button";

interface Post {
  id: number;
  title: string;
  body: string;
}

const ApiFetchSection = () => {
  const [postId, setPostId] = useState(1);
  const { data: post, loading, error } = useFetch<Post>(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  return (
    <section>
      <h2>API Fetch</h2>
      <p style={{ color: "#6b7280", fontSize: 14 }}>
        Fetching post #{postId} from JSONPlaceholder. Change the ID to load a different post.
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <Button label="Previous post" onClick={() => setPostId((id) => Math.max(1, id - 1))} variant="secondary" disabled={postId === 1} />
        <Button label="Next post" onClick={() => setPostId((id) => Math.min(100, id + 1))} />
      </div>

      {loading && <p style={{ color: "#6b7280" }}>Loading...</p>}
      {error && <p style={{ color: "#ef4444" }}>Error: {error}</p>}
      {post && !loading && (
        <Card
          title={post.title}
          description={post.body}
          footer={
            <span style={{ fontSize: 12, color: "#9ca3af" }}>Post ID: {post.id}</span>
          }
        />
      )}
    </section>
  );
};

export default ApiFetchSection;
