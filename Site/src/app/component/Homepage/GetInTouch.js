'use client';

import Image from "next/image";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import GetInTouchImg from "../../../../public/getintouchimg.png";
import MobileGetInTouchImg from "../../../../public/getintouchmobile.png";
import LocationImg from "../../../../public/location.png";
import PhoneImg from "../../../../public/phoneimg.png";
import EmailImg from "../../../../public/emailimg.png";
import { createEnquiry } from '@/services/enquiryServices';
import toast, { Toaster } from "react-hot-toast";


// ✅ Yup validation schema
const validationSchema = Yup.object({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  emailId: Yup.string().email("Invalid email").required("Email ID is required"),
  phone: Yup.string()
    .matches(/^\d{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required"),
  message: Yup.string().required("Message is required"),
});

export default function GetInTouch() {
  const handlePhoneClick = (phoneNumber) => {
    window.open(`tel:${phoneNumber}`, '_blank');
  };

  const handleEmailClick = (email) => {
    window.open(`mailto:${email}`, '_blank');
  };

  const handleLocationClick = () => {
    const address = "Chennai";
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
  };

  return (
    <section className="flex justify-center py-10">
       <Toaster position="top-right" reverseOrder={false} />
      <div className="w-full max-w-4xl flex justify-center rounded-2xl overflow-hidden shadow-2xl">
        <div className="md:w-1/2 bg-white p-10">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
            Get In Touch
          </h2>

          <Formik
            initialValues={{
              firstName: '',
              lastName: '',
              emailId: '',
              phone: '',
              message: '',
              pageUrl: 'http://localhost:3000/',
            }}
            validationSchema={validationSchema}
            onSubmit={async (values, { resetForm }) => {
              try {
                await createEnquiry({ ...values, pageUrl: window.location.href });
                toast.success('Enquiry Submitted Succesfully !')
                resetForm();
              } catch (error) {
                toast.error('Failed to submit enquiry. Please try again.');
              }
            }}
          >
            <Form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-500">First Name</label>
                  <Field
                    type="text"
                    name="firstName"
                    className="w-full border-b text-gray-700 border-gray-400 py-2 focus:outline-none"
                  />
                  <ErrorMessage name="firstName" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block text-sm text-gray-500">Last Name</label>
                  <Field
                    type="text"
                    name="lastName"
                    className="w-full border-b text-gray-700 border-gray-400 py-2 focus:outline-none"
                  />
                  <ErrorMessage name="lastName" component="div" className="text-red-500 text-sm mt-1" />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-500">Email ID</label>
                <Field
                  type="email"
                  name="emailId"
                  className="w-full border-b text-gray-700 border-gray-400 py-2 focus:outline-none"
                />
                <ErrorMessage name="emailId" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block text-sm text-gray-500">Contact Number</label>
                <Field
                  type="text"
                  name="phone"
                  className="w-full border-b text-gray-700 border-gray-400 py-2 focus:outline-none"
                />
                <ErrorMessage name="phone" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block text-sm text-gray-500">Message</label>
                <Field
                  as="textarea"
                  name="message"
                  rows="3"
                  className="w-full border-b text-gray-700 border-gray-400 py-2 focus:outline-none"
                />
                <ErrorMessage name="message" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-purple-500 cursor-pointer text-white px-6 py-2 rounded-md shadow-md hover:opacity-90 transition-all"
              >
                Submit
              </button>
            </Form>
          </Formik>
        </div>

        {/* RIGHT SIDE IMAGE PANEL */}
        {/* <div className="md:w-1/2 relative bg-white flex items-start justify-start">
          <div className="absolute inset-0 hidden md:block">
            <Image
              src={GetInTouchImg}
              alt="Get In Touch"
              fill
              className="object-cover rounded-tr-2xl rounded-br-2xl opacity-80"
            />
          </div>

          <div className="absolute inset-0 block md:hidden">
            <Image
              src={MobileGetInTouchImg}
              alt="Get In Touch Mobile"
              fill
              className="object-cover rounded-tr-2xl rounded-br-2xl opacity-80"
            />
          </div>

          <div className="relative z-10 mt-44 ml-[-40px] space-y-0">
            <div className="flex items-center cursor-pointer" onClick={handleLocationClick}>
              <div className="w-20 h-20 rotate-45 flex items-center justify-center">
                <Image src={LocationImg} alt="Location" width={80} height={80} className="-rotate-45" />
              </div>
              <div className="bg-[#3F67AF] text-white rounded-r-full rounded-l-full px-6 py-2 ml-[-10px] w-[240px] text-sm hover:bg-[#2E4F8A] transition-colors">
                Chennai
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-20 h-20 rotate-45 flex items-center justify-center">
                <Image src={PhoneImg} alt="Phone" width={80} height={80} className="-rotate-45" />
              </div>
              <div className="bg-[#3F67AF] text-white rounded-r-full rounded-l-full px-6 py-2 ml-[-10px] w-[240px] text-sm">
                <div className="cursor-pointer hover:underline" onClick={() => handlePhoneClick('+9187546542')}>
                  +9187546542
                </div>
                <div className="cursor-pointer hover:underline" onClick={() => handlePhoneClick('+9198654656')}>
                  +9198654656
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-20 h-20 rotate-45 flex items-center justify-center">
                <Image src={EmailImg} alt="Email" width={80} height={80} className="-rotate-45" />
              </div>
              <div
                className="bg-[#3F67AF] text-white rounded-r-full rounded-l-full px-6 py-2 ml-[-10px] w-[240px] text-sm break-words cursor-pointer hover:underline"
                onClick={() => handleEmailClick('contact@puvinan.com')}
              >
                contact@puvinan.com
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
