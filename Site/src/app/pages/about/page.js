import AboutUsBanner from "@/app/component/aboutus/AboutUsBanner";
import DevelopmentApproach from "@/app/component/aboutus/DevelopmentApproach";
import OurStory from "@/app/component/aboutus/OurStory";
import GetInTouch from "@/app/component/Homepage/GetInTouch";
import Footer from "@/app/Footer";
import Navbar from "@/app/Navbar";

export default function About() {
    return (
        <div className="min-h-screen bg-gray-100">
        <Navbar />
        <AboutUsBanner/>
        <OurStory />
        <DevelopmentApproach />
        <GetInTouch />
        <Footer />       
        </div>
    )
}