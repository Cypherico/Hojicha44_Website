// Run from the site root: node render-source/export-geometry.js
// The source CAD-derived geometry is already part of this site.
const fs=require('fs'),vm=require('vm'),os=require('os'),path=require('path');
const source=fs.readFileSync('geometry.js','utf8');
for(const [key,expr] of [['batches','BATCHES'],['objects','MODEL.objects']])fs.writeFileSync(path.join(os.tmpdir(),`cy-v2-${key}.json`),JSON.stringify(vm.runInNewContext(source+';'+expr)));
