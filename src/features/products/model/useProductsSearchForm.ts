import { productsActions } from '@/entities/product';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useAppDispatch } from '@/shared/store/utils';
import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const QUERY_SEARCH_PHRASE = 'q';

export interface UseProductsSearchFormParams {
	setProductsSearchFilter: (newFilter: string) => void;
}

export const useProductsSearchForm = () => {
	const dispatch = useAppDispatch();

	const [searchParams, setSearchParams] = useSearchParams();
	const [searchValue, setSearchValue] = useState(
		() => searchParams.get(QUERY_SEARCH_PHRASE) ?? ''
	);

	const optimizedValue = useDebounce(searchValue, 500);

	useEffect(() => {
		dispatch(productsActions.setSearchText(optimizedValue));
	}, [optimizedValue, dispatch]);

	useEffect(() => {
		if (searchValue) {
			searchParams.set(QUERY_SEARCH_PHRASE, searchValue);
		} else {
			searchParams.delete(QUERY_SEARCH_PHRASE);
		}

		setSearchParams(searchParams);
	}, [searchParams, searchValue, setSearchParams]);
	const handleSetSearchValue = useCallback((value: string) => {
		setSearchValue(value);
	}, []);
	return {
		searchValue,
		setSearchValue: handleSetSearchValue,
	};
};
