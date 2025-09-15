import { ActionType } from "../constants/action-type";


const initialState = {
    products: [],
}

export function shoppingListReducer(state = initialState, { type, payload }) {

    switch (type) {
        case ActionType.SET_PRODUCT:
            return { ...state, products: payload };
        default:
            return state;
    }

}

export function selectedProductReducer(state = {}, { type, payload }) {

    switch (type) {
        case ActionType.SELECTED_PRODUCT:
            return { ...state, ...payload };

        case ActionType.REMOVE_SELECTED_PRODUCT :
            return {};

        default:
            return state;
    }

}
