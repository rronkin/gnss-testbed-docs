window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

// Re-typeset after Material's instant navigation swaps the page. Guarded: MathJax may not have
// loaded yet (or at all, in an offline build without it), and clearCache exists only in the
// CHTML output, not in the SVG output this site uses. An error here would stop Material's other
// page handlers, Mermaid's among them.
document$.subscribe(() => {
  if (!window.MathJax || !MathJax.typesetPromise) return;
  if (MathJax.startup.output.clearCache) MathJax.startup.output.clearCache();
  MathJax.typesetClear();
  MathJax.texReset();
  MathJax.typesetPromise();
});
