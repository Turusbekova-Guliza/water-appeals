import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import MainLayout from './layouts/MainLayout'
import Login from './pages/Login'
import Home from './pages/Home'
import Appeals from './pages/Appeals'
import AppealDetails from './pages/AppealDetails'
import CreateAppeal from './pages/CreateAppeal'
import Analytics from './pages/Analytics'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/appeals" element={<Appeals />} />
              <Route path="/appeals/:id" element={<AppealDetails />} />

              <Route element={<ProtectedRoute roles={['admin', 'dispatcher']} />}>
                <Route path="/appeals/new" element={<CreateAppeal />} />
                <Route path="/analytics" element={<Analytics />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App