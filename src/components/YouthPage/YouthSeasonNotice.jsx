'use client';

/*
  The festive-season notice is a plain band at the top of the page, above the
  hero. It is not an overlay chip on the photo: the closure is a fact about the
  whole page — every "Fridays" and "just show up" below it is true for the year
  and paused for this break — so it is stated once, before anything else, in the
  page's own type rather than on top of an image where contrast depends on the
  photograph underneath.
*/
export default function YouthSeasonNotice() {
  return (
    <section className="youth-418__season" aria-labelledby="youth-season-title">
      <div className="youth-418__inner youth-418__season-inner">
        <p className="youth-418__eyebrow">Festive season</p>
        <h2 className="youth-418__season-title" id="youth-season-title">
          Friday 11 December 2026 is our last service of the year
        </h2>
        <p className="youth-418__season-text">
          418 Youth is closed for the festive season and returns in the new year. The first Friday back will be
          announced here.
        </p>
      </div>
    </section>
  );
}
