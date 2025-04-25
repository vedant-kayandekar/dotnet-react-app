import { ACTION_TYPES } from "../actions/crmCandidate";

const initialState  = {
    list:[],
}

export const crmCandidate = (state=initialState,action) => {
    switch (action.type) {
        case ACTION_TYPES.FETCH_ALL:
            return {
                ...state,
                list: [...action.payload]
            }
          
        default:
            return state;
    }
}