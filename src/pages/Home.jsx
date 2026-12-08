import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Inbox, Loader, CheckCircle2, XCircle } from 'lucide-react'
import { API, statusLabels } from '../constants'
import StatusBadge from '../components/StatusBadge'

const cards = [
  { key: 'new', icon: Inbox, color: 'bg-sky-50 text-sky-600' },
  { key: 'in_progress', icon: Loader, color: 'bg-amber-50 text-amber-600' },
  { key: 'done', icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600' },
  { key: 'rejected', icon: XCircle, color: 'bg-rose-50 text-rose-600' },
]

function Home() {
  const [appeals, setAppeals] = useState([])

  useEffect(() => {
    fetch(`${API}/appeals`)
      .then((res) => res.json())
      .then(setAppeals)
      .catch(() => {})
  }, [])

  const count = (status) => appeals.filter((a) => a.status === status).length
  const latest = [...appeals].reverse().slice(0, 5)

  return (
    <div>
      <h1 className="text-2xl font-bold">Добро пожаловать</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">
        Сводка по обращениям граждан на сегодня
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ key, icon: Icon, color }) => (
          <div key={key} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-3xl font-bold">{count(key)}</p>
            <p className="text-sm text-slate-500">{statusLabels[key]}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="font-semibold">Последние обращения</h2>
          <Link to="/appeals" className="text-sm font-medium text-brand-600 hover:underline">
            Все обращения
          </Link>
        </div>
        <ul className="divide-y divide-slate-100">
          {latest.map((a) => (
            <li key={a.id}>
              <Link
                to={`/appeals/${a.id}`}
                className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{a.type}</p>
                  <p className="truncate text-xs text-slate-500">{a.address}</p>
                </div>
                <StatusBadge status={a.status} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Home