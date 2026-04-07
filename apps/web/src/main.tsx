import './styles/app.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'

const target = document.getElementById('app')
if (!target) throw new Error('Mount target #app not found')

createRoot(target).render(
	<StrictMode>
		<App />
	</StrictMode>,
)