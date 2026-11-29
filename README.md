# incs508-ws26-clinicbook

Requirements Engineering (INCS508), Winter 2026, German International University.

**Assigned case:** ClinicBook, online appointment booking for a University Health Center

## Team

| Student ID | Full name | GitHub username |
|---|---|---|
| 13003322 | Mohammed Walid | WillyJr-codes |
| 13003264 | Yassin Diab | Xart3mis |
| | Mariam Ehab | Mariam |
| 13004739 | Ahmed Khaled Meselhy | AhmedMeselhy |
| 13001800 | Yassin Shahin | yassinshahin |

## Milestone 1 (branch `Itr1`)

| Deliverable | Location |
|---|---|
| Software Requirements Specification | [`M1/SRS.md`](M1/SRS.md) |
| Prototype | [`M1/prototype/`](M1/prototype/) (run instructions in its README) |
| AI usage log | [`AI-USE.md`](AI-USE.md) |

**Run the prototype:** open `M1/prototype/index.html` in a browser. See [`M1/prototype/README.md`](M1/prototype/README.md) for the demo script.

## First-time setup

Run these once after cloning (Windows, macOS or Linux):

```sh
git switch Itr1
git config core.hooksPath .githooks
git config user.name "Your Full Name"
git config user.email "the email you list in M1/OWNERS.md"
```

The second line turns on the repo's safety hooks. They block force pushes, pushes to `main`, secrets, junk files, conflict markers, vague commit messages and AI attribution. Requirements and the rest of the setup are in [`docs/TEAM-GUIDE.md`](docs/TEAM-GUIDE.md).

## Writing your part of the SRS

Each member owns parts of `M1/SRS.md`, listed in [`M1/OWNERS.md`](M1/OWNERS.md). Edit only your own parts and your own rows in shared tables and in the Team table above.

To have an AI agent draft your part, run the `fill-srs` skill from the repo root: `/fill-srs` in Claude Code, or ask Codex, Copilot, Cursor or Gemini CLI to "use the fill-srs skill to fill in my part of the SRS". It interviews you, shows you the draft for approval, logs the AI use in `AI-USE.md` and pushes to `Itr1`. Setup and details are in [`docs/TEAM-GUIDE.md`](docs/TEAM-GUIDE.md); rules for agents are in [`AGENTS.md`](AGENTS.md).
