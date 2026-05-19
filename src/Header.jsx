import { Link } from "react-router";
import AddToCart from "./AddToCart";

// Header.jsx
const Header = () => {
    return (
        <header>
            <div className="logo">MyShop</div>
            <nav>
                <ul>
                    <li> <Link to="/" >Home</Link> </li>
                    
                </ul>
            </nav>
            <AddToCart/>
        </header>
    );
};

export default Header;