export const API = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export const statusLabels = {
  new: 'Новое',
  in_progress: 'В работе',
  done: 'Выполнено',
  rejected: 'Отклонено',
}

export const statusStyles = {
  new: 'bg-sky-50 text-sky-700 ring-sky-600/20',
  in_progress: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  done: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  rejected: 'bg-rose-50 text-rose-700 ring-rose-600/20',
}

export const statusDots = {
  new: 'bg-sky-500',
  in_progress: 'bg-amber-500',
  done: 'bg-emerald-500',
  rejected: 'bg-rose-500',
}

export const districts = ['Центральный', 'Северный', 'Южный', 'Восточный', 'Западный']

export const appealTypes = [
  'Нет воды',
  'Низкое давление',
  'Авария на трубе',
  'Грязная вода',
  'Ошибка в счёте',
]

export const priorityLabels = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}

export const roleLabels = {
  admin: 'Администратор',
  dispatcher: 'Диспетчер',
  executor: 'Исполнитель',
}