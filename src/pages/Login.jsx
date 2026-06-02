import { useState } from "react";

function Login({ setPage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const users =
      JSON.parse(localStorage.getItem("streamerhub_users")) || [];

    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password
    );

    if (!user) {
      alert("نام کاربری یا رمز عبور اشتباه است");
      return;
    }

    localStorage.setItem(
      "streamerhub_current_user",
      JSON.stringify(user)
    );

    setPage("dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-5">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full max-w-md shadow-2xl">
        <h1 className="text-4xl font-bold text-center text-white mb-2">
          🎮 StreamerHub
        </h1>

        <p className="text-center text-gray-300 mb-8">
          ورود به حساب کاربری
        </p>

        <input
          type="text"
          placeholder="نام کاربری"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 rounded-xl mb-3"
        />

        <input
          type="password"
          placeholder="رمز عبور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded-xl mb-5"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-bold"
        >
          ورود
        </button>
      </div>
    </div>
  );
}

export default Login;