import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Shop from './pages/Shop';
import ShopCategory from './pages/ShopCategory';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Loginsignup from './pages/Loginsignup';
import Hero from './components/Hero/Hero';
import Footer from './components/Footer/Footer';

import men_banner from "./components/Assets/banner_mens.png"
import women_banner from "./components/Assets/banner_women.png"
import kid_banner from "./components/Assets/banner_kids.png"


// Link in video code 
// https://youtu.be/jbfuzcrfjqQ?si=ILqk0R71fXhnGb3h  ?

function App() {
  return (
    <div >

      <BrowserRouter>
   <Navbar/>
      <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/mens' element={<ShopCategory  banner={men_banner}category="men"/>}/>
        <Route path='/womens' element={<ShopCategory banner={women_banner} category="women"/>}/>
        <Route path='/kids' element={<ShopCategory banner={kid_banner} category="kid"/>}/>
<Route path="/product" element={<Product/>}>
<Route path=':productId' element={<Product/>}/>
</Route>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<Loginsignup/>}/>


      </Routes>
      <Footer/>
      
      </BrowserRouter>
   
    </div>
  );
}

export default App;
