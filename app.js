const byId=id=>document.getElementById(id);
const fa=n=>n.toLocaleString("fa-IR");
const keyForProgress="unige-ml-labs-solved-v1";
let solved={};
try { solved=JSON.parse(localStorage.getItem(keyForProgress)) || {}; } catch {}
function add(parent,tag,value=""){
  const el=document.createElement(tag);
  value.split(/([A-Za-z][A-Za-z0-9_₀-₉ᵀ²‖−λγ()\[\] .,/+*=<>−-]*[A-Za-z0-9_₀-₉ᵀ²‖λγ)\]]|[A-Za-z])/g).forEach((part,i)=>{
    if(i%2){const isolated=document.createElement("bdi");isolated.dir="ltr";isolated.textContent=part;el.append(isolated);}
    else el.append(part);
  });
  parent.append(el);
  return el;
}
function update(index){
  const count=labs.filter((_,i)=>solved[i]).length;
  byId("progress").value=count;
  byId("status").textContent=fa(count)+" از "+fa(labs.length)+" لَب حل‌شده";
  byId("nav").querySelectorAll("a").forEach((a,i)=>{
    a.textContent=(solved[i]?"✓ ":"")+fa(i)+" · "+labs[i].title;
    if(i===index) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
}
function normalize(text){
  return text.trim().replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)-(d.charCodeAt(0)>=1776?1776:1632))).replace(/[−–]/g,"-").replace(/[٫,]/g,".");
}
function render(){
  const requested=Number(location.hash.slice(1));
  const index=Number.isInteger(requested)&&labs[requested]?requested:0;
  const {title,english,source,steps,knob,question}=labs[index];
  const parent=byId("lab");parent.replaceChildren();
  add(parent,"p","Lab "+index+" · "+english);add(parent,"h2",title);
  const list=add(parent,"ol");
  steps.forEach(([heading,body])=>{const step=add(list,"li");add(step,"h3",heading);add(step,"p",body);});
  const experiment=add(parent,"section");experiment.className="box";
  add(experiment,"h3","آزمایش تعاملی");
  const [name,min,max,initial,compute]=knob;
  const sliderLabel=add(experiment,"label",name);sliderLabel.htmlFor="knob";
  const slider=add(experiment,"input");
  Object.assign(slider,{id:"knob",type:"range",min,max,value:initial});
  const result=add(experiment,"output");result.setAttribute("aria-live","polite");
  const calculate=()=>{result.textContent=fa(Number(slider.value))+" · "+compute(Number(slider.value));};
  slider.oninput=calculate;calculate();
  const code=add(parent,"details");add(code,"summary","کد پایتون و روش اجرا");
  add(code,"p","با pip install numpy scikit-learn کتابخانه‌ها را نصب کن. فایل لَب را دانلود کن و با python lab"+index+".py اجرا کن.");
  const path="python/lab"+index+".py";
  const link=add(code,"a","دانلود فایل پایتون");link.href=path;link.download="";link.className="download";
  const pre=add(code,"pre","در حال بارگیری کد…");
  fetch(path).then(r=>{if(!r.ok)throw Error();return r.text();}).then(s=>pre.textContent=s).catch(()=>pre.textContent="کد داخل فایل دانلود قرار دارد.");
  showCoding(parent,index);
  const form=add(parent,"form");form.className="box";
  const [prompt,answer,hint,solution]=question;
  add(form,"h3","خودسنجی");
  const label=add(form,"label",prompt);label.htmlFor="answer";
  const input=add(form,"input");Object.assign(input,{type:"text",id:"answer",required:true});input.setAttribute("inputmode","decimal");
  const actions=add(form,"div");actions.className="buttons";
  add(actions,"button","بررسی جواب").type="submit";
  const help=add(actions,"button","راهنما");help.type="button";
  const feedback=add(form,"output",solved[index]?"قبلاً درست حل شده.":"");feedback.setAttribute("aria-live","polite");
  help.onclick=()=>feedback.textContent=hint;
  const reveal=add(form,"details");add(reveal,"summary","راه‌حل");add(reveal,"p",solution);
  form.onsubmit=event=>{
    event.preventDefault();
    const value=normalize(input.value);
    const correct=value!==""&&Number(value)===Number(answer);
    feedback.textContent=correct?"درسته! "+solution:"هنوز درست نیست. راهنما رو امتحان کن.";
    if(correct){solved[index]=true;try{localStorage.setItem(keyForProgress,JSON.stringify(solved));}catch{}update(index);}
  };
  const links=add(parent,"div");links.className="buttons";
  const official=add(links,"a","نوت‌بوک رسمی در AulaWeb");official.href="https://2026.aulaweb.unige.it/mod/resource/view.php?id="+source;
  if(index+1<labs.length){const next=add(links,"a","لَب بعدی");next.href="#"+(index+1);}
  update(index);
}
labs.forEach((lab,i)=>{const a=add(byId("nav"),"a",lab.title);a.href="#"+i;});
addEventListener("hashchange",render);
render();
