// Fails when a pull request changes screens without showing it in the description.
// Reads everything from the API, so a re-run sees the description as it is now.
// To run it locally:
//   GITHUB_REPOSITORY=<owner>/<repo> PR_NUMBER=17 GITHUB_TOKEN=$(gh auth token) node .github/scripts/checkScreenshots.mjs

const { GITHUB_REPOSITORY, GITHUB_TOKEN, PR_NUMBER } = process.env
const pullRequestPath = `/repos/${GITHUB_REPOSITORY}/pulls/${PR_NUMBER}`

const screenFile = /^frontend\/src\/.*\.(tsx|css)$/
// Any image or video counts. Whether it shows the right thing is for the reviewer to judge.
const media = /!\[[^\]]*\]\(\s*<?https?:\/\/|<(img|video)\s[^>]*src=|^\s*https:\/\/github\.com\/user-attachments\/assets\/\S+\s*$/im
const noVisibleChange = /^[ \t>*_-]*no visible change[*_]*:[ \t*_]*[^\s*_<]/im

async function get(path) {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${GITHUB_TOKEN}` },
  })
  if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${path}`)
  return response.json()
}

async function getChangedFiles() {
  const files = []
  for (let page = 1; ; page++) {
    const batch = await get(`${pullRequestPath}/files?per_page=100&page=${page}`)
    files.push(...batch.map((file) => file.filename))
    if (batch.length < 100) return files
  }
}

const screens = (await getChangedFiles()).filter((file) => screenFile.test(file))
const { body } = await get(pullRequestPath)
const description = (body ?? '').replace(/<!--[\s\S]*?-->/g, '')

if (screens.length === 0) {
  console.log('No screens changed.')
} else if (media.test(description)) {
  console.log('The description shows the change.')
} else if (noVisibleChange.test(description)) {
  console.log('The description explains why nothing changes on screen.')
} else {
  console.log(`These files can change what people see:\n${screens.map((file) => `- ${file}`).join('\n')}`)
  console.log(
    '::error::Add screenshots or a recording to the description. ' +
      'If nothing changes on screen, add a line "No visible change: <reason>".',
  )
  process.exitCode = 1
}
