import axios from 'axios';

const userAPI = axios.create({
  baseURL: 'https://dummyjson.com',
});

export const fetchAllUsers = () => userAPI.get('/users?limit=30');
export const fetchUserById = (id) => userAPI.get(`/users/${id}`);

export default userAPI;