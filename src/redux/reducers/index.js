import { combineReducers } from 'redux';
import { shoppingListReducer, selectedProductReducer } from './shopping-list';


export const reducer = combineReducers({
    allProducts: shoppingListReducer,
    singleProduct: selectedProductReducer,
})

