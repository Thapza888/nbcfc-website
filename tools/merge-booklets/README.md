Merge Booklets
===============

Purpose
-------

Combine multiple PDF booklet files into a single PDF used by the site at `/good-news-booklet.pdf`.

How to use
----------

1. Place your individual PDF files in `public/booklets/original/` (create the folder if it doesn't exist).
2. Create `public/booklets/order.txt` listing filenames in the exact order you want them merged (one filename per line). If `order.txt` is missing, files are merged alphabetically.
3. Install dependency (run once):

```bash
cd NBCFC_website
npm install pdf-lib
```

4. Run the merge script:

```bash
npm run merge-booklets
```

5. The merged output will be written to `public/good-news-booklet.pdf`.

Notes
-----
- Filenames in `order.txt` must match exactly (including extension).
- The script logs skipped/missing files.
