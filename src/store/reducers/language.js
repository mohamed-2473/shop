const initialState = 'en';

function languageReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return action.payload;
    default:
      return state;
  }
}

export default languageReducer;
