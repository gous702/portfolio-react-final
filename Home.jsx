function Home() {
  return (
    <div className="container mt-5 text-center">
      {/* Hero Section */}
      <h1 className="display-4 fw-bold">Shaik Gouse</h1>
      <p className="lead">React Developer | Final Exam Portfolio</p>

      <hr className="my-4" />

      {/* About */}
      <p>
        This portfolio demonstrates my understanding of React fundamentals,
        routing, Redux state management, CRUD operations, and API integration.
      </p>

      {/* Skills */}
      <h4 className="mt-4">Skills</h4>
      <div className="d-flex justify-content-center flex-wrap gap-2 mt-2">
        <span className="badge bg-primary">React</span>
        <span className="badge bg-secondary">JavaScript</span>
        <span className="badge bg-success">Redux</span>
        <span className="badge bg-warning text-dark">CRUD</span>
        <span className="badge bg-info text-dark">React Router</span>
        <span className="badge bg-dark">Bootstrap</span>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-5">
        <a href="/about" className="btn btn-outline-primary me-2">
          About
        </a>
        <a href="/redux" className="btn btn-outline-success me-2">
          Redux
        </a>
        <a href="/crud" className="btn btn-outline-warning me-2">
          CRUD
        </a>
        <a href="/gallery" className="btn btn-outline-info">
          Gallery
        </a>
      </div>
    </div>
  );
}

export default Home;
