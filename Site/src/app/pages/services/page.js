import Navbar from "@/app/Navbar";
import Footer from "@/app/Footer";
import ServiceBanner from "@/app/component/services/ServiceBanner";
import Product from "@/app/component/Homepage/Product";
import CustomerReviews from "@/app/component/services/CustomerReviews";
import GetInTouch from "@/app/component/Homepage/GetInTouch";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <ServiceBanner />
      <Product />
      <CustomerReviews />
      <GetInTouch />
      <Footer />
    </div>
  );
}
