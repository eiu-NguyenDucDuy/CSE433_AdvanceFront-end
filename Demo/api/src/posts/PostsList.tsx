import type { PostData } from "./types";

type Props = {
  posts: PostData[];
};

export async function fetchPostById(id: string) {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/${id}`);
  if (!response.ok) throw new Error("Could not fetch post");
  return response.json();
}

export async function updatePost(id: string, data: PostData) {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function deletePost(id: string) {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Delete operation failed");
  return id;
}

const handleDelete = (id: string) => {
  const confirmed = window.confirm("Are you sure you want to delete this?");
  if (confirmed) {
    executeDelete(id);
  }
};

export default function PostsList({ posts }: Props) {
  return (
    <ul className="list-none">
      {posts.map((post) => (
        <li key={post.id} className="border-b" py-4>
          <h3 className="text-slate-900 font-bold">{post.title}</h3>
          <p className="text-slate-900">{post.description}</p>
        </li>
      ))}
    </ul>
  );
}
