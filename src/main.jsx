import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles.css'
import ComponenteUno from './components/ComponenteUno'
import ComponenteDos from './components/ComponenteDos'
import ComponenteTres from './components/ComponenteTres'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='div-principal-index'>
      <ComponenteUno />
      <div className='div-componente-tres'>
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
      </div>
      <ComponenteDos />
    </div>
  </StrictMode>,
)
