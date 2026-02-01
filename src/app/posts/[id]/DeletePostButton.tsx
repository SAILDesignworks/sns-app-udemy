"use client";

import { deletePost } from "@/actions/post";

export default function DeletePostButton({ postId }: { postId: number }) {
  const handleDelete = async () => {
    if (confirm("本当にこの投稿を削除しますか？")) {
      await deletePost(postId);
    }
  };
  return (
    <button className="btn-danger" onClick={handleDelete}>
      削除
    </button>
  );
}
