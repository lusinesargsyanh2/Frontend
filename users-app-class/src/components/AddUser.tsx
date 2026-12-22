import { useForm, type SubmitHandler } from "react-hook-form"
import type { User } from "../helpers/types"
import { Http } from "../helpers/api"

type UserForm = Omit<User, 'id'>
type Props = {
    onRefetch: () => Promise<void>
}

export const AddUser:React.FC<Props> = ({onRefetch}) => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm<UserForm>()

    const handleRequest: SubmitHandler<UserForm> = (data) => {
        Http
            .post("/employees", data)
            .then(() => {
                onRefetch()
                reset()
            })
    }
    return (
        <div className="w-full max-w-md self-start rounded-2xl border border-gray-700 border-t-4 border-t-indigo-500 bg-gray-800 p-8 shadow-xl shadow-black/30">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-white">Add User</h2>
            <form onSubmit={handleSubmit(handleRequest)} className="space-y-5">
                {errors.name && <p className="text-red-400">{errors.name.message}</p>}
                {errors.surname && <p className="text-red-400">{errors.surname.message}</p>}
                {errors.salary && <p className="text-red-400">{errors.salary.message}</p>}
                <div className="group">
                    <label className="mb-2 block text-sm font-medium capitalize text-gray-400 transition-colors group-focus-within:text-pink-400">name</label>
                    <input
                        {...register("name", { required: "please fill your name" })}
                        className="w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-2.5 text-white outline-none transition hover:border-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                    />
                </div>
                <div className="group">
                    <label className="mb-2 block text-sm font-medium capitalize text-gray-400 transition-colors group-focus-within:text-pink-400">surname</label>
                    <input
                        {...register("surname", { required: "please fill your surname" })}
                        className="w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-2.5 text-white outline-none transition hover:border-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                    />
                </div>
                <div className="group">
                    <label className="mb-2 block text-sm font-medium capitalize text-gray-400 transition-colors group-focus-within:text-pink-400">salary</label>
                    <input
                        {...register("salary", {
                            required: "please fill your salary",
                            pattern: { value: /^[0-9]+$/, message: "salary must be a number" },
                            min: { value: 60000, message: "Salary must be at least 60.000 AMD" },
                            setValueAs: (v) => /^[0-9]+$/.test(v) ? Number(v) : v
                        })}
                        className="w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-2.5 text-white outline-none transition hover:border-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                    />
                </div>
                <div className="pt-2">
                    <button className="w-full cursor-pointer rounded-lg bg-pink-600 px-4 py-2.5 font-semibold capitalize text-white transition hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 active:scale-[0.98]">save</button>
                </div>
            </form>
        </div>
    )
}