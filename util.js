const fs = require('fs');
const zipdir = require('zip-dir');
const path = require('path');
var pjson = require('./package.json')

const INFO_JSON_FILE = 'info.json';

function verifyStructure() {
    if (!fs.existsSync('site/index.html')) {
        console.log('site/index.html not found. Closing...');
        process.exit(1);
    }
    if (!fs.existsSync(INFO_JSON_FILE)) {
        console.log(`${INFO_JSON_FILE} not found`);
        createInfoJson();
    }
}

const infoJson = `{
  "title": "My PHD Document",
  "documentVersion": "1.0",
  "description": "A PHD info.json example.",
  "author": "PHD-Creator",
  "language": "en",
  "phdCreatorVersion": "${pjson.version}" }`;

function createInfoJson() {
    let data = JSON.parse(infoJson);
    data.creationDate = new Date();
    fs.writeFileSync(INFO_JSON_FILE, JSON.stringify(data, null, 2));
    console.log(path.join(process.cwd(), INFO_JSON_FILE));    
}

function createPhd(fileName) {
    verifyStructure();
    
    if(fileName.endsWith('.phd')){
        fileName = fileName.replace('.phd', '');
    }

    const zipFileName = `${fileName}.phd`;

    // Create folder to zip
    if (!fs.existsSync(fileName)) {
        fs.mkdirSync(fileName);
    }

    // Delete zip file if it already exists
    if (fs.existsSync(zipFileName)) {
        fs.rmSync(zipFileName, { recursive: true, force: true });
    }

    fs.cpSync('site', `${fileName}/site`, { recursive: true });
    fs.cpSync(INFO_JSON_FILE, `${fileName}/${INFO_JSON_FILE}`, { recursive: true });

    // Zip the new folder
    zipdir(path.join(process.cwd(), fileName), { saveTo: zipFileName }, (err, buffer) => {
        // Remove the temporary folder
        if (fs.existsSync(fileName)) {
            fs.rmSync(fileName, { recursive: true, force: true });
        }

        if(err){
            console.log(err);
        }else{
            console.log(path.join(process.cwd(), zipFileName));
        }
 
    });
}

module.exports = { createInfoJson, createPhd };