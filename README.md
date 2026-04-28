# GitHub Activity CLI

A minimal command-line GitHub activity tracker written in Node.js. It fetches and displays recent public activity for a GitHub user using the GitHub Events API and uses only Node's built-in features (no external dependencies).

Project URL: https://github.com/Glitch-19/github-user-activity

Roadmap URL: https://roadmap.sh/projects/github-user-activity

## Requirements

- Node.js (v18+ recommended for built-in fetch support)

## Quick Start

No installation required.

From the project root run:

```bash
node github-activity.js <username>
```

Examples:

```bash
node github-activity.js Glitch-19
node github-activity.js torvalds
node github-activity.js octocat
```

---

## Features

Displays recent GitHub activity such as:

- Push events
- Create events
- Fork events
- Watch (star) events
- Issues events
- Issue comment events
- Pull request events

Example output:

```text
Created branch in Glitch-19/github-user-activity
Pushed 2 commits to Glitch-19/mllab
Starred axios/axios
Opened an issue in user/repo
```

---

## How It Works

The CLI:

- Accepts a GitHub username using command-line arguments (`process.argv`)
- Calls the GitHub Events API:

```text
https://api.github.com/users/<username>/events
```

- Parses JSON response
- Converts raw events into human-readable activity messages
- Prints results in the terminal

---

## Usage

### Fetch activity

```bash
node github-activity.js <username>
```

Example:

```bash
node github-activity.js Glitch-19
```

---

## Supported Events

Currently handles:

- CreateEvent
- PushEvent
- WatchEvent
- ForkEvent
- IssuesEvent
- IssueCommentEvent
- PullRequestEvent

Unknown events fall back to generic event output.

---

## Project Structure

```text
github-activity/
├── github-activity.js
└── README.md
```

---

## Implementation Notes

- Uses Node built-in `fetch()` for API requests
- Uses `async/await` for asynchronous requests
- Uses event payload parsing to format activity output
- Uses conditional event handlers for different GitHub event types
- Uses no external packages or frameworks

---

## Error Handling

The CLI handles:

- Invalid GitHub usernames
- Empty activity feeds
- API failures
- Missing event fields in API responses

Example:

```text
User not found
```

---

## Troubleshooting

If you get:

```text
fetch is not defined
```

your Node version may be too old.

Upgrade Node or use version 18+.

If GitHub rate limits requests, wait a few minutes and retry.

---

## Future Improvements

Possible enhancements:

- Filter by event type
- Limit number of events shown
- Add colored terminal output
- Cache responses
- Publish as an npm package

---

## Contributing

Small fixes and improvements are welcome.

Keep changes minimal and preserve the no-dependency goal.

---

Project URL: https://github.com/Glitch-19/github-user-activity

Happy coding.