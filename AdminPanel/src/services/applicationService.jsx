import API from "../api"

export const getApplication = async () => {
    try {
        // debugger
        const response = await API.get('/application')
        return response
    } catch (error) {
        console.log(error);
    }
}


export const getApplicationById = async (applicationId) => {
    try {
        const response = await API.get(`/application/${applicationId}`)
        return response
    } catch (error) {
        console.log(error);
    }
}

export const updateApplicationStatus = (id, status) => {
  return API.put(`/application/status/${id}`, { status });
};