import Reveal from './Reveal';
import { STACK } from '@/lib/data';

export default function Stack() {
  let n = 0;
  return (
    <section id="stack" className="sec">
      <div className="stack-in">
        <div>
          <Reveal>
            <span className="eyebrow">Tech stack</span>
            <h2 className="stack-h">
              Tools I build <span className="grad">with</span>
            </h2>
            <p className="stack-p">
              A modern, proven toolbox: from pixel-perfect frontends to scalable backends and the cloud they run on.
            </p>
          </Reveal>

          <div className="stack-groups">
            {STACK.map((g) => (
              <Reveal key={g.group}>
                <div className="sg">
                  <h4>{g.group}</h4>
                  <div className="chips">
                    {g.items.map((it) => (
                      <span className="chip3d" key={it} style={{ '--d': (n++ % 7) * 0.8 }}>
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div aria-hidden="true" />
      </div>
    </section>
  );
}
