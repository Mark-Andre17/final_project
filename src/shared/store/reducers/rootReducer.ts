import { cartSlice } from '@/entities/cart/model/cart';
import { productsSlice } from '@/entities/product/model/products';
import { userSlice } from '@/entities/user/model/user';
import { authApi } from '@/shared/store/api/authApi';
import { productsApi } from '@/shared/store/api/productsApi';
import { combineReducers } from 'redux';

export const rootReducer = combineReducers({
	[userSlice.name]: userSlice.reducer,
	[cartSlice.name]: cartSlice.reducer,
	[productsSlice.name]: productsSlice.reducer,
	[authApi.reducerPath]: authApi.reducer,
	[productsApi.reducerPath]: productsApi.reducer,
});
