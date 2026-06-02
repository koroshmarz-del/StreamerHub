import { useEffect, useState } from "react";

function Streamers() {
  const [streamers, setStreamers] = useState([]);

  useEffect(() => {
    const users =
      JSON.parse(localStorage.getItem("streamerhub_users")) || [];

    const streamerList = users.filter(
      (user) => user.role === "استریمر"
    );

    setStreamers(streamerList);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          🎮 لیست استریمرها
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          {streamers.map((streamer, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-6"
            >
              <h2 className="text-2xl font-bold">
                {streamer.username}
              </h2>

              <p className="mt-3">
                وضعیت:
                {streamer.online ? (
                  <span className="text-green-400 mr-2">
                    🟢 آنلاین
                  </span>
                ) : (
                  <span className="text-red-400 mr-2">
                    🔴 آفلاین
                  </span>
                )}
              </p>

              {streamer.streamTime && (
                <p className="mt-2">
                  ⏰ زمان استریم:
                  {" "}
                  {streamer.streamTime}
                </p>
              )}

              {streamer.streamLink && (
                <a
                  href={streamer.streamLink}
                  target="_blank"
                  rel="noreferrer"
                  className="block mt-3 bg-purple-600 text-center py-2 rounded-xl"
                >
                  مشاهده استریم
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Streamers;