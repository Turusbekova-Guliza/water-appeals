import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { ClipboardList, CheckCircle2, Clock } from "lucide-react";
import { API } from "../constants";

const COLORS = ["#0ea5e9", "#6366f1", "#f59e0b", "#10b981", "#f43f5e"];

function countBy(list, key) {
  const result = {};
  list.forEach((item) => {
    result[item[key]] = (result[item[key]] || 0) + 1;
  });
  return Object.entries(result).map(([name, value]) => ({ name, value }));
}

function byDays(list, days = 14) {
  if (list.length === 0) return [];
  const last = list
    .map((a) => a.createdAt)
    .sort()
    .at(-1);
  const end = new Date(last);
  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end);
    d.setDate(end.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    result.push({
      date: key.slice(8, 10) + "." + key.slice(5, 7),
      value: list.filter((a) => a.createdAt === key).length,
    });
  }
  return result;
}

function averageDays(list) {
  const done = list.filter((a) => a.status === "done" && a.resolvedAt);
  if (done.length === 0) return "—";
  const total = done.reduce((sum, a) => {
    return sum + (new Date(a.resolvedAt) - new Date(a.createdAt)) / 86400000;
  }, 0);
  return (total / done.length).toFixed(1) + " дн.";
}

function Card({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-semibold">{title}</h2>
      <div className="h-72">{children}</div>
    </section>
  );
}

function Kpi({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
      >
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    </div>
  );
}

function Analytics() {
  const [appeals, setAppeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/appeals`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setAppeals)
      .catch(() =>
        setError("Не удалось загрузить данные. Запущен ли json-server?"),
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-slate-500">Загрузка...</p>;
  if (error) return <p className="text-rose-600">{error}</p>;

  const total = appeals.length;
  const done = appeals.filter((a) => a.status === "done").length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <div>
      <h1 className="text-2xl font-bold">Аналитика</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">
        Статистика по обращениям граждан
      </p>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Kpi
          icon={ClipboardList}
          label="Всего обращений"
          value={total}
          color="bg-sky-50 text-sky-600"
        />
        <Kpi
          icon={CheckCircle2}
          label="Решено"
          value={`${percent}%`}
          color="bg-emerald-50 text-emerald-600"
        />
        <Kpi
          icon={Clock}
          label="Среднее время решения"
          value={averageDays(appeals)}
          color="bg-amber-50 text-amber-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Обращения по районам">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={countBy(appeals, "district")}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip cursor={{ fill: "#f1f5f9" }} />
              <Bar
                dataKey="value"
                name="Обращений"
                fill="#0ea5e9"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Типы проблем">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={countBy(appeals, "type")}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={3}
              >
                {countBy(appeals, "type").map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Динамика обращений за 14 дней">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={byDays(appeals)}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                name="Обращений"
                stroke="#0284c7"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default Analytics;
