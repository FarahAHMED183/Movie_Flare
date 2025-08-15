import { combineReducers } from "redux";
import favReducer from "./favReducer";
import themeReducer from "./themeReducer";

const rootReducer = combineReducers({
    favorites : favReducer,
    theme: themeReducer,
});

export default rootReducer;