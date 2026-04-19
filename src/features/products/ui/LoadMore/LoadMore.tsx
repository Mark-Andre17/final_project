import { Alert, CircularProgress, Stack } from '@mui/material';
import { RefObject, useRef } from 'react';
import { useLoadMore } from '../../model/useLoadMore';

export const LoadMore = () => {
	const loadMoreRef = useRef<HTMLDivElement>(null);
	const { isEndOfList, isFetching } = useLoadMore({
		ref: loadMoreRef as RefObject<HTMLDivElement>,
	});

	return (
		<Stack
			ref={loadMoreRef}
			direction='row'
			justifyContent='center'
			alignItems='center'
			sx={{ my: 5 }}>
			{isFetching && <CircularProgress />}
			{isEndOfList && <Alert severity='success'>End of list!</Alert>}
		</Stack>
	);
};
