import { ENGINEERING_PRINCIPLES } from '../constants';

export default function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-[840px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2 pb-8 sm:flex-row sm:items-end">
          <h2 id="approach-title" className="font-serif text-2xl font-medium tracking-tight text-fg sm:text-3xl">
            How I build
          </h2>
          <p className="font-mono text-xs text-subtle">Qualitative engineering &amp; implementation approach</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ENGINEERING_PRINCIPLES.map((item) => (
            <article
              key={item.step}
              className="flex flex-col justify-between rounded-md border border-line bg-surface/60 p-6"
            >
              <div>
                <div className="font-mono text-xs text-accent-text">{item.step}</div>
                <h3 className="mt-2 font-serif text-lg font-medium text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                {item.practices.map((practice) => (
                  <li key={practice} className="flex gap-2">
                    <span aria-hidden="true" className="shrink-0 text-accent-text">
                      —
                    </span>
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
