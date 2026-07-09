import { useState } from "react";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    alert("Registration Successful!");

    console.log(user);

    setUser({
      name: "",
      email: "",
      phone: "",
      password: "",
    });
  }

  return (
    <div className="min-h-screen bg-green-50 flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-10 w-[450px]"
      >

        <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
          Register
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={user.name}
          onChange={handleChange}
          className="border w-full p-3 rounded-lg mb-4"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          className="border w-full p-3 rounded-lg mb-4"
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={user.phone}
          onChange={handleChange}
          className="border w-full p-3 rounded-lg mb-4"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
          className="border w-full p-3 rounded-lg mb-6"
          required
        />

        <button
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl"
        >
          Register
        </button>

      </form>
    </div>
  );
}

export default Register;