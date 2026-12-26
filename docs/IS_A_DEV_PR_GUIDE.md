# Free Custom Domain Setup: `revanth.is-a.dev`

`is-a.dev` provides free `.is-a.dev` subdomains for developers via a simple GitHub pull request — **$0/year forever**.

## Ready-to-Submit File (`domains/revanth.json`)

Once your Netlify site is live (e.g. `revanth-os.netlify.app`):

1. Fork https://github.com/is-a-dev/register
2. Create `domains/revanth.json` in your fork:

```json
{
  "owner": {
    "username": "Revanth0305",
    "email": "revanthgowdap0305@gmail.com"
  },
  "records": {
    "CNAME": "revanth-os.netlify.app"
  }
}
```

3. Open a Pull Request titled `Add revanth.is-a.dev`.
4. After the PR is merged, add `revanth.is-a.dev` in **Netlify → Project configuration → Domain management → Add a domain** (HTTPS SSL is provisioned automatically for free).

> Note: Check if `domains/revanth.json` already exists first. If taken, use `revanthgowda.json` (`revanthgowda.is-a.dev`) or `revanth-os.json` (`revanth-os.is-a.dev`).
