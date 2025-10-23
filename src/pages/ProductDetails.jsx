
import { useLoaderData } from "react-router"

function ProductDetails() {

    const product=useLoaderData()
  return (
    <div><h1>{product.title}</h1></div>
  )
}

export default ProductDetails