"use client";

import { useRef } from "react";
import { deletePost } from "./actions";

interface DeletePostButtonProps {
  postId: string;
  postTitle: string;
}

export function DeletePostButton({ postId, postTitle }: DeletePostButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="cursor-pointer text-xs text-red-600 underline-offset-4 hover:underline dark:text-red-400"
      >
        Hapus
      </button>

      {/* Modal konfirmasi native HTML tanpa pustaka eksternal */}
      <dialog
        ref={dialogRef}
        className="m-auto max-w-md border border-neutral-300 bg-white p-6 text-neutral-900 backdrop:bg-neutral-950/50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
      >
        <div className="space-y-4">
          <h2 className="text-base font-semibold">Hapus Artikel?</h2>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            Artikel{" "}
            <span className="font-medium text-neutral-900 dark:text-neutral-100">
              &ldquo;{postTitle}&rdquo;
            </span>{" "}
            akan dihapus permanen dari database dan tidak dapat dikembalikan.
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="cursor-pointer border border-neutral-300 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Batal
            </button>

            <form action={deletePost}>
              <input type="hidden" name="id" value={postId} />
              <button
                type="submit"
                className="cursor-pointer border border-red-600 bg-red-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-700"
              >
                Ya, Hapus Permanen
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}
