import axios from "axios";
import { fetchAll } from "./crmCandidate";

const baseUrl = "http://localhost:5169/api/";

export default {
    crmCandidate(url=baseUrl+"crmCandidates/"){
        return{
            fetchAll :() =>axios.get(url),
            fectById : id => axios.get(url + id),
            create : newRecord => axios.post(url.newRecord),
            update : (id, updateRecord) => axios.put(url + id, updateRecord),
            delete : id => axios.delete(url + id)
        }
    }
}