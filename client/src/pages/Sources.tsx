import { kitReferences, sourceGroups } from "./sources-data";

const method = [
  ["Primary source research", "We start with public documentation from space agencies, museums, medical and research institutions, universities, and peer-reviewed journals."],
  ["Age-appropriate visual explanations", "We turn complex ideas into labeled illustrations, short At a Glance summaries, and plain-language explanations for each age group."],
  ["Multi-pass fact review", "We cross-check measurements, numbers, Quick Facts, and Common Myths panels before printing. When readers flag a detail, we revisit the primary sources and update future printings as needed."],
];

export default function Sources() {
  return (
    <div className="sources-page">
      <header className="sources-header">
        <div className="container">
          <a href="/#top">100,000 Whys for Kids home</a>
          <h1>Sources &amp; Method</h1>
          <p>How we check our facts</p>
        </div>
      </header>
      <main className="container sources-content">
        <section aria-labelledby="method">
          <h2 id="method">Our three-step verification process</h2>
          <ol className="sources-grid">
            {method.map(([title, description]) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="organizations">
          <h2 id="organizations">Organizations and journals consulted across the series</h2>
          <div className="sources-grid">
            {sourceGroups.map(({ subject, links }) => (
              <div key={subject}>
                <h3>{subject}</h3>
                <ul>{links.map(([label, url]) => (
                  <li key={label}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>
                ))}</ul>
              </div>
            ))}
          </div>
        </section>
        <section aria-labelledby="kit-sources">
          <h2 id="kit-sources">Curiosity Kit page-by-page references</h2>
          <div className="sources-table-wrap" tabIndex={0} role="region" aria-labelledby="kit-sources">
            <table className="sources-table">
              <thead><tr><th scope="col">Kit page</th><th scope="col">Question or experiment</th><th scope="col">Source or calculation</th></tr></thead>
              <tbody>
                {kitReferences.map(({ page, topic, source, url }) => (
                  <tr key={page}>
                    <th scope="row">{page}</th><td>{topic}</td>
                    <td>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{source}</a> : source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section aria-labelledby="independence">
          <h2 id="independence">Publisher independence</h2>
          <p>Elliott Wonder and Crestview Literary Group LLC are independent educational publishers. The organizations listed here are credited as references. They do not sponsor, endorse, or have an affiliation with our books or kit. Health and human-body explanations are for general education and do not replace professional medical advice.</p>
        </section>
      </main>
    </div>
  );
}
