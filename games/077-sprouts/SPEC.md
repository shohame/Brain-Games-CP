# Sprouts

## Identity
- ID: 077
- Slug: sprouts
- Category: Math and deduction
- English title/description: Sprouts / Draw noncrossing moves between dots while respecting degree and turn limits.
- Hebrew title/description: נבטים / סרטטו קווים בין נקודות מבלי להפר את מגבלת הדרגה והמהלך.
- Status: complete
- Scope: original generic small two-sprout deterministic fixture.

## Rules
- Start with two dots of degree 0.
- A move connects two dots, then inserts a new dot on the segment.
- Every dot has maximum degree 3.
- The inserted dot starts with degree 2.
- The player making the last available move wins.

## Acceptance
- Unit tests cover initial, midpoint, degree, duplicate edge, self move and terminal state.
- Browser tests cover drawing a move and Hebrew/mobile rendering.
- Evidence: 2026-12-31 validator passed with 77 games, unit suite 379/379 passed, E2E 156/156 passed.
