#!/usr/bin/env node

const { Command } = require('commander');
var pjson = require('./package.json')
const util = require('./util');

const program = new Command();

program
    .name('phd-creator')
    .description(`** PHD-Creator **
A command-line tool for generating .phd files.
Run 'phd-creator create' command from the root directory of your project.
The project root must contain a site/index.html file.
If an info.json file is not present, it will be automatically created.`)
    .version(pjson.version);

program
    .command('create [fileName]')
    .description('creates a .phd file')
    .action((str, opt) => {
        if (str) {
            util.createPhd(str);
        } else {
            util.createPhd('myProject');
        }
    });

program
    .command('create-info')
    .description('creates the info.json file with the current date')
    .action((str, opt) => {
        util.createInfoJson();
    });

program.parse(process.argv);
