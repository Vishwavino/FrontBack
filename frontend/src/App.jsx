import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Trainers from "./components/Trainers.jsx"
import Membership from "./components/Membership.jsx"
import Booking from "./components/Booking.jsx"
import AOS from "aos"
import "aos/dist/aos.css"
import Location from "./components/Location"
import Footer from "./components/Footer"
import Reviews from "./components/Reviews"
import Testimonials from "./components/Testimonials"
import Whatsapp from "./components/Whatsapp"
import Contact from "./components/Contact.jsx"

AOS.init(<h2 data-aos="fade-up">Our Trainers</h2>)

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Trainers />
      <Membership />
      <Booking />
      <Location/>
      <Footer/>
      <Reviews/>
      <Testimonials/>
      <Whatsapp/>
      <Contact/>
    </div>
  )
}

export default App