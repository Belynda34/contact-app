// import axios from "axios";

// export default axios.create({
//   baseURL: "http://localhost:3006/",
// });

// src/api/contact.js

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3006/", // your json-server port
});

// API functions
export const fetchContacts = () => api.get("/contacts");
export const addContactAPI = (contact) => api.post("/contacts", contact);
export const updateContactAPI = (contact) => api.put(`/contacts/${contact.id}`, contact);
export const deleteContactAPI = (id) => api.delete(`/contacts/${id}`);

export default api;
