import { CERTIFICATIONS, CO_CURRICULAR, LEADERSHIP } from '../constants';

export default function Experience() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-12 sm:gap-6">
        <div className="font-mono text-xs uppercase tracking-wider text-subtle sm:col-span-4">
          Leadership &amp; Campus
        </div>
        <div className="space-y-4 sm:col-span-8">
          {LEADERSHIP.map((item) => (
            <div key={item.role} className="space-y-1">
              <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                <div className="text-sm font-medium text-fg">
                  {item.role} <span className="font-normal text-muted">· {item.organization}</span>
                </div>
                <span className="shrink-0 font-mono text-xs text-subtle">{item.dates}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted">{item.summary}</p>
            </div>
          ))}

          <p className="pt-1 text-sm text-muted">
            <span className="font-medium text-fg">Co-curricular: </span>
            {CO_CURRICULAR.join(' · ')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 border-t border-line pt-6 sm:grid-cols-12 sm:gap-6">
        <div className="font-mono text-xs uppercase tracking-wider text-subtle sm:col-span-4">
          Certifications
        </div>
        <div className="text-sm leading-relaxed text-muted sm:col-span-8">
          {CERTIFICATIONS.join(' · ')}
        </div>
      </div>
    </div>
  );
}
