import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AlarmClock from './AlarmClock'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AlarmClock />
  </StrictMode>,
)
