// actions/ api.js
import axios from "axios";

const baseUrl = "http://localhost:5169/api/crmCandidates/";

export default {
    crmCandidate() {
        return {
            fetchAll: () => axios.get(baseUrl),
            fetchById: (id) => axios.get(`${baseUrl}${id}`),
            create: (newRecord) => axios.post(baseUrl, newRecord), // Removed content-type
            update: (id, updateRecord) => axios.put(`${baseUrl}${id}`, updateRecord), // Removed content-type
            delete: (id) => axios.delete(`${baseUrl}${id}`)
        };
    }
};
