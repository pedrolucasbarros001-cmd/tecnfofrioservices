# Architecture rules

- Keep shared visual materials, shadows and motion in `src/index.css` and apply them through existing UI primitives so all roles share presentation without altering operational flows.
- Keep modal sizing viewport-aware while retaining Radix focus, dismissal and nested portal handling; print-specific layouts retain their dedicated rules.
- Use DialogContent presentation for adaptive mobile bottom panels, centered capture/signature tools and fullscreen media; preserve Sheet side navigation and centered confirmations to avoid changing dismissal or operational flows.
- Keep management insight derivation in pure tested utilities and use RLS-protected read-only fallbacks for unavailable analytics RPCs; preserve operational card queries and permissions.
- Invalidate customer-joined service and print queries after customer edits, and read current customer contact data when opening print modals; selected service objects are snapshots, not contact sources of truth.
- Derive budget source lines through the tested pricing mapper, preferring administrative pricing and nullish tax fallbacks so explicit zero rates survive service-to-budget creation; convert budgets back through the tested financial snapshot mapper and shared pricing parser so items, discounts and totals survive in every service flow.
- Reset appliance editor drafts when the global customer sheet closes or changes customer; reject stale edit targets so one customer's draft cannot affect another.
- Bind attachment uploads to the caller and shared reads to service evidence; align photo deletion with record permissions so storage cannot bypass staff authorization.
- Refresh payment history before registration and after conditional validation; derive balances from confirmed records, not stale modal totals, to avoid charging a reported payment twice.
- Refetch full service evidence on opening and invalidate specialized evidence/history keys after mutations so colleagues see newly uploaded photos and validated payments.
- Resolve private evidence images through the shared signed-image loader, retry after session restoration, and show a retry control on failure so errors cannot leave photos permanently invisible.
- Compare indexed evidence service IDs as UUIDs against safely parsed storage paths, never cast the indexed columns to text; preserve ownership and exact file linkage to avoid slow private access checks.