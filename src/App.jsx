import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  const currentUser = localStorage.getItem(
    "streamerhub_current_user"
  );

  const [page, setPage] = useState(
    currentUser ? "dashboard" : "register"
  );

  return (
    <>
      {page === "register" && (
        <>
          <Register />

          <div className="fixed bottom-5 left-1/2 -translate-x-1/2">
            <button
              onClick={() => setPage("login")}
              className="bg-blue-600 text-white px-5 py-3 rounded-xl"
            >
              ورود
            </button>
          </div>
        </>
      )}

      {page === "login" && (
        <>
          <Login setPage={setPage} />

          <div className="fixed bottom-5 left-1/2 -translate-x-1/2">
            <button
              onClick={() => setPage("register")}
              className="bg-purple-600 text-white px-5 py-3 rounded-xl"
            >
              ثبت نام
            </button>
          </div>
        </>
      )}

      {page === "dashboard" && <Dashboard />}
    </>
  );
}

export default App;