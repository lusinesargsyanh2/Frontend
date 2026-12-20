import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function AddUser({ onUserAdded }) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: { name: "", email: "", age: "", city: "" },
  });

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:3001/users", data);
      onUserAdded(res.data); // res.data is the new user, with its id
      setError("");
      reset();
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
      }, 1000);
    } catch (err) {
      console.log(err.message);

      setError("Could not add user");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Add User</h3>

      {success && <p className="text-success">User successfully added!</p>}
      <div>
        <label htmlFor="name" className="d-block text-start">
          Name
        </label>
        <input
          id="name"
          type="text"
          className="form-control"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Minimum 2 characters required",
            },
          })}
        />
        {errors.name && (
          <p role="alert" className="error text-danger">
            {errors.name.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="email" className="d-block text-start">
          Email
        </label>
        <input
          id="email"
          type="text"
          className="form-control"
          aria-invalid={errors.email ? "true" : "false"}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email",
            },
            validate: async (value) => {
              const email = value.trim().toLowerCase();

              const response = await axios.get(
                `http://localhost:3001/users?email=${encodeURIComponent(email)}`,
              );

              return (
                response.data.length === 0 || "This email is already registered"
              );
            },
          })}
        />
        {errors.email && (
          <p role="alert" className="error text-danger">
            {errors.email.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="age" className="d-block text-start">
          Age
        </label>
        <input
          id="age"
          type="number"
          className="form-control"
          {...register("age", {
            required: "Age is required",
            min: {
              value: 18,
              message: "age must be betweet 18 and 100",
            },
            max: {
              value: 100,
              message: "age must be betweet 18 and 100",
            },
          })}
        />
        {errors.age && (
          <p role="alert" className="error text-danger">
            {errors.age.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="city" className="d-block text-start">
          City
        </label>
        <input
          id="city"
          type="text"
          className="form-control"
          {...register("city", {
            required: "City is required",
            minLength: {
              value: 2,
              message: "Minimum 2 characters required",
            },
          })}
        />
        {errors.city && (
          <p role="alert" className="error text-danger">
            {errors.city.message}
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-success mt-3 mb-5">
        Submit
      </button>
    </form>
  );
}
