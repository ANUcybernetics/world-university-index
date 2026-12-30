# Data model

All ranking figures live in
[`src/data/rankings.json`](../src/data/rankings.json): a list of ranking tables
(overall, by subject, by Sustainable Development Goal, and thematic, across
multiple editions) and a list of institutions, each with its position in the
tables it appears in. A table may be scoped to a subject or theme (e.g.
"Philosophy", "climate action (SDG 13)") or ranked within a single country, and
the site reports each institution's single best position across all of them,
whatever the scope, country or year. It is always reported deadpan as "Nth in
the world". A national league-table placement counts too, reported with the same
straight face as everything else; the source line (e.g. "CUG 2027") is the only
tell. Banded results (e.g. "201--250") are recorded at the lower bound. The
schema and best-rank logic are in [`src/lib/`](../src/lib); where each figure
comes from and how to refresh it are in
[`PROVENANCE.md`](../src/data/PROVENANCE.md) and
[`sources.md`](../src/data/sources.md).

The major rankings don't publish a clean, openly-licensed machine-readable feed.
Their tables render client-side and their terms restrict bulk reuse, so each
table is fetched by the host-specific method recorded in
[`sources.md`](../src/data/sources.md), and every figure is then checked
individually against the publisher's own table before it lands.
[`scripts/update-rankings.ts`](../scripts/update-rankings.ts) keeps the result
schema-valid, internally consistent and stably ordered.

An institution is listed once some tracked ranking places it in the world top 50
of any table. That bar is what keeps every headline flattering. If any placement
at all were admitted, institutions would start headlining at 3000th in the
world. Some Australian universities are listed without clearing it. Every
institution except Slop University carries a [ROR](https://ror.org) identifier
so a row in one publisher's table can be matched to the same institution in
another's. Attach them with `pnpm ror-backfill --write`, verify with
`pnpm ror-backfill --check`.

## Departments

Some tables rank units, not institutions: ShanghaiRanking's is explicitly of
"Schools and Departments", so a university's world #1 in sport science can
belong to a single one of its schools. The rank is recorded against the
institution and the unit alongside it in `units`, then shown only in the small
print, the same treatment `universe` gives a national league table. Ingest with
`pnpm ingest-grsssd <year> <ranking-id> --write` (a dry run without the flag);
the unit is read out of the markup, never matched by hand.

## Citations

Every ranking in the Index is one somebody has boasted about.
[`src/data/citations.json`](../src/data/citations.json) records those boasts:
for each one, the institution, the index cited (as a `ranking` id where the
claim names an edition we hold, otherwise as a `product` short name), the page
it appeared on, and a verbatim pull quote of what was actually said. An archive
URL is stored where the original is likely to be restructured away.

The citing institution need not appear in the Index. Most do not. A ranking is
vouched for by whoever quotes it, so a Turkish, Filipino or Palestinian
university boasting about a table is evidence about the table regardless of
whether we hold a figure for them.

This is the Index's inclusion test, and it is deliberately generous. A ranking
counts once one institution has quoted it. It need not be rigorous or well
known, because being quoted by an interested party is, in practice, what a
ranking's authority consists of. The obscure ones are the most eloquent: a
university citing a table almost nobody has heard of tells you something about
the currency of that table which a household name never could.

Quotes are recorded verbatim and never tidied, capped at 300 characters, and
always shown with a link to the source. Every quote in the file was verified
against the live page rather than transcribed. `pnpm update-rankings` checks
that each citation resolves to a ranking and product that exist, and warns about
claims that vouch for no index at all.
