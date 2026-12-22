import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/schibsted-grotesk'
import '@fontsource/stix-two-text/400-italic.css'
import '@fontsource/stix-two-text/600-italic.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/figures.css'
import './styles/pages.css'
import { App } from './App'
import { LearningProvider } from './context/LearningProvider'
import { ProfileProvider } from './context/ProfileProvider'
import { ToastProvider } from './context/ToastProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* The course filters are controlled by the URL. As transitions, URL updates
        arrive too late for a controlled input and fast typing loses characters. */}
    <BrowserRouter useTransitions={false}>
      <ProfileProvider>
        <LearningProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </LearningProvider>
      </ProfileProvider>
    </BrowserRouter>
  </StrictMode>,
)
