// actions/ crmCandidate.js
import api from "./api";

export const ACTION_TYPES = {
    CREATE: 'CREATE',
    UPDATE: 'UPDATE',
    DELETE: 'DELETE',
    FETCH_ALL: 'FETCH_ALL',
};

const formatData = (data) => ({
    ...data,
    age: parseInt(data.age ?? 0, 10), // Ensuring age is a number
});

export const fetchAll = () => async (dispatch) => {
    try {
        const response = await api.crmCandidate().fetchAll();
        dispatch({
            type: ACTION_TYPES.FETCH_ALL,
            payload: response.data,
        });
        console.log("Fetched candidates:", response.data);

    } catch (error) {
        console.error("Error fetching candidates:", error.response?.data || error.message);
    }
};

export const create = (data, onSuccess) => async (dispatch) => {
    try {
        const formattedData = formatData(data);
        console.log("Sending Data to API:", formattedData); // Debugging Log
        const response = await api.crmCandidate().create(formattedData);
        dispatch({
            type: ACTION_TYPES.CREATE,
            payload: response.data,
        });
        onSuccess();
        dispatch(fetchAll())
    } catch (error) {
        console.error("Error creating candidate:", error.response?.data || error.message);
    }
};

export const update = (id, data, onSuccess) => async (dispatch) => {
    try {
        const formattedData = formatData(data); // this should include imageSrc
        const response = await api.crmCandidate().update(id, formattedData); // sends JSON
        dispatch({
            type: ACTION_TYPES.UPDATE,
            payload: { id, ...formattedData },
        });
        onSuccess();
    } catch (error) {
        console.error("Error updating candidate:", error.response?.data || error.message);
    }
};


export const Delete = (id, onSuccess) => async (dispatch) => {
    try {
        await api.crmCandidate().delete(id);
        dispatch({
            type: ACTION_TYPES.DELETE,
            payload: id,
        });
        onSuccess();
    } catch (error) {
        console.error("Error deleting candidate:", error.response?.data || error.message);
    }
};