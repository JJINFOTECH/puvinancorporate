import GetInTouch from "@/app/component/Homepage/GetInTouch";
import { RideInBanner } from "@/app/component/Product/RideIn/RideInBanner";
import RideInDescription from "@/app/component/Product/RideIn/RideInDescription";
import Testimonial from "@/app/component/Product/RideIn/Testimonial";
import Footer from "@/app/Footer";
import Navbar from "@/app/Navbar";

export default function RideIn () {
    return (
        <div className="bg-white">
            <Navbar />
            <RideInBanner />
            <RideInDescription />
            <Testimonial />
            <GetInTouch />
            <Footer />
        </div>
    )
}