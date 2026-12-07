// Loads the app bundle assembled from parts/p1.txt + parts/p2.txt.
(async () => {
  const res = await Promise.all(
    ['parts/p1.txt', 'parts/p2.txt'].map((p) => fetch(p, { cache: 'no-store' }).then((r) => r.text()))
  );
  const code = res.map((t) => t.replace(/\n+$/, '')).join('');
  await import(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
})();
