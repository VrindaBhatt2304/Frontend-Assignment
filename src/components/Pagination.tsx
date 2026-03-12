interface Props {
  page: number;
  setPage: (p: number) => void;
  total: number;
}

export default function Pagination({ page, setPage, total }: Props) {
  const limit = 9;
  const maxPage = Math.ceil(total / limit);

  return (
    <div className="flex gap-4">

      <button
        className="border px-4 py-2 rounded"
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
      >
        Prev
      </button>

      <span className="flex items-center">
        Page {page} / {maxPage || 1}
      </span>

      <button
        className="border px-4 py-2 rounded"
        onClick={() => setPage(page + 1)}
        disabled={page >= maxPage}
      >
        Next
      </button>

    </div>
  );
}