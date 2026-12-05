/* Stylised UI preview for each project.
   Replace with a real screenshot by setting `image` in lib/data.js */
export default function ProjectArt({ project }) {
  const { art, accent, image, title } = project;
  const style = { '--a1': accent[0], '--a2': accent[1] };

  if (image) {
    return (
      <div className="art art-img" style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={title} loading="lazy" />
      </div>
    );
  }

  const rows = [0, 1, 2, 3, 4];

  return (
    <div className="art" style={style} aria-hidden="true">
      <div className="art-top">
        <i /><i /><i />
        <span />
      </div>
      <div className="art-body">
        {art === 'kanban' && (
          <div className="k-cols">
            {[3, 2, 3].map((count, c) => (
              <div className="k-col" key={c}>
                <b />
                {Array.from({ length: count }).map((_, j) => (
                  <div className="k-card" key={j} style={{ minHeight: 24 + ((c * 3 + j) * 13) % 24 }}>
                    <u />
                    <u style={{ width: '55%' }} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {art === 'table' && (
          <div className="t-wrap">
            <div className="t-tools"><span /><em /></div>
            {rows.map((r) => (
              <div className="t-row" key={r}><u /><u /><u /><u /><b /></div>
            ))}
          </div>
        )}

        {art === 'flight' && (
          <div className="f-wrap">
            <div className="f-side"><u /><u /><u /><u /><em /></div>
            <div className="f-list">
              {[0, 1, 2].map((r) => (
                <div className="f-card" key={r}>
                  <span className="f-logo" />
                  <div className="f-route"><b /><hr /><b /></div>
                  <em />
                </div>
              ))}
            </div>
          </div>
        )}

        {art === 'fleet' && (
          <div className="v-wrap">
            <div className="v-side"><u /><u /><u /><u /><u /></div>
            <div className="v-main">
              <div className="v-stats"><div /><div /><div /></div>
              {rows.slice(0, 4).map((r) => (
                <div className="t-row" key={r}><u /><u /><u /><u /><b /></div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
