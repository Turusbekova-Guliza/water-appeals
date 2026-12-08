import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Droplets,
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  BarChart3,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { roleLabels } from "../constants";

const all = ["admin", "dispatcher", "executor"];
const staff = ["admin", "dispatcher"];

const links = [
  { to: "/", label: "Главная", icon: LayoutDashboard, roles: all },
  { to: "/appeals", label: "Обращения", icon: ClipboardList, roles: all },
  {
    to: "/appeals/new",
    label: "Новое обращение",
    icon: PlusCircle,
    roles: staff,
  },
  { to: "/analytics", label: "Аналитика", icon: BarChart3, roles: staff },
];

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth();
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium leading-tight">{user.name}</p>
          <p className="text-xs text-slate-500">{roleLabels[user.role]}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
          {user.name[0]}
        </div>
        <button
          onClick={logout}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-rose-600"
          aria-label="Выйти"
          title="Выйти"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {links
          .filter((l) => l.roles.includes(user.role))
          .map(({ to, label, icon: Icon }) => ({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-600/30"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {label}
            </NavLink>
          ))}
      </nav>

      <div className="m-3 rounded-xl bg-slate-800 p-4">
        <p className="text-sm font-medium text-white">Дипломный проект</p>
        <p className="mt-1 text-xs text-slate-400">ПЛИТ №99 · Фронтенд</p>
      </div>
    </div>
  );
}

function MainLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Меню для компьютера */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 bg-slate-900 lg:block">
        <SidebarContent />
      </aside>

      {/* Затемнение и выдвижное меню для телефона */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 rounded-lg p-2 text-slate-400 hover:text-white"
          aria-label="Закрыть меню"
        >
          <X className="h-5 w-5" />
        </button>
        <SidebarContent onNavigate={() => setOpen(false)} />
      </aside>

      <div className="lg:pl-64">
        {/* Верхняя панель */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
          <button
            onClick={() => setOpen(true)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Открыть меню"
          >
            <Menu className="h-5 w-5" />
          </button>
          <p className="hidden text-sm text-slate-500 lg:block">
            Управление обращениями граждан
          </p>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium leading-tight">Диспетчер</p>
              <p className="text-xs text-slate-500">dispatcher@example.com</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
              Д
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
