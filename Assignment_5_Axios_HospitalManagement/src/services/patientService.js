import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

// GET API
export const getPatients = () => {
    return axios.get(API_URL);
};

// POST API
export const addPatient = (patient) => {
    return axios.post(API_URL, patient);
};

// DELETE API
export const deletePatient = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};