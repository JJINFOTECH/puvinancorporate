import Benefits from "@/app/component/career/Benefits";
import CareerBanner from "@/app/component/career/CareerBanner";
import CareerOpenings from "@/app/component/career/CareerOpenings";
import GetInTouch from "@/app/component/Homepage/GetInTouch";
import Footer from "@/app/Footer";
import Navbar from "@/app/Navbar";

export default function Careers () {
    return(
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <CareerBanner />
        <Benefits />
        <CareerOpenings />
        <GetInTouch />
        <Footer />
      </div>    
    )
}