import { useDispatch } from "react-redux";
import "./App.css"
import Header from './Header'; // Import the Header component
import Product from "./Product";
import { clearAllItem } from "./redux/slice";
import { Route, Routes } from "react-router";
import CartList from "./CartList";

function App() {

  const dispatch = useDispatch();
  return (
    <>
      <Header />

     <Routes>

     <Route path ="/" element={ <Product/>} ></Route>
    <Route path="/cart" element={ <CartList/> }></Route>

     </Routes>
    
    </>
  );
}

export default App;