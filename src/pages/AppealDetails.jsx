import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Phone, MapPin, User, Calendar, Send } from "lucide-react";
import { API, statusLabels, statusDots } from "../constants";
import StatusBadge from "../components/StatusBadge";

const url = (id) => `${API}/appeals/${id}`;

function formatDate(value) {
  const d = new Date(value);
  if (isNaN(d)) return value;
  return d.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-sm font-medium">{value || "—"}</p>
      </div>
    </div>
  );
}

function AppealDetails() {
  const { id } = useParams();
  const [appeal, setAppeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(url(id))
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setAppeal)
      .catch(() => setError("Обращение не найдено или сервер не запущен"))
      .finally(() => setLoading(false));
  }, [id]);

  async function patch(data) {
    setSaving(true);
    try {
      const res = await fetch(url(id), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setAppeal(await res.json());
    } catch {
      alert("Не удалось сохранить изменения");
    } finally {
      setSaving(false);
    }
  }

  function changeStatus(newStatus) {
    if (newStatus === appeal.status) return;
    const history = [
      ...(appeal.history || []),
      { status: newStatus, date: new Date().toISOString(), by: "Диспетчер" },
    ];
    patch({
      status: newStatus,
      history,
      resolvedAt:
        newStatus === "done" ? new Date().toISOString().slice(0, 10) : null,
    });
  }

  function addComment(e) {
    e.preventDefault();
    if (!comment.trim()) return;
    const comments = [
      ...(appeal.comments || []),
      {
        text: comment.trim(),
        author: "Диспетчер",
        date: new Date().toISOString(),
      },
    ];
    patch({ comments }).then(() => setComment(""));
  }

  if (loading) return <p className="text-slate-500">Загрузка...</p>;
  if (error) {
    return (
      <div>
        <p className="mb-4 text-rose-600">{error}</p>
        <Link to="/appeals" className="text-brand-600 hover:underline">
          ← К списку
        </Link>
      </div>
    );
  }

  const timeline = appeal.history?.length
    ? appeal.history
    : [{ status: "new", date: appeal.createdAt, by: "Система" }];
  const comments = appeal.comments || [];

  return (
    <div>
      <Link
        to="/appeals"
        className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" /> К списку обращений
      </Link>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">Обращение #{appeal.id}</h1>
        <StatusBadge status={appeal.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Левая колонка */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-1 font-semibold">{appeal.type}</h2>
            <p className="mb-5 text-sm text-slate-600">
              {appeal.description || "Описание не указано"}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Info
                icon={User}
                label="Заявитель"
                value={appeal.applicantName}
              />
              <Info icon={Phone} label="Телефон" value={appeal.phone} />
              <Info
                icon={MapPin}
                label="Адрес"
                value={`${appeal.address}${appeal.district ? ", " + appeal.district : ""}`}
              />
              <Info
                icon={Calendar}
                label="Дата обращения"
                value={appeal.createdAt}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-semibold">
              Комментарии ({comments.length})
            </h2>

            {comments.length === 0 && (
              <p className="mb-4 text-sm text-slate-400">
                Комментариев пока нет
              </p>
            )}
            <ul className="mb-4 space-y-3">
              {comments.map((c, i) => (
                <li key={i} className="rounded-xl bg-slate-50 p-3">
                  <div className="mb-1 flex justify-between text-xs text-slate-500">
                    <span className="font-medium text-slate-700">
                      {c.author}
                    </span>
                    <span>{formatDate(c.date)}</span>
                  </div>
                  <p className="text-sm">{c.text}</p>
                </li>
              ))}
            </ul>

            <form onSubmit={addComment} className="flex gap-2">
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Написать комментарий..."
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
              <button
                disabled={saving}
                className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Отправить</span>
              </button>
            </form>
          </section>
        </div>

        {/* Правая колонка */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-semibold">Изменить статус</h2>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(statusLabels).map(([key, label]) => (
                <button
                  key={key}
                  disabled={saving || key === appeal.status}
                  onClick={() => changeStatus(key)}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                    key === appeal.status
                      ? "border-brand-500 bg-brand-50 text-brand-700"
                      : "border-slate-200 hover:bg-slate-50"
                  } disabled:cursor-default`}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-semibold">История</h2>
            <ul className="space-y-5 border-l-2 border-slate-100 pl-5">
              {[...timeline].reverse().map((h, i) => (
                <li key={i} className="relative">
                  <span
                    className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full ring-4 ring-white ${statusDots[h.status]}`}
                  />
                  <p className="text-sm font-medium">
                    {statusLabels[h.status]}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDate(h.date)} · {h.by}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AppealDetails;
