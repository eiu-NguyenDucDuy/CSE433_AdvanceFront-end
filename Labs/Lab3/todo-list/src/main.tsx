import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TodoPage from './GUI/Pages/TodoPage'
// import './index.css'
// import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    <TodoPage />
  </StrictMode>,
)
