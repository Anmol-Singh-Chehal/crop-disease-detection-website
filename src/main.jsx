import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from 'next-themes'
import "@fortawesome/fontawesome-free/css/all.min.css";
import { BrowserRouter } from 'react-router-dom'
import { LanguageProvider } from './components/LanguageContext'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <ThemeProvider attribute={"class"} defaultTheme='light'>
            <LanguageProvider>
            <App />
            </LanguageProvider>
        </ThemeProvider>
    </BrowserRouter>
)
