import { useState } from "react";

function Gallery() {
  const allImages = [
    "https://picsum.photos/300/200?1",
    "https://picsum.photos/300/200?2",
    "https://picsum.photos/300/200?3",
    "https://picsum.photos/300/200?4",
    "https://picsum.photos/300/200?5",
    "https://picsum.photos/300/200?6",
    "https://picsum.photos/300/200?7",
    "https://picsum.photos/300/200?8",
    "https://picsum.photos/300/200?9",
  ];

  const [page, setPage] = useState(1);
  const perPage = 3;

  const start = (page - 1) * perPage;
  const currentImages = allImages.slice(start, start + perPage);

  return (
    <div className="container">
      <h2 className="mb-4">Gallery</h2>

      <div className="row">
        {currentImages.map((img, i) => (
          <div className="col-md-4 mb-3" key={i}>
            <img
              src={img}
              className="img-fluid rounded"
              loading="lazy"
              alt="gallery"
            />
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between mt-3">
        <button
          className="btn btn-secondary"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span>Page {page}</span>

        <button
          className="btn btn-secondary"
          disabled={start + perPage >= allImages.length}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Gallery;
