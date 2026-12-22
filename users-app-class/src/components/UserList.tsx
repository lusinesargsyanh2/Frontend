import { useState } from "react";
import type { User } from "../helpers/types";
import { EditUser } from "./EditUser";
import { DeleteUser } from "./DeleteUser";

type Props = {
  users: User[];
  onUpdate: (updatedUser: User) => void;
    onRefetch: () => Promise<void>

};
export const UserList: React.FC<Props> = ({ users, onUpdate, onRefetch }) => {
  const [selectedUser, setSelectedUser] = useState<string>("");
  const [deleteUser, setDeleteUser] = useState<string>("");

  return (
    <div className="mr-8 min-w-0 flex-1">
      <h2 className="text-2xl font-semibold tracking-tight text-white">
        User List
      </h2>
      <p className="mt-1 mb-6 text-sm text-gray-400">Hello World</p>
      <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-2xl border border-gray-700 bg-gray-800 text-left text-sm shadow-xl shadow-black/30">
        <thead className="bg-gray-950/40 text-xs uppercase tracking-wider text-gray-400">
          <tr>
            <th className="px-5 py-4 font-medium">id</th>
            <th className="px-5 py-4 font-medium">name</th>
            <th className="px-5 py-4 font-medium">surname</th>
            <th className="px-5 py-4 font-medium">salary</th>
            <th className="px-5 py-4 font-medium">actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="transition-colors hover:bg-gray-700/50"
            >
              <td className="border-t border-gray-700 px-5 py-4 text-gray-500">
                {user.id}
              </td>
              <td className="border-t border-gray-700 px-5 py-4 font-medium text-white">
                {user.name}
              </td>
              <td className="border-t border-gray-700 px-5 py-4 text-gray-300">
                {user.surname}
              </td>
              <td className="border-t border-gray-700 px-5 py-4 tabular-nums text-gray-300">
                {user.salary} AMD
              </td>
              <td className="border-t border-gray-700 px-5 py-4 whitespace-nowrap">
                <button
                  onClick={() => setDeleteUser(user.id)}
                  className="mr-2 bg-pink-600 hover:bg-pink-700 focus-visible:outline-pink-400 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95"
                >
                  Delete
                </button>
                <button
                  onClick={() => setSelectedUser(user.id)}
                  className="bg-indigo-600 hover:bg-indigo-500 focus-visible:outline-indigo-400 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <EditUser
        user={selectedUser}
        onClose={() => setSelectedUser("")}
        onUpdate={onUpdate}
      />
      <DeleteUser user={deleteUser} onClose={() => setDeleteUser("")} onRefetch={onRefetch} />
    </div>
  );
};
