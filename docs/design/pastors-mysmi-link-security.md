# MySMI outbound-link security note — `/about/pastors`

## Source-backed behavior

In `src/pages/Pastors/Pastors.tsx:216–224`, the Founders profile renders a native anchor labelled “Visit Mysmi Website” with:

| Attribute | Exact source value |
|---|---|
| `href` | `https://mysmi.tv/` |
| `target` | `_blank` |
| `rel` | `noopener noreferrer` |

The design delta explicitly requires preserving the current anchors' `href`, `target`, and `rel` (`docs/design/pastors-landing.md:60`) and identifies the page-owned Mysmi/social anchors as the page's link interactions (`:62`, `:105`).

## Data flow and G4 scope

The anchor's destination is a source-code string literal. The markup does not construct the URL from user input, append query parameters, submit form data, or pass account, session, or personal data through the link. Clicking it requests ordinary browser navigation to the external URL in a new browsing context; `noopener noreferrer` prevents access to the opener and suppresses referrer transmission for that navigation.

From this link's source behavior, no money, authentication, session, or PII category is touched. A destination URL alone does not establish that the link initiates a payment or transfers such data. The external `mysmi.tv` site and its behavior were not assessed.

## Finding

No G4 trigger identified from this link. No security finding; severity: none. This is a source-only assessment, not a runtime navigation test or an assessment of the external destination.
