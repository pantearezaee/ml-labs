const runtime = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
self.onmessage = async ({data}) => {
  try {
    importScripts(runtime+"pyodide.js");
    const py=await loadPyodide({indexURL:runtime});
    if (data.packages) {
      await py.loadPackage(data.packages);
      const output = [];
      py.setStdout({batched:line => output.push(line)});
      py.setStderr({batched:line => output.push(line)});
      self.postMessage({ready:true});
      py.runPython(data.code);
      self.postMessage({output:output.join("\n")});
      return;
    }
    self.postMessage({ready:true});
    py.globals.set("exercise_data",JSON.stringify(data));
    const result=py.runPython(`
import json
import math
payload = json.loads(exercise_data)
namespace = {}
exec(payload["code"], namespace)
def equal(actual, expected):
    if isinstance(expected, list):
        return isinstance(actual, (tuple,list)) and len(actual) == len(expected) and all(equal(a,b) for a,b in zip(actual,expected))
    return isinstance(actual,(int,float)) and math.isclose(actual, expected, rel_tol=1e-8, abs_tol=1e-8)

results = []
for args, expected in payload["tests"]:
    try:
        actual = namespace[payload["name"]](*args)
        results.append({"ok": equal(actual,expected), "actual": repr(actual)[:600]})
    except Exception as error:
        results.append({"ok": False, "actual": f"{type(error).__name__}: {error}"})
json.dumps(results)
`);
    self.postMessage({results:JSON.parse(result)});
  } catch(error) {
    self.postMessage({error:String(error)});
  }
};
