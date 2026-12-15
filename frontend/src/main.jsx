
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'leaflet/dist/leaflet.css'

// Load Bootstrap styles globally.
import 'bootstrap/dist/css/bootstrap.min.css'

// Load our application's global styles.
import './index.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
