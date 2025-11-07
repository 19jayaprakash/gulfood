import axios from 'axios';

const baseURL = 'https://stu.globalknowledgetech.com:8447';

// Create an Axios instance
const axiospublic = axios.create({
  baseURL: baseURL, // common base URL for all requests
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiospublic;