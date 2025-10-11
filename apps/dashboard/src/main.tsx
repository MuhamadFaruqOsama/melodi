import { createRoot } from 'react-dom/client'
import App from './app'
import '@wiyora/ui/styles/tailwind.css'
import './styles.css'

const root = document.getElementById('root')!
createRoot(root).render(<App />)
