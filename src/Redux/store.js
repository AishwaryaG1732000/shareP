import { applyMiddleware, combineReducers, legacy_createStore } from "redux";
import thunk  from "redux-thunk";  // correct import for redux-thunk v2+

import { authReducer } from "./Auth/Reducer";

const rootReducer = combineReducers({
  auth: authReducer,
});

export const store = legacy_createStore(rootReducer, applyMiddleware(thunk));
