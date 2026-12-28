// Blocks `gh pr create` until the pr-reviewer subagent has reviewed exactly the code being submitted.
// A guard against forgetting the review, not a security measure.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const input = JSON.parse(readFileSync(0, 'utf8'))

const git = (folder, ...args) =>
  execFileSync('git', args, { cwd: folder, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()

// Identifies the code itself, so a new commit message doesn't need a new review, but any new code does
const codeOf = (folder, revision) => git(folder, 'rev-parse', '--verify', `${revision}^{tree}`)

// In the .git folder, so it's never committed and all worktrees share it
function reviewFile(name) {
  const folder = join(git(input.cwd, 'rev-parse', '--path-format=absolute', '--git-common-dir'), 'claude-reviews')
  mkdirSync(folder, { recursive: true })
  return join(folder, name)
}

// Leaves out heredocs, comments and quoted text, because they can mention the command without running it.
// Quoted text stays if it can be a folder or branch, or if it contains a command that does run: "$(...)".
function withoutText(command) {
  return command
    .replace(/<<-?\s*(['"]?)(\w+)\1[\s\S]*?\n\s*\2(?=\s|\)|$)/g, '')
    .replace(/"((?:\\.|[^"\\])*)"|'([^']*)'|(?<=^|\s)#.*/g, (_, double, single) => {
      const text = double ?? single
      if (text === undefined) return '' // A comment
      return /^[\w./~:@-]+$/.test(text) || double?.includes('$(') ? text : '""'
    })
}

const flags = String.raw`(?:-\S+\s+(?:[^\s-]\S*\s+)?)*?`
const commandStart = String.raw`(?:^|[;&|]|\$\()[\s(]*(?:(?:\w+=\S*|env|then|do)\s+)*`
const restOfCommand = String.raw`([^;&|\n]*(?:\\\n[^;&|\n]*)*)`
const createCommand = new RegExp(String.raw`${commandStart}gh\s+${flags}pr\s+${flags}(?:create|new)\b${restOfCommand}`, 'm')
const changesHead = new RegExp(
  String.raw`${commandStart}git\s+${flags}(?:am|checkout|cherry-pick|commit|merge|pull|rebase|reset|revert|switch)(?![\w-])`,
  'm',
)

function findPullRequest(command) {
  const text = withoutText(command)
  const match = createCommand.exec(text)
  if (!match || /\s(?:--help|-h)\b/.test(match[1])) return null

  const folder = [...text.slice(0, match.index).matchAll(/(?:^|[;&|(])\s*cd\s+([\w./~:@-]+)/gm)].reduce(
    (current, [, path]) => resolve(current, path.replace(/^~(?=\/|$)/, homedir())),
    input.cwd,
  )
  const head = /\s(?:--head[\s=]|-H[\s=]?)\s*(?:[\w-]+:)?([\w./-]+)/.exec(match[1])?.[1] ?? 'HEAD'
  return { folder, head, changesFirst: changesHead.test(text.slice(0, match.index)) }
}

function isReviewed({ folder, head }) {
  try {
    return existsSync(reviewFile(`reviewed-${codeOf(folder, head)}`))
  } catch {
    return false // The folder or branch doesn't exist here, so we can't know
  }
}

switch (input.hook_event_name) {
  case 'SubagentStart':
    // The code may change while the review runs, so remember what it started with
    writeFileSync(reviewFile(`started-${input.agent_id}`), codeOf(input.cwd, 'HEAD'))
    break

  case 'SubagentStop': {
    const started = reviewFile(`started-${input.agent_id}`)
    if (existsSync(started)) {
      writeFileSync(reviewFile(`reviewed-${readFileSync(started, 'utf8')}`), '')
      rmSync(started)
    }
    break
  }

  case 'PreToolUse': {
    const pullRequest = findPullRequest(input.tool_input.command)
    if (pullRequest?.changesFirst) {
      // This runs before the command, so the code it would submit doesn't exist yet
      console.error('Create the pull request in a separate command, after the one that commits or switches branches.')
      process.exitCode = 2
    } else if (pullRequest && !isReviewed(pullRequest)) {
      console.error(
        `The code of ${pullRequest.head} in ${pullRequest.folder} has not been reviewed yet. Commit everything, ` +
          'have a new pr-reviewer subagent review it, fix what it finds, and try again. ' +
          'Code that changed after a review needs a new one.',
      )
      process.exitCode = 2 // Blocks the command and shows the message above
    }
    break
  }
}
