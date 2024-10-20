import ReactDOM, { hydrateRoot } from 'react-dom/client'

import './index.css'
import { disableReactDevTools } from '@fvilers/disable-react-devtools'
import App from './App'

if (import.meta.env.VITE_NODE_ENV === 'production') disableReactDevTools();
document.addEventListener('contextmenu', event => event.preventDefault());
document.addEventListener('keydown', (e) => {
  if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
    e.preventDefault();
  }
});


ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
  <App />
  // </React.StrictMode>,
)

const container = document.getElementById('root')
const reactNode = <App />

hydrateRoot(container, reactNode)
