const DashboardLoading = () => {
  return (
    <div className="dashboard" data-mode="dark">
      <div className="dash-rail" aria-hidden="true">
        <div className="rail-head"><span className="wordmark">WireframeAI</span></div>
        <div className="rail-nav"><span className="skeleton-line" /></div>
      </div>
      <main className="dash-main">
        <div className="dash-main__inner">
          <div className="skeleton-list" role="status" aria-label="Loading dashboard…">
            {[1, 2, 3].map((row) => (
              <div className="skeleton-row" key={row} aria-hidden="true">
                <span className="skeleton-cap" />
                <span>
                  <span className="skeleton-line" />
                  <span className="skeleton-line" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default DashboardLoading
