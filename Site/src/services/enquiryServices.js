import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5000';

export const createEnquiry = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/enquiry/createenquiry`, data);
    return response.data;
  } catch (error) {
    console.error("Enquiry API error:", error?.response || error);
    throw error;
  }
};
