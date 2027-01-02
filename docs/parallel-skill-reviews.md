# Coordinate a catalog review

Use this procedure when the user requests parallel reviews. Confirm the requested
packages against the [approved catalog](../scripts/specialist-catalog.test.mjs)
and inspect the working tree before assigning work.

1. Assign one reviewer to each selected package. Give each reviewer the
   [review procedure](skill-review-prompt.md), approved sources and exclusive
   ownership of their package directory. Preserve other contributors' changes.
2. Collect the revisions, version changes, local checks and remaining evidence
   gaps. Resolve conflicting triggers by identifying which product owns each
   requested decision.
3. Check routing against the five frontmatters and compare the outcomes with
   the [review scenarios](senior-specialists-review.md). Ask an independent
   reviewer to verify the results when requested.
4. Regenerate the shared index with `npm run registry:build` and run
   `npm run verify`. Report failed, skipped or unavailable checks. Keep agent
   installations isolated from real profiles as described in [AGENTS.md](../AGENTS.md).
