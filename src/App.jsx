import Banner from './components/banner/Banner'
import BannerSlider from './components/bannerSlider/BannerSlider'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'


const App = () => {
  return (
    <div>
      <Navbar/>
      <BannerSlider/>
      <Banner/>
      <Footer/>
    </div>
  )
}

export default App
