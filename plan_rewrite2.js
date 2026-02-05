const { execSync } = require('child_process');
const fs = require('fs');

const logOutput = execSync('git log --no-merges --topo-order --reverse --format="%H|||%cI|||%s" acd6f6786e2791f50cfb5060052974411a031661..HEAD').toString();
const lines = logOutput.trim().split('\n').filter(Boolean);
const aiRuleCommits = [];
const businessCommits = [];
for (const line of lines) {
  const [hash, date, subject] = line.split('|||');
  if (hash.startsWith('db70ca3') || hash.startsWith('1b99f28')) {
    aiRuleCommits.push({ hash, date, subject });
  } else {
    businessCommits.push({ hash, date, subject });
  }
}
fs.writeFileSync('rewrite_plan.json', JSON.stringify({ aiRuleCommits, businessCommits }, null, 2));
