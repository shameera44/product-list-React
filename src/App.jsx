
import './App.css';
import ProductList from "./components/ProductList.jsx"
import Navbar from './components/Navbar.jsx';
import { useState } from 'react';
function App() {

  const [SelectedCategory, setSelectedCategory] = useState("All");

  return (
    <>

      <div>
        <Navbar />
        <select onChange={(e) => setSelectedCategory(e.target.value)} value={SelectedCategory} className='w-50 border-2 m-5 ' >
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Clothes">Clothes</option>
        </select>
        <ProductList SelectedCategory={SelectedCategory} />
      </div>

    </>
  )
}

export default App;
