import { Link, useLoaderData } from "react-router"

function Products() {
    const products=useLoaderData()
  return (
    <div>
        {products.map(prod=><h1 key={prod.id}>
             <Link to={`/products/${prod.id}`}>   {prod.title}</Link>
        </h1>
        )}
    </div>
  )
}

export default Products