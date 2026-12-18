const menu=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(menu)menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"✕":"☰"});
let requests=[];
let currentFilter="all";
const list=document.querySelector("#inbox-list");
const status=document.querySelector("#inbox-status");
const refresh=document.querySelector("#refresh-inbox");
function element(tag,className,text) {
  const item=document.createElement(tag);
  if(className)item.className=className;
  if(text!==undefined)item.textContent=text;
  return item;
}
function formatDate(value) {
  return new Intl.DateTimeFormat("ru-RU",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Tashkent"}).format(new Date(value));
}
function render(){
  list.replaceChildren();
  const visible=requests.filter(item=>currentFilter==="all"||item.status===currentFilter);
  const newCount=requests.filter(item=>item.status==="new").length;
  status.textContent=requests.length?"Всего: "+requests.length+" · Новых: "+newCount:"Сохранённых заявок пока нет.";
  if(!visible.length&&requests.length)list.append(element("p","","В этой категории нет заявок."));
  for(const item of visible){
    const article=element("article","inbox-card");
    const head=element("div","inbox-card-header");
    const info=element("div");
    const title=element("h2","",item.topic);
    const meta=element("p","inbox-meta",item.name+" · "+formatDate(item.created_at));
    const mail=element("p","inbox-meta",item.email);
    info.append(title,meta,mail);
    const badge=element("span","inbox-label "+item.status,item.status==="new"?"Новая":"Обработана");
    head.append(info,badge);
    const message=element("p","inbox-message",item.message);
    const controls=element("div","inbox-card-actions");
    const mark=element("button","button small",item.status==="new"?"Отметить обработанной":"Вернуть в новые");
    mark.addEventListener("click",()=>{
      try{
        const saved=getRequests();
        const request=saved.find(r=>r.id===item.id);
        if(request){
          request.status=request.status==="new"?"handled":"new";
          saveRequests(saved);
        }
        load();
      }catch(error){status.textContent=error.message;}
    });
    const remove=element("button","button secondary small","Удалить");
    remove.addEventListener("click",()=>{
      if(!confirm("Удалить сохранённую заявку?")) return;
      try{
        saveRequests(getRequests().filter(r=>r.id!==item.id));
        load();
      }catch(error){status.textContent=error.message;}
    });
    controls.append(mark,remove);
    article.append(head,message,controls);
    list.append(article);
  }
}
function load(){
  try{
    requests=getRequests();
    render();
  }catch(error){status.textContent=error.message;}
}
document.querySelectorAll("[data-status]").forEach(button=>button.addEventListener("click",()=>{
  currentFilter=button.dataset.status;
  document.querySelectorAll("[data-status]").forEach(b=>{
    const active=b===button;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));
  });
  render();
}));
refresh.addEventListener("click",load);
load();
