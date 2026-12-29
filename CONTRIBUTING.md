# Add a community or fix a link

**No code required.** [Submit a listing or correction](https://github.com/OhioFGC/USAFGC.github.io/issues/new?template=community.yml) with your state, community name and public link. A GitHub account is required.

## Prefer to edit directly?

1. Open [your state’s file](_data/states) and click the pencil. You can also use the pencil on the website.
2. Correct the existing link, or paste a new entry at the bottom. Keep the two spaces before `- name` and four before each link:

   ```yaml
     - name: Columbus FGC
       website: https://example.org/
       discord: https://discord.gg/EXAMPLE
   ```

   For the first listing, change `communities: []` to `communities:` and paste the entry underneath it. See [Texas](_data/states/texas.yml) for a working example.

3. Choose **Commit changes**, propose the edit on a new branch, then open a pull request. No local setup needed.

Use one entry per community, not per link. Include at least one public URL. Supported keys: `website`, `discord`, `linktree`, `twitch`, `bluesky`, `twitter`, `facebook`. Use HTTPS where available, and non-expiring invites. You can add a short, factual `description` with cities or games served. Quote text containing `: ` or `#`. Please don't submit private servers, personal contact details or one-off events.
