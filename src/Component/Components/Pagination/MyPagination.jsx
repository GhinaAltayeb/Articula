import ReactPaginate from 'react-paginate';
import './MyPagination.css';
import { GrFormNext } from "react-icons/gr";
import { GrFormPrevious } from "react-icons/gr";

const MyPagination = ({ pager, onPageChange }) => {
    const initialPage = pager?.current_page || 0;
    return (
        <ReactPaginate
            className='myPagination'
            forcePage={initialPage}
            pageCount={pager?.total_pages || 1}
            onPageChange={onPageChange}
            marginPagesDisplayed={1}
            pageRangeDisplayed={3}
            containerClassName="pagination"
            pageClassName="page-item"
            pageLinkClassName="page-link"
            activeClassName="active"
            previousLabel={<GrFormPrevious />}
            nextLabel={<GrFormNext />}
            breakLabel="..."
            ariaLabelBuilder={(page) => `Go to page ${page + 1}`}
        />
    );
};

export default MyPagination;