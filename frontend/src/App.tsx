import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { AuthInitializer } from './components/AuthInitializer'
import { ProtectedRoute } from './components/ProtectedRoute'

function App() {


  return (
    <BrowserRouter>
      <AuthInitializer>
        <Routes>
          {/* Public Routes */}
          
          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>

          </Route>
        </Routes>
      </AuthInitializer>
    </BrowserRouter>
  )
}

export default App
