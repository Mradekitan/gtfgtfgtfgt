import Header from "../components/header"
import Product from "../components/Product"


import './App.css'
function Home() {

  const products = [
    {id:1, name: "T-shirt", description: "A comfortable cotton t-shirt", image: '/tee 4.jpeg'},
    {id:2, name: "Glasses", description: "Stylish Glasses", image: '/glass.jpeg'},
    {id:3, name: "Cap", description: "Stylish Black Cap", image: '/cap.jpeg'}
  ]
  
  return (
    <>
   <Header /> 
    {products.map((product) => (
      <Product key={product.id} name={product.name} description={product.description} image={product.image} />
    ))}
  </>
  )
}
export default Home
