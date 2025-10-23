
import { Link } from 'react-router'

function Navbar() {
  return (
    <div>
        <ul>
            <li><Link to={"/"}>home</Link></li>
            <li><Link to={"/about"}>about</Link></li>
            <li><Link to={"/products"}>prooducts</Link></li>
        </ul>
    </div>
  )
}

export default Navbar