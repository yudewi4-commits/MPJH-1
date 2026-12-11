<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep one content route per public section, using un-nested document leaf routes, so existing addresses remain independently accessible.
- Keep migrated official content in the shared data module and browser-safe filtering in a separate search module, so every page uses the same verified information.
- Mount the shared header, footer and mobile navigation around the root Outlet so all pages expose resident services.
- Reuse the existing public chat proxy without adding storage, authentication or new services for the prototype; house invitations must come from the official endpoint.
- News items link to evergreen pages (tariffs, readings) via their `related` field; evergreen pages never link to specific news, so editors only update news.
- Documents are one menu item without a dropdown; categories are chips inside the documents page, lists grouped by category.

- Keep company contact/about layouts in a dedicated browser-safe module and map coordinates in one shared location module; both route buttons and embeds must resolve the same verified destination.
- Official documents are listed only on /documents (category in `?category=`); other pages link there with DocsLink, except the debtors instructions which are intentionally duplicated on the debtors page. Old document addresses redirect to /documents with a category.
- Cookie consent goes through src/lib/consent.ts (asks every visitor); Yandex Metrika loads from src/lib/metrika.ts only when its counter id is set and analytics is granted.
