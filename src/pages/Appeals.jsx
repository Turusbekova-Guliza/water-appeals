import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { API as BASE, statusLabels } from '../constants'
import StatusBadge from '../components/StatusBadge'

const API = `${BASE}/appeals`

function Appeals() {
  const [appeals, setAppeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error('Ошибка загрузки')
        return res.json()
      })
      .then(setAppeals)
      .catch(() => setError('Не удалось загрузить данные. Запущен ли json-server?'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = appeals.filter((a) => {
    const text = `${a.applicantName} ${a.address} ${a.type}`.toLowerCase()
    return text.includes(search.toLowerCase()) && (status === '' || a.status === status)
  })

  if (loading) return <p className="text-slate-500">Загрузка...</p>
  if (error) return <p className="text-rose-600">{error}</p>

  return (
    <div>
      <h1 className="text-2xl font-bold">Список обращений</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">Всего: {filtered.length}</p>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск по имени, адресу, типу"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >
          <option value="">Все статусы</option>
          {Object.entries(statusLabels).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          Ничего не найдено
        </div>
      )}

      {/* Таблица для компьютера */}
      {filtered.length > 0 && (
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">№</th>
                <th className="px-5 py-3">Заявитель</th>
                <th className="px-5 py-3">Адрес</th>
                <th className="px-5 py-3">Тип</th>
                <th className="px-5 py-3">Дата</th>
                <th className="px-5 py-3">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <Link to={`/appeals/${a.id}`} className="font-semibold text-brand-600 hover:underline">
                      #{a.id}
                    </Link>
                  </td>
                  <td className="px-5 py-4">{a.applicantName}</td>
                  <td className="px-5 py-4 text-slate-600">{a.address}</td>
                  <td className="px-5 py-4">{a.type}</td>
                  <td className="px-5 py-4 text-slate-500">{a.createdAt}</td>
                  <td className="px-5 py-4"><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Карточки для телефона */}
      <div className="space-y-3 md:hidden">
        {filtered.map((a) => (
          <Link
            key={a.id}
            to={`/appeals/${a.id}`}
            className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-semibold">№ {a.id}</span>
              <StatusBadge status={a.status} />
            </div>
            <p className="text-sm font-medium">{a.type}</p>
            <p className="text-sm text-slate-500">{a.address}</p>
            <p className="mt-1 text-xs text-slate-400">{a.createdAt}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Appeals