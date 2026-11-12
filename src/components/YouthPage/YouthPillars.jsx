'use client';

import { PILLARS } from './constants';

export default function YouthPillars() {
  return (
    <section id="pillars" className="youth-418__section youth-418__section--alt">
      <div className="youth-418__inner">
        <div className="youth-418__section-head youth-418__section-head--split reveal-up">
          <h2 className="youth-418__title-xl">Our Vision</h2>
          <p className="youth-418__lead">
            Helping teenagers step into their God-given potential through four core pillars.
          </p>
        </div>

        <div className="youth-418__pillars-grid">
          {PILLARS.map((pillar, index) => (
            <div
              key={pillar.num}
              className="youth-418__card-brutal reveal-up"
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="youth-418__card-num" aria-hidden="true">{pillar.num}</div>
              <div>
                <h3>
                  {pillar.title}
                  <br />
                  {pillar.titleLine2}
                </h3>
                <p>{pillar.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
