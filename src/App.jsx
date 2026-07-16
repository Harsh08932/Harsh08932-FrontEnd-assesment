
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductHomePage from './pages/ProductHomePage'
import SingleProductPage from './pages/SingleProductPage'
import Layout from './Pages/Layout'
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, 
    errorElement: <h1>404 Not Found</h1>,
    children: [
      { index: true, element: <ProductHomePage /> },
      { path: "product/:id", element: <SingleProductPage /> },
    ],
  },
]);

const  App = () =>  {

  return (
    <>
      <RouterProvider router={router} />  
    </>
  )
}

export default App
