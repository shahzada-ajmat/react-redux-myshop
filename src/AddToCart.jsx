import { useSelector } from "react-redux";
import { Link } from "react-router";

const AddToCart = () => {

    const cartSelector =useSelector((state)=>state.cart.items);
    console.log(cartSelector.length)

    return (
<> 
            <div className="cart">
               <Link to="/cart" >
                <img src="https://img.icons8.com/material-outlined/24/ffffff/shopping-cart.png" alt="Cart" className="cart-icon" />
                 
                <span className="cart-count" >{cartSelector.length?cartSelector.length:0}</span>
               </Link>
                </div>
           
</>
    )
}

export default AddToCart;