



const initialState = {
    loading : false,
    error : null,
    meals : [],
    details: null
}



export const mealsReducer = (state = initialState , action) => {
    switch (action.type) {
        case "FETCH_MEALS_REQUEST":
            return {
                ...state , loading : true
            }

        case "FETCH_MEALS_SUCCESS":
            return {
                ...state ,
                loading : false,
                meals : action.payload
            }   

        case "FETCH_MEALS_FAILURE":
            return {
                ...state,
                loading : false,
                error : action.payload
            } 
            
        case "FETCH_MEALS_DETAILS_REQUEST":
            return {
                ...state, loading: true

            }
        case "FETCH_MEALS_DETAILS_SUCCESS":
            return {
                ...state, loading: false,
                details: action.payload

            }

           case "FETCH_MEALS_DETAILS_FAILURE":
            return {
                ...state, loading: false,
                error: action.payload

            }


        
        default:
            return state;
    }
}


// Action Object : {type , payload}