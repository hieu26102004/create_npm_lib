import { useState } from 'react'
import { Cart } from 'cart-ui-lib';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ maxWidth: 480, margin: '40px auto' }}>
      <h1>Demo Giỏ hàng - cart-ui-lib</h1>
      <Cart />
    </div>
  )
}

export default App
