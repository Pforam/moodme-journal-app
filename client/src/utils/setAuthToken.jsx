// src/utils/setAuthToken.js
import axios from 'axios';

const setAuthToken = token => {
  if (token) {
    // If a token exists, add it to the global 'x-auth-token' header
    axios.defaults.headers.common['x-auth-token'] = token;
  } else {
    // If no token, delete the header
    delete axios.defaults.headers.common['x-auth-token'];
  }
};

export default setAuthToken;