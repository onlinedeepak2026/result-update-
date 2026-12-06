const categories=[
 ["Latest Jobs","💼"],["Results","🏆"],["Admit Card","🎫"],["Answer Key","🗝️"],
 ["Admission","🎓"],["Syllabus","📚"],["Latest News","📰"],["Government Schemes","🏛️"]
];
const samples=[
 {id:"demo1",category:"Latest Jobs",title:"Example: New Government Recruitment Notification",description:"Add the official recruitment details, eligibility, important dates and application link from the admin panel.",date:"2026-12-06",url:"https://www.india.gov.in/"},
 {id:"demo2",category:"Results",title:"Example: Examination Result Update",description:"This is sample content. Replace it with a verified result notice and official result link.",date:"2026-12-06",url:"https://www.india.gov.in/"},
 {id:"demo3",category:"Admit Card",title:"Example: Admit Card Information",description:"Publish the exam name, exam date and official admit card download link.",date:"2026-12-06",url:"https://www.india.gov.in/"}
];
let allPosts=[];
const api=window.RESULT_UPDATE_CONFIG?.API_URL||"";
const grid=document.getElementById("categoryGrid"),postsBox=document.getElementById("posts"),statusEl=document.getElementById("status");
categories.forEach(([name,emoji])=>{const b=document.createElement("button");b.className="cat";b.innerHTML=`<span class="cat-icon">${emoji}</span><b>${name}</b>`;b.addEventListener("click",()=>renderPosts(name));grid.appendChild(b)});
function safeText(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderPosts(category="",query=""){
 let data=allPosts.filter(p=>(!category||p.category===category)&&(!query||`${p.title} ${p.description} ${p.category}`.toLowerCase().includes(query.toLowerCase())));
 postsBox.innerHTML="";
 if(!data.length){postsBox.innerHTML='<div class="empty">No updates found. Please check again later.</div>';return}
 data.forEach(p=>{const el=document.createElement("article");el.className="post";let url=safeText(p.url||"#");el.innerHTML=`<div class="post-top"><span class="tag">${safeText(p.category)}</span><span class="muted">${safeText(p.date||"")}</span></div><h3>${safeText(p.title)}</h3><p>${safeText(p.description||"")}</p><div class="post-foot"><span>Result Update</span><a href="${url}" target="_blank" rel="noopener noreferrer">Open Official Link ↗</a></div>`;postsBox.appendChild(el)});
}
async function loadPosts(){
 if(!api){allPosts=samples;statusEl.textContent="Demo content • connect database to publish live posts";renderPosts();return}
 try{const r=await fetch(api+"?action=list");if(!r.ok)throw Error("Network error");const j=await r.json();if(!j.success)throw Error(j.message||"API error");allPosts=j.posts||[];statusEl.textContent=`${allPosts.length} updates`;renderPosts()}
 catch(e){allPosts=samples;statusEl.textContent="Could not load live data. Showing demo content.";renderPosts()}
}
document.getElementById("searchBtn").addEventListener("click",()=>renderPosts("",document.getElementById("searchInput").value.trim()));
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")renderPosts("",e.target.value.trim())});
loadPosts();
