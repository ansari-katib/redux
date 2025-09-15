import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/productDetail'

const App = () => {
  return (
    <div className='App'>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<ProductList />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route>404 Not Found !</Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
