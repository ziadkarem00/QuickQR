const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
const {preview}=await import(pathToFileURL(path.resolve('node_modules/vite/dist/node/index.js')));
const server=await preview({build:{outDir:path.resolve(process.argv[2])},preview:{host:'127.0.0.1',port:0,open:false}});
const browser=await chromium.launch({executablePath:process.env.TEST_BROWSER,headless:true});
try{
const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,acceptDownloads:true});
p.setDefaultTimeout(7000);
const origin='http://127.0.0.1:'+server.httpServer.address().port;
await p.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
await p.goto(origin);
const margin=p.getByLabel('Margin slider');
assert.equal(await margin.inputValue(),'4');
for(const [i,value] of ['https://example.com?item=7','https://example.com#review','https://example.com?item=7#review'].entries()){
 await p.fill('#url-input',value);await p.waitForTimeout(950);
 const event=p.waitForEvent('download');await p.getByRole('button',{name:/Download High-Res PNG/}).first().click();
 await (await event).saveAs(path.join(process.argv[2],'qr'+i+'.png'));
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
}
await margin.focus();await p.keyboard.press('ArrowLeft');assert.equal(await margin.inputValue(),'3');
console.log('Mobile PNG downloads, 4-module default and slider override passed');
}finally{await browser.close();server.httpServer.close()}
})().catch(e=>{console.error(e);process.exit(1)})
