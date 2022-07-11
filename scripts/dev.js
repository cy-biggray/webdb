const minimist  = require('minimist');
const execa = require('execa');
const args = minimist(process.argv.slice(2));
console.log('vvv',args)
const target = args._.length?args._[0]:'webdb';
const formats = args.f;
const sourceMap = args.s || false;

execa('rollup',[
    '-wc',  // --watch --config
    '--environment',
    [
        `TARGET:${target}`,
        `FORMATS:${formats}`,
        `SOURCEMAP:${!!sourceMap}`

    ].filter(Boolean).join(',')

],{
    stdio:'inherit', //这个子进程的输出，是在我们命令行中输出
})




