const Pagination = ({ page, totalPages, setPage }) => {
  return (
    <div className="flex items-center justify-center gap-4 mt-6">
      <button
        onClick={() => setPage((p) => Math.max(p - 1, 1))}
        className="px-4 py-2 border rounded disabled:opacity-40"
        disabled={page === 1}
      >
        Previous
      </button>

      <span className="font-medium">{page} / {totalPages}</span>

      <button
        onClick={() => setPage((p) => p + 1)}
        className="px-4 py-2 border rounded disabled:opacity-40"
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
