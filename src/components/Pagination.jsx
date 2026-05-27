export default function Pagination({ page, limit, totalPages, total, onPageChange, onLimitChange }) {
  const safeTotalPages = totalPages || 1;
  return (
    <div className="pagination">
      <div className="page-size">
        Hiển thị:
        <select value={limit} onChange={(e) => onLimitChange(Number(e.target.value))}>
          <option value={3}>3</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
        dòng/trang (Tổng: {total})
      </div>
      <div className="page-nav">
        <button
          className="btn"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >Prev</button>
        <span>Trang {page}/{safeTotalPages}</span>
        <button
          className="btn"
          disabled={page >= safeTotalPages}
          onClick={() => onPageChange(page + 1)}
        >Next</button>
      </div>
    </div>
  );
}
