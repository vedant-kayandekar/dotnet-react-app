import api from "./api";

export const ACTION_TYPES = {
    CREATE : 'CREATE',
    UPDATE : 'UPDATE',
    DELETE : 'DELETE',
    FETCH_ALL : 'FETCH_ALL',
}

export const fetchAll = () => dispatch => {
    // get api requets.
    api.crmCandidate().fetchAll()
    .then(
        response => {
            console.log(response);
            dispatch({                           // dispatch jayega reducer kr pass jayega crmCandidate.js mai
                type:ACTION_TYPES.FETCH_ALL,
                payload:response.data,
            })
        }
    )
    .catch(err => console.log(err))
    
}