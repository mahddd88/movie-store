import { useEffect, useState } from 'react'
import './../style.css'
import './App.css'
import Header from './components/header/Header'
import Main from './components/main/Main'
import MainBorder from './components/border/MainBorder'
import 'swiper/css';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <Header/>
  <MainBorder/>
  <Main/>
    </>
  )
}

export default App
