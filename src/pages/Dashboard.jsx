import { useState, useEffect } from "react";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [online, setOnline] = useState(false);
  const [streamTime, setStreamTime] = useState("");
  const [streamLink, setStreamLink] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("streamerhub_current_user")
    );

    if (currentUser) {
      setUser(currentUser);
      setOnline(currentUser.online || false);
      setStreamTime(currentUser.streamTime || "");
      setStreamLink(currentUser.streamLink || "");
    }
  }, []);

  const saveProfile = () => {
    const users =
      JSON.parse(localStorage.getItem("streamerhub_users")) || [];

    const updatedUsers = users.map((u) => {
      if (u.username === user.username) {
        return {
          ...u,
          online,
          streamTime,
          streamLink,
        };
      }
      return u;
    });

    localStorage.setItem(
      "streamerhub_users",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "streamerhub_current_user",
      JSON.stringify({
        ...user,
        online,
        streamTime,
        streamLink,
      })
    );

    alert("اطلاعات ذخیره شد");
  };

  const logout = () => {
    localStorage.removeItem("streamerhub_current_user");
    window.location.reload();
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        در حال بارگذاری...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">
          🎮 داشبورد استریمر
        </h1>

        <p className="text-gray-300 mb-8">
          خوش آمدی {user.username}
        </p>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6">
          <div className="mb-5">
            <label className="block mb-2">
              وضعیت استریم
            </label>

            <button
              onClick={() => setOnline(!online)}
              className={`px-5 py-3 rounded-xl font-bold ${
                online
                  ? "bg-green-600"
                  : "bg-red-600"
              }`}
            >
              {online ? "🟢 آنلاین" : "🔴 آفلاین"}
            </button>
          </div>

          <div className="mb-5">
            <label className="block mb-2">
              زمان شروع استریم
            </label>

            <input
              type="datetime-local"
              value={streamTime}
              onChange={(e) =>
                setStreamTime(e.target.value)
              }
              className="w-full p-3 rounded-xl text-black"
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2">
              لینک استریم
            </label>

            <input
              type="text"
              value={streamLink}
              onChange={(e) =>
                setStreamLink(e.target.value)
              }
              placeholder="https://www.aparat.com/..."
              className="w-full p-3 rounded-xl text-black"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={saveProfile}
              className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-bold"
            >
              ذخیره اطلاعات
            </button>

            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-bold"
            >
              خروج از حساب
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;