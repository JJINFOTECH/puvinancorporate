import API from "../api"

export const getJobs = async () => {
    try {
        const response =  await API.get('/job')
        return response
    } catch (error) {
        console.log(error);
    }
}


export const createJobPost = async (jobData) => {
    try {
        const response = await API.post('/job/createjob' , jobData)
        return response
    } catch (error) {
        console.log(error);
    }
}


export const updateJobPost = async (jobId , jobData) => {
    try {
        const response = await API.put(`/job/${jobId}` , jobData)
    } catch (error) {
        console.log(error);
    }
}


export const deleteJobPost = async ( jobId ) => {
    try {
        const response = await API.delete(`/job/${jobId}`)
        return response.data
    } catch (error) {
        console.log(error);
    }
}