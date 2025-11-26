'use client';

import Image from "next/image";
// import ProductImg from "../../../../public/productsimg.png";
import RideinImg from "../../../../public/rideinproduct.png";
import SparkplugImg from "../../../../public/sparkplugproduct.png";
import EcomImg from "../../../../public/ecomproduct.png";
import Link from "next/link";

export default function Product() {
  const products = [
    { id: 1, name: "Ridein", description: "In the taxi industry, Puvinan Infotech offers an opportunity for investors to earn over ₹10,00,000 per month by providing call taxi services to the public through RideIn Cabs.", image: RideinImg },
    { id: 2, name: "Ecommerce SAAS", description: "Create and manage your online store easily with secure payments, customizable designs, and real-time analytics to boost your sales.", image: EcomImg },
    { id: 3, name: "Sparkplug SAAS", description: "Simplify operations, automate daily tasks, and manage your entire business from one smart, user-friendly dashboard.", image: SparkplugImg },
    // { id: 4, name: "Product 1", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.", image: ProductImg },
    // { id: 5, name: "Product 1", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.", image: ProductImg },
    // { id: 6, name: "Product 1", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.", image: ProductImg },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 bg-blue-50">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Our Products
        </h2>
        <div className="w-28 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
      </div>
      <section className="bg-gray-50  ">
        <div className="container mx-auto text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white shadow-md rounded-2xl overflow-hidden p-4"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={360}
                  height={240}
                  className="rounded-t-2xl"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {product.description}
                  </p>
                </div>
                <button className="bg-blue-600 rounded-md text-white p-3 cursor-pointer">
                  <Link href="/pages/ridein" >
                    Know More
                  </Link>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
