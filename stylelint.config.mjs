// Stylelint runs as a semantic CSS linter here; oxfmt owns formatting.
export default {
  extends: ["stylelint-config-standard"],
  rules: {
    // Too many false positives with modern CSS.
    "no-descending-specificity": null,
    // oxfmt-owned formatting concerns.
    "comment-empty-line-before": null,
    "custom-property-empty-line-before": null,
    "value-keyword-case": null,
    "import-notation": null,
    // BEM-style names: badge__num, claims__list.
    "selector-class-pattern": null,
    // oklch hues written unitless in the token file.
    "hue-degree-notation": null,
    // -webkit-text-size-adjust is genuinely needed to stop mobile reflow.
    "property-no-vendor-prefix": null,
  },
  overrides: [
    // Scoped <style> blocks in components, via postcss-html. :global() is not a
    // pseudo-class stylelint knows, and oxfmt owns the blank lines here.
    {
      files: ["**/*.astro"],
      customSyntax: "postcss-html",
      rules: {
        "selector-pseudo-class-no-unknown": [true, { ignorePseudoClasses: ["global"] }],
        "rule-empty-line-before": null,
        "at-rule-empty-line-before": null,
      },
    },
  ],
};
