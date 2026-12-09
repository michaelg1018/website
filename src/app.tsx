import Panel from "./components/Panel";
import ProjectList from "./components/ProjectList";
import NowPlaying from "./components/NowPlaying";

export default function App() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>Michael Garza</h1>
      </header>

      <div className="dashboard">
        <Panel title="About" className="area-about">
          <p>Bio Text.</p>
          <p className="muted">
            <strong>Languages:</strong> Python, Java, C, SQL, Swift.
          </p>
          <p className="muted">
            <strong>Frameworks and tools:</strong> Flask, PostgreSQL, Docker,
            Kubernetes, Git.
          </p>
          <p className="muted">
            <strong>ML & Data:</strong> PostgreSQL, MySQL, Firebase/Firestore, NumPy, pandas, scikit-learn.
          </p>
          <p className="links">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/michaelg1018"
            >
              GitHub
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://linkedin.com/in/michaelg1018"
            >
              LinkedIn
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://instagram.com/michael.g1018"
            >
              Instagram
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.discogs.com/user/m1chhaelll"
            >
              Discogs
            </a>
          </p>
        </Panel>

        <Panel title="Projects" status="5 listed" className="area-projects">
          <ProjectList />
        </Panel>

        <Panel title="Now playing" status="Live" className="area-playing">
          <NowPlaying />
        </Panel>

        <Panel title="Books" className="area-books">
          <p className="muted">Nothing on the shelf yet.</p>
        </Panel>

        <Panel title="Movies" className="area-movies">
          <p className="muted">Nothing on the shelf yet.</p>
        </Panel>
      </div>
    </main>
  );
}
