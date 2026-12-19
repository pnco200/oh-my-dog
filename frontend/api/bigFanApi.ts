import axios from 'axios';

const bigFanApi = axios.create({
    baseURL: process.env.NEXT_PUBLIC_SERVICE_URL
});

export default bigFanApi;