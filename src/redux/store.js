import { createStore , applyMiddleware} from "redux";
import { thunk } from "redux-thunk";
import { mealsReducer } from "./meals/mealsReducer";



const store = createStore(mealsReducer , applyMiddleware(thunk))



export default store