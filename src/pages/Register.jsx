import { useState } from "react";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [role, setRole] = useState("استریمر");
  const [aparatLink, setAparatLink] = useState("");
  const [phone, setPhone] = useState("");

  const handleRegister = () => {
    if (!username || !password) {
      alert("نام کاربری و رمز عبور را وارد کنید");
      return;
    }

    if (password !== repeatPassword) {
      alert("رمز عبور و تکرار آن یکسان نیست");
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("streamerhub_users")) || [];

    const userExists = users.find(
      (user) => user.username === username
    );

    if (userExists) {
      alert("این نام کاربری قبلاً ثبت شده است");
      return;
    }

    const newUser = {
      username,
      password,
      role,
      aparatLink,
      phone,
      online: false,
      followers: [],
    };

    users.push(newUser);

    localStorage.setItem(
      "streamerhub_users",
      JSON.stringify(users)
    );

    alert("ثبت نام با موفقیت انجام شد");

    setUsername("");
    setPassword("");
    setRepeatPassword("");
    setAparatLink("");
    setPhone("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-5">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full max-w-md shadow-2xl">
        <h1 className="text-4xl font-bold text-center text-white mb-2">
          🎮 StreamerHub
        </h1>

        <p className="text-center text-gray-300 mb-8">
          ثبت نام در جامعه استریمرهای آپارات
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
          className="w-full p-3 rounded-xl mb-3"
        />

        <input
          type="password"
          placeholder="تکرار رمز عبور"
          value={repeatPassword}
          onChange={(e) => setRepeatPassword(e.target.value)}
          className="w-full p-3 rounded-xl mb-3"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-3 rounded-xl mb-3"
        >
          <option>استریمر</option>
          <option>ویور</option>
        </select>

        {role === "استریمر" && (
          <input
            type="text"
            placeholder="لینک پروفایل آپارات"
            value={aparatLink}
            onChange={(e) => setAparatLink(e.target.value)}
            className="w-full p-3 rounded-xl mb-3"
          />
        )}

        <input
          type="tel"
          placeholder="شماره تلفن (اختیاری)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full p-3 rounded-xl mb-3"
        />

        <button
          onClick={handleRegister}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-xl font-bold"
        >
          ثبت نام
        </button>
      </div>
    </div>
  );
}

export default Register;