const entries=[];let update=()=>{};
export function log(level,code){ // Only fixed event codes, never raw exception messages or input values.
 if(!/^[A-Z0-9_ :×.-]{1,100}$/.test(code))code='UNCLASSIFIED_EVENT';
 entries.push(`${new Date().toISOString()} [${level}] ${code}`);if(entries.length>1000)entries.shift();update();
}
export const logs=()=>entries.join('\n');export const count=()=>entries.length;
export function clearLogs(){entries.length=0;update()}
export function onLog(fn){update=fn}
window.addEventListener('error',()=>log('ERROR','JAVASCRIPT_ERROR'));
window.addEventListener('unhandledrejection',()=>log('ERROR','UNHANDLED_REJECTION'));
