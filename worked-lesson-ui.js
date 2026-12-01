function showWorkedLesson(parent,index) {
  const {intro, experiment, cells, code, output, packages} = workedLessons[index];
  const lines = code.split("\n");
  const section = add(parent,"section");
  add(section,"h3","آموزش قدم‌به‌قدم کد");
  add(section,"p",intro);
  const walkthrough = add(section,"ol");
  walkthrough.className = "code-walkthrough";
  for (const [first,last,explanation] of cells) {
    const cell = add(walkthrough,"li");
    add(cell,"small",first === last ? "خط " + fa(first) : "خط " + fa(first) + " تا " + fa(last));
    add(cell,"pre").textContent = lines.slice(first-1,last).join("\n");
    add(cell,"p",explanation);
  }

  const console = add(section,"section");
  console.className = "box lesson-console";
  add(console,"h3","اجرا و تغییر مثال");
  add(console,"p",experiment);
  const label = add(console,"label","کد کامل مثال");
  label.htmlFor = "worked-example-code";
  const editor = add(console,"textarea");
  Object.assign(editor,{id:label.htmlFor,dir:"ltr",rows:Math.min(lines.length,16),spellcheck:false,value:code});
  const actions = add(console,"div");
  actions.className = "buttons";
  const run = add(actions,"button","اجرای مثال");
  const reset = add(actions,"button","بازگردانی کد مثال");
  reset.onclick = () => { editor.value = code; };
  const download = add(actions,"a","دانلود فایل پایتون");
  Object.assign(download,{href:"python/lab"+index+".py",download:"",className:"download"});
  const status = add(console,"output");
  status.setAttribute("role","status");
  const result = add(console,"pre");
  result.hidden = true;
  const sample = add(console,"details");
  add(sample,"summary","خروجی اجرای کد اولیه");
  add(sample,"pre").textContent = output;

  run.onclick = () => {
    run.disabled = true;
    result.hidden = true;
    status.textContent = "در حال بارگیری پایتون و کتابخانه‌ها…";
    const worker = new Worker("python-worker.js?v=walkthrough-1");
    const stop = (message, text = "") => {
      clearTimeout(timer);
      worker.terminate();
      run.disabled = false;
      status.textContent = message;
      result.textContent = text;
      result.hidden = !text;
    };
    let timer = setTimeout(() => stop("بارگیری طول کشید. دوباره اجرا کن یا فایل پایتون را دانلود کن."),90000);
    worker.onerror = () => stop("اجرای پایتون در مرورگر شروع نشد.");
    worker.onmessage = ({data}) => {
      if (data.ready) {
        clearTimeout(timer);
        timer = setTimeout(() => stop("زمان اجرای کد تمام شد."),15000);
        status.textContent = "در حال اجرای مثال…";
      } else if (data.error) {
        stop("اجرا با خطا روبه‌رو شد.",data.error);
      } else {
        stop("اجرا تمام شد.",data.output || "کد چیزی چاپ نکرد.");
      }
    };
    worker.postMessage({code:editor.value,packages});
  };
}
