import type { NewPostData, SavedPostData } from "./types";

export async function savePost(newPostData: NewPostData) {
  const response = await fetch(import.meta.env.VITE_API_URL_POST, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newPostData),
  });

  if (!response.ok) {
    throw new Error("Error");
  }

  const body = (await response.json()) as unknown;
  assertIsSavedPost(body);

  return { ...newPostData, ...body };
}

function assertIsSavedPost(post: any): asserts post is SavedPostData {
  if (!("id" in post)) {
    throw new Error("post doesn't contain id");
  }
  if (typeof post.id !== "number") {
    throw new Error("id is not a number");
  }
}
