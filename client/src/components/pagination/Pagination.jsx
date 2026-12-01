import Pagination from '@mui/material/Pagination';

export default function PaginationComp({
    places,
    setPlaces,
}) {

    const handleChange = (e, page) => {
        let currentPage = places.slice((page - 1) * 6, page * 6);

        setPlaces(currentPage);
    };

    return (
            <div className="flex justify-center mt-10">
                <Pagination count={100} color="primary" size="large" variant="text" shape="rounded" onChange={handleChange} />
        </div>
    );
}