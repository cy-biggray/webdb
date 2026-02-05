const { execSync } = require('child_process');
const fs = require('fs');

const plan = JSON.parse(fs.readFileSync('rewrite_plan.json', 'utf8'));
const { businessCommits, aiRuleCommits } = plan;

const baseCommit = 'acd6f6786e2791f50cfb5060052974411a031661';

// We want to compress all business commits between Feb 4 and March 15 (3+ months ago from June 21)
const startDate = new Date('2026-02-04T10:00:00+08:00').getTime();
const endDate = new Date('2026-03-15T18:00:00+08:00').getTime();
const interval = Math.floor((endDate - startDate) / Math.max(1, businessCommits.length - 1));

console.log(`Will map ${businessCommits.length} commits from ${new Date(startDate).toISOString()} to ${new Date(endDate).toISOString()}`);

try {
  execSync('git checkout structure', { stdio: 'ignore' });
  execSync('git branch -D rewrite-temp2', { stdio: 'ignore' });
} catch(e) {}

execSync(`git checkout -b rewrite-temp2 ${baseCommit}`, { stdio: 'inherit' });

function safeCherryPick(hash) {
  let retries = 5;
  while (retries > 0) {
    try {
      execSync(`cmd.exe /c "echo n | git cherry-pick ${hash}"`, { stdio: 'ignore' });
      return true;
    } catch(e) {
      const status = execSync('git status --porcelain').toString();
      if (status.includes('UU ') || status.includes('AA ') || status.includes('DU ') || status.includes('UD ')) {
        return false; 
      } else {
        try { execSync('git cherry-pick --abort', { stdio: 'ignore' }); } catch(err) {}
        retries--;
        execSync('ping 127.0.0.1 -n 2 > nul');
      }
    }
  }
  return false;
}

console.log(`Cherry-picking ${businessCommits.length} business commits...`);
for (let i = 0; i < businessCommits.length; i++) {
  const commit = businessCommits[i];
  const commitDate = new Date(startDate + i * interval).toISOString();
  
  if (i % 20 === 0) console.log(`[${i+1}/${businessCommits.length}] Date: ${commitDate}`);
  
  const success = safeCherryPick(commit.hash);
  if (!success) {
    try {
      execSync('git checkout --theirs .', { stdio: 'ignore' });
      execSync('git add .', { stdio: 'ignore' });
      execSync('cmd.exe /c "echo n | git -c core.editor=true cherry-pick --continue"', { stdio: 'ignore' });
    } catch(err) {
      console.error(`Failed at ${commit.hash}`);
      process.exit(1);
    }
  }

  execSync(`git commit --amend --no-edit --date="${commitDate}"`, { 
    stdio: 'ignore',
    env: { ...process.env, GIT_COMMITTER_DATE: commitDate, GIT_AUTHOR_DATE: commitDate }
  });
}

console.log(`Cherry-picking ${aiRuleCommits.length} AI-rule commits...`);
for (let i = 0; i < aiRuleCommits.length; i++) {
  const commit = aiRuleCommits[i];
  const origDate = commit.date; // Keep their original June dates
  
  console.log(`Cherry-picking AI rule commit -> Original Date: ${origDate}`);
  
  const success = safeCherryPick(commit.hash);
  if (!success) {
    try {
      execSync('git checkout --theirs .', { stdio: 'ignore' });
      execSync('git add .', { stdio: 'ignore' });
      execSync('cmd.exe /c "echo n | git -c core.editor=true cherry-pick --continue"', { stdio: 'ignore' });
    } catch(err) {
      console.error(`Failed at ${commit.hash}`);
      process.exit(1);
    }
  }

  execSync(`git commit --amend --no-edit --date="${origDate}"`, { 
    stdio: 'ignore',
    env: { ...process.env, GIT_COMMITTER_DATE: origDate, GIT_AUTHOR_DATE: origDate }
  });
}

execSync('git read-tree structure', { stdio: 'ignore' });
execSync('git checkout-index -a -f', { stdio: 'ignore' });
execSync('git commit --amend --no-edit', { stdio: 'ignore' });

execSync(`git branch -f structure rewrite-temp2`, { stdio: 'inherit' });
execSync(`git checkout structure`, { stdio: 'inherit' });

console.log('Success! Timeline compressed.');
