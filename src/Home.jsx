import { Suspense } from "react"
import Banner from "./components/Banner"
import LatestProducts from "./components/LatestProducts"
import Loading from "./components/Loading"

const productPromise = fetch('http://localhost:3000/latest-products').then(res=>res.json())

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <Suspense fallback={<Loading></Loading>}><LatestProducts productPromise={productPromise}></LatestProducts></Suspense>
    </div>
  )
}

export default Home
