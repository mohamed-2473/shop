const initialState = false;

function productsLoadingReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_PRODUCTS_LOADING':
      return action.payload;
    default:
      return state;
  }
}

export default productsLoadingReducer;
