const exercises = [
["تغییر برچسب","از روی گزارش نویز مشخص کن کدام برچسب باید برگردد. با zip آرایهٔ برچسب و ماسک را هم‌زمان بخوان. صفر با 1-y به یک و یک به صفر تبدیل می‌شود.","flip_labels","labels, mask","for label, change in zip(labels, mask):","برای هر جفت، اگر ماسک True بود 1-label وگرنه خود label را در لیست خروجی بگذار.","return [1-y if flip else y for y, flip in zip(labels, mask)]",[[[[0,1,1],[true,false,true]],[1,1,0]],[[[],[]],[]],[[[1,0],[false,true]],[1,1]]]],
["پیش‌بینی KNN","فاصلهٔ مربع‌شده با فاصلهٔ عادی همان ترتیب را می‌دهد. اندیس‌ها را با کلید فاصله مرتب کن، k تای اول را انتخاب کن، سپس رأی کلاس یک را بشمار.","predict_knn","points, labels, query, k","order = sorted(range(len(points)), key=lambda i: (points[i] - query) ** 2)","در این تمرین ویژگی یک‌بعدی است و k فرد است. اگر بیش از نصف رأی‌ها یک باشند، ۱ برگردان.","order = sorted(range(len(points)), key=lambda i: (points[i]-query)**2)\nreturn int(2 * sum(labels[i] for i in order[:k]) > k)",[[[[1,2,4,8],[0,0,1,1],3.2,3],0],[[[1,2,4,8],[0,0,1,1],3.2,1],1],[[[0,2,5],[1,1,0],4,3],1]]],
["ساخت اندیس‌های یک fold","تابع باید فقط اندیس‌ها را بسازد. با // اندازهٔ پایه را حساب کن. اگر تقسیم باقی‌مانده داشت، هر کدام از اولین foldها یک عضو اضافه می‌گیرند.","split_fold","n, k, fold","size, extra = divmod(n, k)","شروع validation برابر fold*size + min(fold,extra) است. خروجی [train, validation] است و اندیس fold از صفر شروع می‌شود.","size, extra = divmod(n, k)\nstart = fold*size + min(fold, extra)\nend = start + size + int(fold < extra)\nreturn [list(range(start)) + list(range(end,n)), list(range(start,end))]",[[[6,3,1],[[0,1,4,5],[2,3]]],[[5,2,0],[[3,4],[0,1,2]]],[[5,2,1],[[0,1,2],[3,4]]]]],
["وزن Ridge یک‌بعدی","در مدل بدون bias، کمینه کردن مجموع مربع خطا با جریمهٔ lambda*w² یک معادله برای w می‌دهد. صورت جمع ضرب x و y و مخرج جمع مربع x به‌علاوهٔ strength است.","ridge_weight","x, y, strength","numerator = sum(a*b for a,b in zip(x,y))","فرض کن مخرج مثبت است. برای x=[1,2] و y=[2,4] صورت ۱۰ و مجموع مربع x برابر ۵ است.","numerator = sum(a*b for a,b in zip(x,y))\nreturn numerator / (sum(a*a for a in x) + strength)",[[[[1,2],[2,4],5],1],[[[1,2],[2,4],0],2],[[[0,0],[2,4],2],0]]],
["یک قدم Logistic GD","برای هر نمونه ابتدا z=w*x و سپس احتمال را حساب کن. سهم هر نمونه در گرادیان (p-y)*x است. میانگین سهم‌ها را از وزن، با ضریب lr، کم کن.","gd_step","x, y, w, lr","from math import exp\np = 1 / (1 + exp(-w * x[0]))","تمرین یک وزن بدون bias دارد. ورودی خالی نیست و امتیازها در بازهٔ عددی معمول‌اند.","from math import exp\ngrad = sum((1/(1+exp(-w*a))-b)*a for a,b in zip(x,y))/len(x)\nreturn w - lr*grad",[[[[2],[1],0,.1],.1],[[[2,2],[1,0],0,.1],0],[[[1],[0],0,.2],-.1]]],
["ماتریس کرنل RBF","هر سطر مربوط به برداری از A و هر ستون مربوط به برداری از B است. فاصلهٔ دو بردار را با مجموع مربع تفاضل مختصات حساب کن و سپس exp را بگیر.","rbf_matrix","A, B, gamma","distance = sum((u-v)**2 for u,v in zip(a,b))","برای هر a یک سطر بساز. هر خانه exp(-gamma*distance) است.","from math import exp\nreturn [[exp(-gamma*sum((u-v)**2 for u,v in zip(a,b))) for b in B] for a in A]",[[[[[0]],[[0],[1]],1],[[1,Math.exp(-1)]]],[[[[1,1],[0,0]],[[1,0]],2],[[Math.exp(-2)],[Math.exp(-2)]]],[[[],[[0]],1],[]]]],
["گرادیان ReLU در Backprop","در مسیر برگشت، گرادیانی که از لایهٔ بعد آمده در مشتق ReLU ضرب می‌شود. در نقطهٔ صفر، قرارداد این تمرین مشتق صفر است.","relu_backward","z, upstream","for value, gradient in zip(z, upstream):","هر جا value مثبت است gradient را عبور بده و در بقیهٔ خانه‌ها صفر برگردان.","return [gradient if value > 0 else 0 for value, gradient in zip(z, upstream)]",[[[[-1,0,2],[5,6,7]],[0,0,7]],[[[2,3],[-1,4]],[-1,4]],[[[],[]],[]]]],
["کاهش ناخالصی درخت","Gini برای دو کلاس با نسبت p برابر 1-p²-(1-p)² است. ناخالصی تقسیم، میانگین وزن‌دار دو برگ است. وزن هر برگ سهم آن از تعداد نمونه‌هاست.","gini_gain","left, right","p = sum(left) / len(left)","تابع کمکی gini بساز. Gini والد روی left+right حساب می‌شود. هر دو برگ غیرخالی‌اند.","def gini(labels):\n    p = sum(labels)/len(labels)\n    return 1-p*p-(1-p)**2\nreturn gini(left+right) - (len(left)*gini(left)+len(right)*gini(right))/(len(left)+len(right))",[[[[0,0],[1,1]],.5],[[[0,1],[0,1]],0],[[[0],[1,1,1]],.375]]]
];
function showCoding(parent,index){
  const [title,lesson,name,args,example,hint,answer,tests]=exercises[index];
  const box=add(parent,"section");box.className="box";
  add(box,"h3","تمرین پایتون · "+title);
  add(box,"p",lesson);
  add(box,"pre").textContent=example;
  const label=add(box,"label","تابع را کامل کن");label.htmlFor="python-editor";
  const editor=add(box,"textarea");editor.id=label.htmlFor;editor.rows=7;editor.dir="ltr";editor.spellcheck=false;
  const key="ml-lab-python-"+index;
  const initial="def "+name+"("+args+"):\n    # TODO\n    pass";
  try{editor.value=localStorage.getItem(key)??initial;}catch{editor.value=initial;}
  editor.oninput=()=>{try{localStorage.setItem(key,editor.value);}catch{}};
  const run=add(box,"button","اجرای تست‌های پایتون");
  const out=add(box,"pre");out.setAttribute("role","status");out.hidden=true;
  const exampleAnswer="def "+name+"("+args+"):\n    "+answer.replaceAll("\n","\n    ");
  const guide=add(box,"details");add(guide,"summary","راهنمای حل");add(guide,"p",hint);
  const reveal=add(box,"details");add(reveal,"summary","راه‌حل نمونه");add(reveal,"pre").textContent=exampleAnswer;
  run.onclick=()=>{
    out.hidden=false;out.textContent="Loading Python…";run.disabled=true;
    const worker=new Worker("python-worker.js");
    const stop=(message)=>{worker.terminate();clearTimeout(timer);run.disabled=false;out.textContent=message;};
    let timer=setTimeout(()=>stop("Python load timed out."),60000);
    worker.onerror=event=>stop(event.message||"Python could not start.");
    worker.onmessage=({data})=>{
      if(data.ready){clearTimeout(timer);timer=setTimeout(()=>stop("Execution timed out."),4000);out.textContent="Running tests…";return;}
      if(data.error){stop(data.error);return;}
      const lines=data.results.map((r,i)=>(r.ok?"✓":"✗")+" "+name+"("+tests[i][0].map(x=>JSON.stringify(x)).join(", ")+")\n   expected: "+JSON.stringify(tests[i][1])+" | received: "+r.actual);
      stop(lines.join("\n"));
      if(data.results.every(r=>r.ok)){
        solved[index]=true;
        try{localStorage.setItem(keyForProgress,JSON.stringify(solved));}catch{}
        if(box.isConnected)update(index);
      }
    };
    worker.postMessage({code:editor.value,name,tests});
  };
}
