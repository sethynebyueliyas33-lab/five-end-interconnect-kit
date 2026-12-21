# All-ends sync 49 (2026-12-20)

Generic pattern notes, no personal accounts or credentials:

- A new long-form guide project was scoped as a fully-free, zero-to-current-state path; a previously chosen copy-and-post plan was explicitly revoked. Record revocations as first-class state so no end revives the cancelled plan.
- When a provider changes free-tier terms, mark the old quota/expiry figures superseded everywhere and re-verify the actual account under the new terms before quoting numbers.
- Distinguish a dead login on a material-library account from a separate creator account's saved session; fixing a forwarder false-death does not revive the login.
- Before resuming a publish queue after a process death, verify backend count equals ledger count; if the check times out, do not blind-resume or rotate IPs.
- Egress new-connection failure with a working reused tunnel is not a messaging logout; report the net result and do not prompt re-login.
