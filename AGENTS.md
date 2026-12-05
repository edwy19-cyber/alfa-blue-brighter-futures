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

- Site copy and nav live in `src/content/site.ts` (with `pageHead()` per route) so future Arabic/French versions can mirror one structure.
- Enquiry validation and delivery live in `src/lib/enquiry.ts`; enquiries post from the browser to Formspree because the Hostinger build is static with no server.
- Shared header and footer logos use user-requested static paths under `public/images`; retain original bytes and proportions to preserve the supplied artwork.
- Uploaded policy downloads use Lovable Assets pointers to preserve supplied PDF bytes without adding binaries to the repository.
- Site images and downloads live as real files under `public/images` and `public/docs`, never as hosted `.asset.json` pointers, so external builds (GitHub/Hostinger) contain every file.
- Public URLs are canonical with a trailing slash (router `trailingSlash: "always"`, `canonicalUrl()` in site content, Hostinger `.htaccess` single-hop 301s, static `public/sitemap.xml`); keep all four in sync so Google sees one URL per page.
- Financial curriculum grade bands, stages and framework data share `src/content/financial-framework.ts`; keep them together so the table and pathway cannot drift apart.
- Framework summary requests reuse the contact form's Formspree transport; enable downloads only when the supplied public PDF and email destination are configured, so no broken download or false delivery confirmation is offered.
