# Git & GitHub workflow: ICS Console

How we commit, branch, open pull requests (PRs) and merge into `main` in [`bagisha-07/ICS-Console`](https://github.com/bagisha-07/ICS-Console). The second half explains the Git terms behind each step.

> **The one rule:** `main` is what's live. Every push to `main` deploys to Vercel production. So **work on a small branch, open a PR, merge when it's ready**. Don't commit straight to `main`.

---

## 1. The everyday flow

```
main ──●────────────────────────●──────────▶   (always deployable, live on Vercel)
        \                      /
         ●──●──●──●  feat/…  ─┘  ← small branch → PR → review → merge
```

### Step by step

```bash
# 1. Start from an up-to-date main
git switch main
git pull --ff-only origin main

# 2. Create a small branch for ONE feature or fix
git switch -c feat/timeline-component

# 3. Work in small commits (repeat)
git add <files>
git commit -m "feat(ds): add TimelineMarker with its own CSS"

# 4. Push the branch (the first time, -u links it to GitHub)
git push -u origin feat/timeline-component

# 5. Open a PR on GitHub: feat/timeline-component → main
#    Vercel builds a PREVIEW link for the branch; check it before merging.

# 6. After the PR is merged on GitHub, clean up locally
git switch main
git pull --ff-only origin main
git branch -d feat/timeline-component
```

---

## 2. Committing best practices

**Make each commit one logical change.** "Add tokens", "add component", "add docs page" are three commits, not one. Small commits are easy to review, easy to revert, and tell a readable story.

**Commit message format.** We use [Conventional Commits](https://www.conventionalcommits.org):

```
<type>(<scope>): <what changed, in the imperative>

<optional body: WHY, not how>
```

| Type | Use for | Example |
|---|---|---|
| `feat` | New feature or component | `feat(ds): add SetupProgress card` |
| `fix` | Bug fix | `fix(deploy): run npm ci inside design-system` |
| `docs` | Documentation only | `docs(skill): document timeline components` |
| `chore` | Housekeeping, config | `chore: add .gitignore` |
| `build` | Build tooling, dependencies | `build(explorer): add Vite scaffold` |
| `refactor` | Code change with no behavior change | `refactor(ds): split ds.jsx into folders` |

Scopes used in this repo: `tokens`, `ds` (the package), `explorer`, `pages`, `skill`, `deploy`.

**Do:**
- Write the subject in the imperative ("add", not "added"), in 72 characters or fewer.
- Check what you're committing first: `git status`, then `git diff --staged`.
- Make sure it builds before committing (`npm run build` in the package and the explorer).
- Commit generated files only when they're meant to be read, such as `skill/references/*.md`.

**Don't:**
- Commit `node_modules/`, `dist/`, `.env` or secrets (`.gitignore` already covers these).
- Write messages like "fix", "update", "wip" or "changes".
- Mix unrelated changes ("add timeline + fix sidebar + bump version").

---

## 3. Branching best practices

**One branch per small feature or fix.** If a PR takes more than about a day to review, it's too big; split it.

**Naming:** `<type>/<short-description>` in kebab-case:

```
feat/timeline-component
feat/shipping-lanes-list
fix/sidebar-footer-wrap
docs/git-workflow
chore/upgrade-vite
```

**Keep the branch current.** If `main` moved on while you worked, bring those changes in before merging (see [Rebase vs merge](#6-git-merge-vs-git-rebase)):

```bash
git fetch origin
git rebase origin/main        # or: git merge origin/main
```

**Delete branches after merging,** both locally (`git branch -d …`) and on GitHub (the **Delete branch** button on the merged PR).

---

## 4. Pull request best practices

1. **A small PR does one thing.** Aim for under about 400 changed lines, with a title that reads like a commit message.
2. **Write a description** that covers *What* changed, *Why*, how to *test* it (the Vercel preview URL and the pages to check), and any *known differences* (for example, Figma vs code).
3. **Link the design:** the Figma file, frame name and node ID (for example, `ICS_1.04 › Shipping Lane › "Setup" (4837:46621)`).
4. **Check the Vercel preview** in light **and** dark mode before merging.
5. **Review, then merge** with the button that suits the PR (see [section 7](#7-github-merge-buttons-merge-commit-vs-squash-and-merge-vs-rebase-and-merge)).
6. **Never force-push to `main`.** Force-pushing your own feature branch is OK *before* others have pulled it.

Consider protecting `main` on GitHub (**Settings → Branches → Add rule**): *Require a pull request before merging* and *Block force pushes*.

---

## 5. `git commit` vs `git push`

| | `git commit` | `git push` |
|---|---|---|
| **Where** | Only on **your computer** | Sends commits to **GitHub** |
| **What** | Saves a snapshot of staged changes into local history | Uploads local commits that GitHub doesn't have yet |
| **Who sees it** | Only you | Everyone with repo access, and Vercel deploys it |
| **Undo** | Easy (`git commit --amend`, `git reset`) | Harder: others may already have it |
| **Needs internet** | No | Yes |

```
working files ──git add──▶ staging ──git commit──▶ local repo ──git push──▶ GitHub
                                                       ◀──git pull──
```

Commit often; push when a piece of work is ready to share or back up.

---

## 6. `git merge` vs `git rebase`

Both bring changes from one branch into another. They differ in **how history looks afterwards**.

Starting point: you branched from `main` at **B**. Since then, `main` gained **C** and you made **X** and **Y**.

```
main:     A──B──C
               \
feature:        X──Y
```

### `git merge main` (run on the feature branch)

Keeps both histories and ties them together with a **merge commit M**.

```
main:     A──B──C
               \  \
feature:        X──Y──M
```

- ✅ Never rewrites existing commits, so it's safe on shared branches.
- ✅ Shows exactly when branches joined.
- ❌ History gets busy with merge commits.

### `git rebase main` (run on the feature branch)

**Replays** your commits on top of the latest `main`, as if you had started there. X and Y become new commits **X′** and **Y′** with new IDs.

```
main:     A──B──C
                 \
feature:          X′──Y′
```

- ✅ Clean, straight-line history with no merge commits.
- ❌ **Rewrites history** (new commit IDs). If the branch is already pushed, you need `git push --force-with-lease`.
- ⚠️ **Never rebase a branch others are working on,** and never rebase `main`.

**Rule of thumb:** rebase *your own* unshared feature branch to keep it current. Use merge (or a PR) to bring finished work into `main`.

---

## 7. GitHub merge buttons: "merge commit" vs "squash and merge" vs "rebase and merge"

When you merge a PR on GitHub, the green button has three options. With a PR branch of three commits, **X, Y, Z**:

### Create a merge commit
All three commits land on `main`, plus a merge commit **M** joining them.
```
main: A──B────────M
           \     /
            X─Y─Z
```
- ✅ Keeps every commit and shows that it came from a PR.
- ❌ `main` history includes every small step, including messages like "fix typo".
- **Use when** the branch's commits are each meaningful and you want them kept, as with PR #1 (`Merge pull request #1 …`).

### Squash and merge
X, Y and Z are combined into **one new commit S** on `main`.
```
main: A──B──S        (S = X+Y+Z as a single commit)
```
- ✅ `main` gets exactly **one tidy commit per PR**, which is easy to read and easy to revert.
- ❌ The individual commits don't appear on `main` (they stay visible in the PR).
- After squashing, delete the branch. Its commits no longer match `main`, so `git branch -d` may refuse; use `git branch -D` once you've confirmed the PR merged.
- **Use when** the branch has messy work-in-progress commits, or you want one commit per feature. **A good default for small feature PRs.**

### Rebase and merge
X, Y and Z are **replayed onto `main`** individually (as X′, Y′, Z′), with **no** merge commit.
```
main: A──B──X′──Y′──Z′
```
- ✅ Linear history that keeps every commit.
- ❌ The commits get new IDs, and nothing marks the point where the PR was merged.
- **Use when** every commit is clean and meaningful, and you want a straight-line history.

### At a glance

| Option | Commits added to `main` | Merge commit? | History shape | Best for |
|---|---|---|---|---|
| Merge commit | all of them | yes | branched | preserving full context |
| Squash and merge | **1** | no | linear | small feature PRs (default) |
| Rebase and merge | all of them, rewritten | no | linear | clean, well-crafted commits |

---

## 8. Quick reference

| I want to… | Command |
|---|---|
| See what changed | `git status`, `git diff` |
| See staged changes | `git diff --staged` |
| Start a feature | `git switch main && git pull --ff-only && git switch -c feat/name` |
| Commit | `git add <files> && git commit -m "feat(scope): message"` |
| Push a new branch | `git push -u origin feat/name` |
| Update branch with latest main | `git fetch origin && git rebase origin/main` |
| Fix the last commit (before pushing) | `git commit --amend` |
| Sync main after a PR merge | `git switch main && git pull --ff-only origin main` |
| Delete a merged local branch | `git branch -d feat/name` |
| Delete a branch on GitHub | `git push origin --delete feat/name` |
| Check local vs remote | `git fetch && git status -sb` |
