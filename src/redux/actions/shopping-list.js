import { ActionType } from "../constants/action-type"

export const setProduct = (vlaue) => {
    return {
        type: ActionType.SET_PRODUCT,
        payload: vlaue,
    }
}

export const selectedProduct = (vlaue) => {
    return {
        type: ActionType.SELECTED_PRODUCT,
        payload: vlaue,
    }
}

export const removeSelectedProduct = (vlaue) => {
    return {
        type: ActionType.REMOVE_SELECTED_PRODUCT,
    }
}
