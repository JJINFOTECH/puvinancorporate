import GetInTouch from "@/app/component/Homepage/GetInTouch";
import Footer from "@/app/Footer";
import Navbar from "@/app/Navbar";

export default function ContactUs () {
    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <GetInTouch />
            <Footer />
        </div>
    )
}