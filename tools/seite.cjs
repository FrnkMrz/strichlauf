// Opens the demo page in Chromium for the tools.
const server=require('../demo/server.cjs'),{chromium}=require('playwright');
module.exports=async work=>{
  await new Promise(done=>server.listen(0,'127.0.0.1',done));
  const browser=await chromium.launch();
  const open=async(width=1200)=>{
    const page=await browser.newPage({viewport:{width,height:700},locale:'de-DE'});
    page.on('pageerror',e=>{if(!/^ResizeObserver loop completed/.test(e.message)){console.error('Fehler: '+e.message);process.exitCode=1}});
    await page.goto('http://127.0.0.1:'+server.address().port+'/?lauf=1');
    await page.waitForFunction(()=>document.querySelector('#story[title] svg[viewBox]'));
    await page.evaluate(()=>{if(story.playing)document.getElementById('story').click()});
    return page;
  };
  // The strip as wide as asked for. 503 is what MissingMile has in a window of 1280.
  const strip=async width=>{
    const page=await open(),rest=await page.evaluate(()=>innerWidth-document.getElementById('story').clientWidth);
    await page.setViewportSize({width:rest+width,height:700});
    await page.waitForFunction(w=>document.getElementById('story').clientWidth===w&&+document.querySelector('#story svg').getAttribute('viewBox').split(' ')[2]===w/1.05,width);
    return page;
  };
  try{await work({open,strip})}finally{await browser.close();server.close()}
};
