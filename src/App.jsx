
import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

import Home from './pages/Home'
import TemuCaseStudy from './pages/TemuCaseStudy'

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/projects/temu-redesign"
          element={<TemuCaseStudy />}
        />
      </Routes>

      <Footer />

      <BackToTop />
    </>
  )
}

export default App
