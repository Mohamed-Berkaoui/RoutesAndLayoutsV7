import { createBrowserRouter } from "react-router";
import App from "./App";
import About from "./pages/About";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Products from "./pages/Products";
import Dashboard from "./Dashboard";
import DashboardMain from "./adminpages/DashboardMain";
import AddProduct from "./adminpages/AddProduct";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products",
        element: <Products />,
        loader: async function () {
          const res = await fetch("https://fakestoreapi.com/products");
          const json = await res.json();
          return json;
        },
        errorElement: <h1>error</h1>,
      },
      {
        path: "products/:id",
        element: <ProductDetails />,
        loader: async function ({params}) {
          console.log(params)
          const res = await fetch("https://fakestoreapi.com/products/"+params.id);
          const json = await res.json();
          return json;
        },
             errorElement: <h1>error</h1>,
        
      },
      { path: "about", element: <About /> },
    ],
  },
  {
    path:"/dashboard",
    element:<Dashboard/>,
    errorElement:<h1>error</h1>,
    children:[
      {
        index:true,
        element:<DashboardMain/>

      },
      {
        path:"add-product",
        element:<AddProduct/>,
           
      }
    ]  
  },
  {
    path:"*",
    element:<h1>404</h1>
  }
]);

export default router;
