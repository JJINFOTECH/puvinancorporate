import API from "../api"

export const getEnquiry = async () => {
    try {
        const response = await API.get('/enquiry')
        return response
    } catch (error) {
        console.log(error)
    }
}


export const getEnquiryById = async (id) => {
    try {
        const response = await API.get(`/enquiry/${id}`)
        return response
    } catch (error) {
        console.log(error)
    }
}