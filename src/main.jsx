import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

src/main.jsx

// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css' // 👈 Ini PENTING untuk styling Tailwind

// // import App from './App.jsx' // 👈 1. Matikan (comment out) import App

// // 2. Ganti, import komponen baru Anda
// //    (Sesuaikan path jika Anda menyimpannya di tempat lain)
// import ProductionCardLayout from './component/BoxDiecutLayout.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     {/* <App /> */} {/* 👈 3. Matikan (comment out) <App /> */}
    
//     <ProductionCardLayout /> {/* 👈 4. Render komponen Anda di sini */}
//   </StrictMode>,
// )