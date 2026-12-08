import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { API, districts, appealTypes, priorityLabels } from '../constants'

const initialForm = {
  applicantName: '',
  phone: '+996 ',
  address: '',
  district: '',
  type: '',
  priority: 'medium',
  description: '',
}

function validate(form) {
  const errors = {}
  if (form.applicantName.trim().length < 3) errors.applicantName = 'Введите имя (минимум 3 символа)'
  const digits = form.phone.replace(/\D/g, '')
  if (!(digits.length === 12 && digits.startsWith('996'))) {
    errors.phone = 'Формат: +996 555 123456'
  }
  if (form.address.trim().length < 5) errors.address = 'Укажите адрес'
  if (!form.district) errors.district = 'Выберите район'
  if (!form.type) errors.type = 'Выберите тип проблемы'
  if (form.description.trim().length < 10) errors.description = 'Опишите проблему (минимум 10 символов)'
  return errors
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  )
}

const inputClass = (error) =>
  `w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 ${
    error
      ? 'border-rose-400 focus:ring-rose-100'
      : 'border-slate-200 focus:border-brand-500 focus:ring-brand-100'
  }`

function CreateAppeal() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [serverError, setServerError] = useState('')

  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const now = new Date().toISOString()
    const appeal = {
      ...form,
      applicantName: form.applicantName.trim(),
      address: form.address.trim(),
      description: form.description.trim(),
      status: 'new',
      assigneeId: null,
      createdAt: now.slice(0, 10),
      history: [{ status: 'new', date: now, by: 'Диспетчер' }],
      comments: [],
    }

    setSaving(true)
    setServerError('')
    try {
      const res = await fetch(`${API}/appeals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appeal),
      })
      if (!res.ok) throw new Error()
      const created = await res.json()
      navigate(`/appeals/${created.id}`)
    } catch {
      setServerError('Не удалось сохранить. Запущен ли json-server?')
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/appeals" className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> К списку обращений
      </Link>

      <h1 className="text-2xl font-bold">Новое обращение</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">Внесите данные звонка или заявления гражданина</p>

      <form onSubmit={handleSubmit} noValidate className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Имя заявителя" error={errors.applicantName}>
            <input value={form.applicantName} onChange={set('applicantName')} placeholder="Асанов Бакыт" className={inputClass(errors.applicantName)} />
          </Field>
          <Field label="Телефон" error={errors.phone}>
            <input value={form.phone} onChange={set('phone')} className={inputClass(errors.phone)} />
          </Field>
          <Field label="Адрес" error={errors.address}>
            <input value={form.address} onChange={set('address')} placeholder="ул. Ленина, 15" className={inputClass(errors.address)} />
          </Field>
          <Field label="Район" error={errors.district}>
            <select value={form.district} onChange={set('district')} className={inputClass(errors.district)}>
              <option value="">Выберите район</option>
              {districts.map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Тип проблемы" error={errors.type}>
            <select value={form.type} onChange={set('type')} className={inputClass(errors.type)}>
              <option value="">Выберите тип</option>
              {appealTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Приоритет">
            <select value={form.priority} onChange={set('priority')} className={inputClass()}>
              {Object.entries(priorityLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Описание проблемы" error={errors.description}>
          <textarea rows={4} value={form.description} onChange={set('description')} placeholder="Опишите, что произошло" className={inputClass(errors.description)} />
        </Field>

        {serverError && <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{serverError}</p>}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link to="/appeals" className="rounded-lg border border-slate-200 px-5 py-2.5 text-center text-sm font-medium hover:bg-slate-50">
            Отмена
          </Link>
          <button disabled={saving} className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50">
            {saving ? 'Сохранение...' : 'Создать обращение'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateAppeal