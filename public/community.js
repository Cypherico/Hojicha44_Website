// Live public history is optional; the labelled branch diagram is a contribution example, not a fake history.
let historyRequested=false;
async function loadCommits(){if(historyRequested)return;historyRequested=true;if(location.protocol==='file:')return;try{const r=await fetch('https://api.github.com/repos/cypherico/hojicha44/commits?per_page=3',{headers:{Accept:'application/vnd.github+json'}});if(!r.ok)return;const commits=await r.json();if(!Array.isArray(commits)||!commits.length)return;const recent=document.getElementById('recent'),label=document.createElement('span');label.className='recent-title';label.textContent='Recent commits · main';recent.replaceChildren(label);for(const item of commits){const link=document.createElement('a');link.className='commit';link.href='https://github.com/cypherico/hojicha44/commit/'+encodeURIComponent(item.sha);link.target='_blank';link.rel='noopener';const hash=document.createElement('code');hash.textContent=item.sha.slice(0,7);link.append(hash,document.createTextNode(item.commit.message.split('\n')[0]));link.title=item.commit.message.split('\n')[0];recent.append(link)}}catch{}}
// Same-origin serverless endpoint; no provider credentials in the browser.
const mailForm=document.getElementById('mailform'),mailStatus=document.getElementById('mailstatus');
mailForm.addEventListener('submit',async e=>{
 e.preventDefault(); if(!mailForm.reportValidity())return;
 if(location.protocol==='file:'){mailStatus.textContent='Local preview — deploy to Vercel to enable signup.';return;}
 const button=mailForm.querySelector('button'); if(button.disabled)return;
 button.disabled=true;mailStatus.textContent='Submitting…';
 try{
  const data=new URLSearchParams(new FormData(mailForm));
  const response=await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded','Accept':'application/json'},body:data.toString()});
  const result=await response.json();
  if(!response.ok || !result.ok){mailStatus.textContent=typeof result.message==='string'?result.message:'Signup is unavailable right now. Please try again later.';return;}
  mailStatus.textContent=result.message;mailForm.reset();
 }catch{mailStatus.textContent='Signup is unavailable right now. Please try again later.';}finally{button.disabled=false;}
});
