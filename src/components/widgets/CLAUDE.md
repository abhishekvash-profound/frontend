# Widget System

## Rules

- Every widget maps 1:1 to a `WidgetType` and lives in its own file here.
- Register every widget in `index.ts` via `WIDGET_MAP` (WidgetType → Component).
- `BaseWidget` provides chrome (title bar, action bar, dismiss). Extend it — don't rebuild.
- Widgets receive typed `body` + `actions[]`. No data fetching inside widgets.
- Max 3 actions per widget.
- Action types: `primary` (amber filled), `secondary` (outlined), `tertiary` (text link), `inline_reply` (pre-fills chat input).
- Same component must render in both chat and inbox contexts.
- Route widget actions through `useWidgetAction` hook — no inline handlers.

## Chat integration

- Widgets render inline in chat via `WidgetRenderer` → `WIDGET_MAP` lookup.
- Chat uses a single WebSocket per user (`useSocket` hook).
- Socket events: `status`, `text`, `widget`, `done`.
- Inbox context (`useInboxContext`) attaches inbox entity to next chat message.
