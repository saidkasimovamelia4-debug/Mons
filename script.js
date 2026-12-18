const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if(menu){menu.addEventListener("click", ()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"✕":"☰";});}
const routes = {
  forest:{title:"Зимняя прогулка",duration:"2–3 часа",price:"500 000 сум",description:"Неспешная прогулка по заснеженному лесу и остановки на красивых смотровых площадках."},
  panorama:{title:"Панорамы гор",duration:"Полдня",price:"1 000 000 сум",description:"Маршрут для знакомства с зимними пейзажами, фотографиями и тихими горными видами."},
  valley:{title:"День в горах",duration:"1 день",price:"1 500 000 сум",description:"День на природе с прогулками по оборудованным тропам, отдыхом и посещением живописных мест."},
  lake:{title:"К горному озеру",duration:"1 день",price:"1 200 000 сум",description:"Путешествие к тихому горному озеру, если сезон и состояние доступных маршрутов позволяют."}
};
const articles = {
  first:{title:"Первое зимнее путешествие",image:"assets/trails.webp",body:["Зимняя природа совсем другая: снег приглушает звуки, а знакомые пейзажи становятся особенно выразительными.","Начните с короткой прогулки по открытой и оборудованной тропе. Заранее узнайте местные условия и выбирайте комфортный темп. Красота гор не требует спешки.","Перед поездкой проверьте прогноз погоды и уточните маршрут у местного организатора."]},
  second:{title:"Что взять с собой в горы",image:"assets/gear.webp",body:["Комфортная поездка начинается с продуманного багажа. Возьмите тёплую одежду, подходящую обувь, воду, заряженный телефон и необходимые личные вещи.","Уточните у организатора, какое снаряжение требуется именно для выбранного маршрута. Не забудьте запас времени для отдыха и возвращения.","Для фотографий пригодятся запасная батарея и небольшой рюкзак."]},
  third:{title:"Увидеть горы по-новому",image:"assets/journal.webp",body:["Путешествие не обязательно должно быть дальним. Даже спокойная прогулка с видом на горы может стать ярким событием.","Выберите место, где хочется задержаться: заснеженный лес, открытая долина или берег озера. Сделайте несколько снимков, а затем отложите телефон и просто посмотрите вокруг.","Относитесь к природе бережно: не оставляйте мусор и придерживайтесь разрешённых маршрутов."]}
};
function getPlans(){try{return JSON.parse(localStorage.getItem("vysota-plans")||"[]")}catch{return []}}
function savePlans(plans){localStorage.setItem("vysota-plans",JSON.stringify(plans))}
function renderPlans(){const el=document.querySelector("#plan-list");if(!el)return;el.replaceChildren();const plans=getPlans();if(!plans.length){el.textContent="Пока нет сохранённых планов. Выберите маршрут и дату.";return}plans.forEach((plan,index)=>{const item=document.createElement("div");item.className="plan";const text=document.createElement("div");const strong=document.createElement("strong");strong.textContent=plan.title;const details=document.createElement("p");details.textContent=plan.date.split("-").reverse().join(".")+" · "+plan.people+" чел.";text.append(strong,details);const btn=document.createElement("button");btn.textContent="Удалить";btn.onclick=()=>{const changed=getPlans();changed.splice(index,1);savePlans(changed);renderPlans()};item.append(text,btn);el.append(item)})}
const dlg=document.querySelector("#route-dialog");let currentRoute=null;
document.querySelectorAll("[data-route]").forEach(btn=>btn.addEventListener("click",()=>{currentRoute=routes[btn.dataset.route];document.querySelector("#route-name").textContent=currentRoute.title;document.querySelector("#route-description").textContent=currentRoute.description+" "+currentRoute.duration+" · "+currentRoute.price;document.querySelector("#route-status").textContent="";dlg.showModal()}));
if(dlg){const date=document.querySelector("#date");const today=new Date();date.min=today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0")+"-"+String(today.getDate()).padStart(2,"0");date.value=date.min;document.querySelector("#route-form").addEventListener("submit",event=>{event.preventDefault();const plans=getPlans();plans.push({title:currentRoute.title,date:date.value,people:document.querySelector("#people").value});savePlans(plans);document.querySelector("#route-status").textContent="Маршрут сохранён в разделе «Мои планы». Это не реальное бронирование.";renderPlans()});}
document.querySelectorAll("[data-close]").forEach(btn=>btn.addEventListener("click",()=>btn.closest("dialog").close()));
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-pressed","false")});btn.classList.add("active");btn.setAttribute("aria-pressed","true");document.querySelectorAll(".tour-card").forEach(card=>card.hidden=btn.dataset.filter!=="all"&&card.dataset.duration!==btn.dataset.filter)}));
const articleDialog=document.querySelector("#article-dialog");
document.querySelectorAll("[data-article]").forEach(btn=>btn.addEventListener("click",()=>{const article=articles[btn.dataset.article];document.querySelector("#article-title").textContent=article.title;document.querySelector("#article-picture").src=article.image;document.querySelector("#article-picture").alt=article.title;const content=document.querySelector("#article-body");content.replaceChildren(...article.body.map(t=>{const p=document.createElement("p");p.textContent=t;return p}));articleDialog.showModal()}));
const contactForm=document.querySelector("#contact-form");
if(contactForm){
  const formStatus=document.querySelector("#contact-status");
  contactForm.addEventListener("submit",function(e){
    e.preventDefault();
    formStatus.classList.remove("error");
    const data=Object.fromEntries(new FormData(contactForm));
    try{
      if(!data.name.trim()||!data.message.trim()){
        throw new Error("Заполните имя и сообщение.");
      }
      const requests=getRequests();
      requests.unshift({
        id:crypto.randomUUID(),
        name:data.name.trim(),
        email:data.email.trim(),
        topic:data.topic,
        message:data.message.trim(),
        status:"new",
        created_at:new Date().toISOString()
      });
      saveRequests(requests);
      contactForm.reset();
      formStatus.textContent="Заявка сохранена в этом браузере. Посмотрите её в разделе «Сохранённые заявки».";
    }catch(error){
      formStatus.classList.add("error");
      formStatus.textContent=error.message||"Не удалось сохранить заявку.";
    }
  });
}
renderPlans();
