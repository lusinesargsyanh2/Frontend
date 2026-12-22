import { useForm } from "react-hook-form";
import Modal from "react-modal";
import type { User } from "../helpers/types";
import { useEffect } from "react";
import { Http } from "../helpers/api";

type Props = {
  user: string;
  onClose: () => void;
  onRefetch: () => Promise<void>;
};
export const DeleteUser: React.FC<Props> = ({ user, onClose, onRefetch }) => {
  const deleteUser = async () => {
    try {
      await Http.delete(`/employees/${user}`);
      onClose();
      await onRefetch();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };
  return (
    <div>
      <Modal
        isOpen={user === "" ? false : true}
        onRequestClose={onClose}
        overlayClassName="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 p-4 backdrop-blur-sm"
        className="relative w-full max-w-lg rounded-2xl border border-indigo-500/30 bg-linear-to-br from-indigo-950 via-gray-900 to-pink-950 p-8 text-white shadow-2xl shadow-indigo-950 outline-none"
      >
        <button
          onClick={onClose}
          type="button"
          aria-label="Close"
          className="absolute top-4 right-4 flex size-8 cursor-pointer items-center justify-center rounded-lg text-xl leading-none text-gray-400 transition hover:bg-pink-600 hover:text-white focus-visible:outline-2 focus-visible:outline-pink-400 active:scale-95"
        >
          &times;
        </button>
        <h1 className="bg-linear-to-r from-indigo-400 to-pink-400 bg-clip-text pr-8 text-2xl font-semibold tracking-tight text-transparent">
          Delete User {user}
        </h1>
        <p className="mt-2 text-sm text-gray-400">
          Are you sure you want to delete this user?
        </p>
        <div className="flex justify-end">
          <button
            onClick={deleteUser}
            className="mt-4 rounded-lg bg-pink-600 px-4 py-2.5 font-semibold capitalize text-white transition hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 active:scale-[0.98]"
          >
            Delete
          </button>
          <button
            onClick={onClose}
            className="mt-4 rounded-lg bg-gray-600 px-4 py-2.5 font-semibold capitalize text-white transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 active:scale-[0.98] ml-2"
          >
            Cancel
          </button>
        </div>
      </Modal>
    </div>
  );
};
