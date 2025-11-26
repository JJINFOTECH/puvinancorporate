import API from "@/app/api";


export const getJobs = async () => {
  try {
    const response = await API.get('/job'); 
    return response.data; 
  } catch (error) {
    console.error('Error fetching jobs:', error);
  
    throw error;
  }
};

export const addApplication = async (jobData) => {
  try {
    const response = await API.post('/application/applyforjob', jobData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error submitting application:', error);
    throw error;
  }
};
