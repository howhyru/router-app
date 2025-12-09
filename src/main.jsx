import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.jsx'
import RouterBasic from './RouterBasic.jsx'
import CartApp from './cart/CartApp.jsx'

createRoot(document.getElementById('root')).render(
    <CartApp />
)
