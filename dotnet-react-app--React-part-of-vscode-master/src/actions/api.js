// actions/api.js
import axios from "axios";

const baseUrl = "http://localhost:5169/api/crmCandidates/";

export default {
    crmCandidate() {
        return {
            fetchAll: () => axios.get(baseUrl),
            fetchById: (id) => axios.get(`${baseUrl}${id}`),
            create: (newRecord) => {
                // Creating a new FormData object to append data
                const formData = new FormData();

                // Append non-image fields to formData
                for (let key in newRecord) {
                    if (newRecord.hasOwnProperty(key) && key !== "imageSrc") {
                        formData.append(key, newRecord[key]);
                    }
                }

                // Append image file (if present)
                if (newRecord.imageSrc) {
                    formData.append("imageSrc", newRecord.imageSrc);
                }

                // Sending POST request with formData and no content type header (axios will automatically handle it)
                return axios.post(baseUrl, formData, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                });
            },
            update: (id, updateRecord) => {
                const formData = new FormData();
                
                for (let key in updateRecord) {
                    if (updateRecord.hasOwnProperty(key) && key !== "imageSrc") {
                        formData.append(key, updateRecord[key]);
                    }
                }

                if (updateRecord.imageSrc) {
                    formData.append("imageSrc", updateRecord.imageSrc);
                }

                return axios.put(`${baseUrl}${id}`, formData, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                });
            },
            delete: (id) => axios.delete(`${baseUrl}${id}`),
        };
    }
};
