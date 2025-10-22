import { FiHeart } from "react-icons/fi"
import "./Nav.css"
import { AiOutlineUserAdd, AiOutlineShoppingCart } from "react-icons/ai"
function Nav() {
    return (
        <nav>
            <div className="nav-container">
                <input type="text" placeholder="Enter Your Seacrh Shoe" className="search-input" />
            </div>
            <div className="profile container">
                <a href="#">
                    <FiHeart className="nav-icons" />
                </a>
                <a href="#">
                    <AiOutlineShoppingCart className="nav-icons" />

                </a>

                <a href="#">
                    <AiOutlineUserAdd className="nav-icons" />

                </a>
            </div>
        </nav>
    )
}

export default Nav
