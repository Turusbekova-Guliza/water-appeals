import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Droplets } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email.trim(), password);
      navigate("/");
    } catch (err) {
      console.error(err.code, err.message);
      if (err.message === "no-profile") {
        setError(
          "Пользователь не найден в системе. Обратитесь к администратору.",
        );
      } else if (err.code?.startsWith("auth/")) {
        setError("Неверный email или пароль");
      } else {
        setError("Сервер данных недоступен. Попробуйте через минуту.");
      }
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-slate-900 p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500">
            <Droplets className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold">Водоканал</span>
        </div>
        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Все обращения граждан <br /> в одном окне
          </h2>
          <p className="mt-4 max-w-md text-slate-400">
            Принимайте, назначайте и контролируйте заявки по водоснабжению
            быстро и без потери информации.
          </p>
        </div>
        <p className="text-sm text-slate-500">Дипломный проект · ПЛИТ №99</p>
      </div>

      <div className="flex items-center justify-center p-6">
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <h1 className="text-2xl font-bold">Вход в систему</h1>
          <p className="mb-6 mt-1 text-sm text-slate-500">
            Введите данные вашей учётной записи
          </p>

          <label className="mb-1.5 block text-sm font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={`${inputClass} mb-4`}
          />

          <label className="mb-1.5 block text-sm font-medium">Пароль</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={`${inputClass} mb-4`}
          />

          {error && (
            <p className="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            className="w-full rounded-lg bg-brand-600 py-2.5 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
          >
            {loading ? "Вход..." : "Войти"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
