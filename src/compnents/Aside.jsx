import { Link } from "react-router"


function Aside() {
  return (
    <div>
        <ul>
            <li><Link to={"/dashboard"}>dashboard</Link></li>
            <li ><Link  to={"/dashboard/add-product"}>add product</Link></li>
            <li>display products list</li>
            <li>orders</li>
        </ul>
    </div>
  )
}

export default Aside