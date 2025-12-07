import { createStore, combineReducers } from 'redux';
import { composeWithDevTools } from '@redux-devtools/extension';
import languageReducer from './reducers/language';
import productsLoadingReducer from './reducers/productsLoading';

const rootReducer = combineReducers({
  language: languageReducer,
  productsLoading: productsLoadingReducer,
});

const store = createStore(rootReducer, composeWithDevTools());

export default store;