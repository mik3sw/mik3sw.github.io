// Refreshes lib/data/github-activity.json from the GitHub API through the
// gh CLI (run `gh auth login` once). Usage: npm run activity
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const LOGIN = "mik3sw";
const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    }
    repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER, isFork: false) {
      totalCount
      nodes { stargazerCount }
    }
  }
}`;

const out = execFileSync("gh", ["api", "graphql", "-f", `query=${query}`, "-f", `login=${LOGIN}`], {
  encoding: "utf8",
});
const user = JSON.parse(out).data.user;
const calendar = user.contributionsCollection.contributionCalendar;

const data = {
  fetchedAt: new Date().toISOString().slice(0, 10),
  contributions: calendar.totalContributions,
  repositories: user.repositories.totalCount,
  stars: user.repositories.nodes.reduce((sum, repo) => sum + repo.stargazerCount, 0),
  days: calendar.weeks.flatMap((week) =>
    week.contributionDays.map((day) => ({ date: day.date, value: day.contributionCount }))
  ),
};

writeFileSync(new URL("../lib/data/github-activity.json", import.meta.url), JSON.stringify(data) + "\n");
console.log(`${data.contributions} contributions, ${data.repositories} repos, ${data.stars} stars`);
