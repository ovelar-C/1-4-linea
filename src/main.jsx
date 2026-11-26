import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TableroContext from './context/TableroContext.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TableroContext>
      <App />
    </TableroContext>
  </StrictMode>,
)
