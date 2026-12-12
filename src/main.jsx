import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import HeartField from './components/HeartField.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeartField />
    <App />
  </StrictMode>
)
