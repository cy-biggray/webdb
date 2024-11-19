const { spawnSync, spawn } = require('child_process');
const { message, talk } = require('.');
const { STATUS } = require('./constants');

function skipStdErr(stderr, skip = false) {
  if (skip) {
    return true;
  }
  if (!stderr) return true;
  if (Buffer.isBuffer(stderr)) {
    stderr = stderr.toString();
  }
  if (
    stderr.includes('Debugger listening on ws://') ||
    stderr.includes('warning:') ||
    stderr.includes('npm notice') ||
    stderr.includes('remote: Powered')
  ) {
    message(`stderr: ${stderr}`, STATUS.WARNING);
    return true;
  }
  // todo... Temporary solution)
  if (stderr.includes('Circular dependency')) {
    message(`stderr: ${stderr}`, STATUS.WARNING);
    return true;
  }
  // npm run link warning
  if (stderr.includes('npm run lint')) {
    message(`stderr: ${stderr}`, STATUS.WARNING);
    return true;
  }

  if (stderr.includes('Everything up-to-date')) {
    message(`stderr: ${stderr}`, STATUS.WARNING);
    return true;
  }
  // lint-staged  skip
  if (/lint-staged/.test(stderr)) {
    message(`stderr: ${stderr}`, STATUS.WARNING);
    return true;
  }

  return false;
}

function exec(command = '') {
  return new Promise((resolve, reject) => {
    let param = Array.from(arguments) || [];
    let writeContent = '';
    if (!param.length) return resolve(writeContent);

    let lastArg = param.pop();
    if (Object.prototype.toString.call(lastArg) !== '[object Object]') {
      param.push(lastArg);
      lastArg = {};
    }
    if (param.length <= 1) {
      const list = param[0].split(' ').filter(Boolean);
      command = list.shift();
      param = [command, list];
    }
    const args = param.slice(1);

    const child = spawn(command, ...args, {
      stdio: 'pipe',
      shell: true,
      ...lastArg
    });

    const { stdout, stderr } = child || {};
    if (stdout) {
      stdout.setEncoding('utf-8');
      stdout.on('data', data => {
        writeContent += '\n' + data;
        process.stdout.write(data);
      });
    }

    child.on('error', data => {
      process.stderr.write(
        talk(
          `An error occurred when the command was executed: ${data}`,
          STATUS.ERROR
        )
      );
      reject(data);
    });
    if (stderr) {
      stderr.on('data', data => {
        process.stderr.write(
          talk(
            `An error occurred when the command was executed: ${data}`,
            STATUS.ERROR
          )
        );
      });
    }

    child.on('close', code => {
      if (code !== 0) {
        message(`CCommand interrupt exit: code:${code}`);
        reject(code);
        process.exit(1);
      }
      resolve(writeContent);
    });
  });
}

async function run(command) {
  return await exec('npm run ' + command);
}

function execSync(command = '') {
  let param = Array.from(arguments) || [];
  if (!param.length) return '';

  let lastArg = param.pop();
  if (Object.prototype.toString.call(lastArg) !== '[object Object]') {
    param.push(lastArg);
    lastArg = {};
  }
  if (param.length <= 1) {
    const list = param[0].split(' ').filter(Boolean);
    command = list.shift();
    param = [command, list];
  }
  const args = param.slice(1);

  try {
    const { stdout, stderr } = spawnSync(command, ...args, {
      stdio: 'pipe',
      shell: true,
      encoding: 'utf-8',
      ...lastArg
    });
    process.stdout.write(stdout);
    process.stderr.write(
      talk(
        `An error occurred when the command was executed: ${stderr}`,
        STATUS.ERROR
      )
    );
    return stdout;
  } catch (error) {
    throw new Error(
      talk(
        `An error occurred when the command was executed: ${error}`,
        STATUS.ERROR
      )
    );
  }
}

module.exports = {
  run,
  exec,
  execSync
};
