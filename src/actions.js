export const ADD_PRODUCT = 'ADD_PRODUCT';
export const REMOVE_PRODUCT = 'REMOVE_PRODUCT';
export const UPDATE_QUANTITY = 'UPDATE_QUANTITY';

export const ADD_USER = 'ADD_USER';
export const REMOVE_USER = 'REMOVE_USER';
export const UPDATE_USER = 'UPDATE_USER';


export const addProduct = (product) => {
  return {
    type: ADD_PRODUCT,
    payload: product
  };
};

export const removeProduct = (id) => {
  return {
    type: REMOVE_PRODUCT,
    payload: id
  };
};

export const updateQuantity = (id, quantity) => {
  return {
    type: UPDATE_QUANTITY,
    payload: { id, quantity }
  };
};

export const addUser = (user) => {
  return {
    type: ADD_USER,
    payload: user
  };
};

export const removeUser = (id) => {
  return {
    type: REMOVE_USER,
    payload: id
  };
};

export const updateUser = (id, data) => {
  return {
    type: UPDATE_USER,
    payload: { id, data }
  };
};