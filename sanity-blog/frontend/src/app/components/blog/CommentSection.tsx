"use client";
import Image from "next/image";
import { useBlogContext } from "@/context-api/BlogContext";

const CommentSection = ({ articleId }: { articleId: number }) => {
  const { comments } = useBlogContext();
  const commentList = comments.filter((comment) => comment.articleId === articleId);

  return (
    <div className="flex flex-col gap-3 border-b border-gray-200 dark:border-white/20 pb-6">
      <div className="flex items-center gap-3">
        <h4 className="font-semibold text-navyGray dark:text-white">Comments</h4>
        <div className="flex flex-col bg-primary/10 w-fit py-1.5 px-3.5 rounded-md">
          <p className="text-primary font-semibold">{commentList.length}</p>
        </div>
      </div>
      {commentList.length === 0 ? (
        <p className="text-sm text-navyGray dark:text-white/80">No comments yet.</p>
      ) : (
        commentList.map((value) => (
          <div
            key={value.id}
            className={`bg-primary/10 px-6 py-5 rounded-md flex flex-col gap-3 ${value?.reply ? "ml-8" : ""}`}
          >
            <div className="flex items-center gap-4">
              <Image
                src={value.image.asset.url}
                alt="commenter-img"
                width={35}
                height={35}
                className="rounded-full"
              />
              <p className="font-semibold text-navyGray dark:text-white">{value.name}</p>
            </div>
            <p className="text-sm font-normal text-navyGray dark:text-white/80">{value.comment}</p>
            {!value?.reply && (
              <button className="bg-primary w-fit p-1.5 rounded-full cursor-pointer">
                <Image src={'/images/icon/reply-icon.svg'} alt="reply-icon" width={20} height={20} />
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default CommentSection