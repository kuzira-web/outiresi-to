export const kinds={
 receipt:{title:'領収書',roles:['支払人','受取人'],date:'受領日',purpose:'但し書き',amount:'領収金額',body:'上記金額を確かに受領しました。'},
 invoice:{title:'請求書',roles:['請求先','請求者'],date:'請求日',purpose:'請求内容',amount:'請求金額',body:'上記金額をご請求いたします。',extra:[['due','支払期限','date']]},
 loan:{title:'借用書',roles:['貸主','借主'],date:'借入日',purpose:'借入目的',amount:'借入金額',body:'上記金額を借り受けました。',extra:[['due','返済期限','date'],['terms','返済条件','text','terms']]},
 repayment:{title:'返済証明書',roles:['返済者','貸主'],date:'返済日',purpose:'返済内容',amount:'返済額',body:'上記金額の返済を確認しました。',extra:[['principal','借入額（円）','money'],['remaining','返済後の残額（円）','money']]},
 custody:{title:'預かり証',roles:['預け主','預かり主'],date:'預かり日',purpose:'預かり目的',amount:'預かり金額',body:'上記金額を確かにお預かりしました。',extra:[['due','返却予定日','date']]},
 payment:{title:'支払証明書',roles:['支払人','受取人'],date:'支払日',purpose:'支払内容',amount:'支払金額',body:'上記金額を支払いました。',extra:[['method','支払方法','select',['現金','振込','電子決済','その他']]]},
 settlement:{title:'立替金精算書',roles:['精算相手','立替者'],date:'精算日',purpose:'立替内容',amount:'精算金額',body:'上記の立替金について記録します。',extra:[['status','精算状況','select',['精算済み','未精算','一部精算']]]}
};
export const presetTypes={item:'明細項目',purpose:'内容・但し書き',note:'備考',terms:'返済条件',body:'本文'};
export const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
export const yen=n=>'￥'+Number(n).toLocaleString('ja-JP');
export const validMoney=s=>typeof s==='string'&&/^\d{1,12}$/.test(s)&&Number.isSafeInteger(Number(s));
export const validDate=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===s};
export const displayDate=s=>validDate(s)?`${Number(s.slice(0,4))}年${Number(s.slice(5,7))}月${Number(s.slice(8,10))}日`:s;
export const freshDraft=()=>({kind:'receipt',date:today(),a:'',b:'',mode:'simple',amount:'',items:[{name:'',price:''}],purpose:'',note:'',extra:{},body:kinds.receipt.body,edited:false,design:'receipt'});
export function amountOf(d){return d.mode==='detail'?d.items.reduce((s,i)=>s+(validMoney(i.price)?Number(i.price):0),0):validMoney(d.amount)?Number(d.amount):0}
export function validate(d){const k=kinds[d.kind], errs=[];if(!validDate(d.date))errs.push('日付を入力してください。');if(!d.a||!d.b)errs.push('両方の名前を選択してください。');else if(d.a===d.b)errs.push('異なる名前を選択してください。');if(d.mode==='simple'&&!validMoney(d.amount))errs.push('金額は0〜999,999,999,999円の整数で入力してください。');if(d.mode==='detail'&&(!d.items.length||d.items.some(i=>!i.name.trim()||!validMoney(i.price))))errs.push('すべての明細に項目名と有効な金額を入力してください。');if(amountOf(d)<=0||amountOf(d)>999999999999)errs.push('合計金額は1〜999,999,999,999円にしてください。');for(const [key,label,type] of k.extra||[]){const val=d.extra[key];if(val&&type==='money'&&!validMoney(val))errs.push(label+'を整数で入力してください。');if(val&&type==='date'&&!validDate(val))errs.push(label+'を確認してください。')}return errs}
export function documentModel(d){const k=kinds[d.kind];return {title:k.title,dateLabel:k.date,date:displayDate(d.date),people:[[k.roles[0],d.a],[k.roles[1],d.b]],amountLabel:k.amount,amount:yen(amountOf(d)),items:d.mode==='detail'?d.items.filter(i=>i.name.trim()||i.price).map(i=>[i.name,validMoney(i.price)?yen(i.price):'—']):[],fields:[[k.purpose,d.purpose],...(k.extra||[]).map(([key,label,type])=>[label.replace('（円）',''),d.extra[key]?(type==='date'?displayDate(d.extra[key]):type==='money'&&validMoney(d.extra[key])?yen(d.extra[key]):d.extra[key]):'']),['備考',d.note]].filter(([,v])=>v&&v.trim()),body:d.body}}
export function fullText(m){return [m.title,`${m.dateLabel}：${m.date}`,...m.people.filter(([,v])=>v).map(([k,v])=>`${k}：${v}`),'',`${m.amountLabel}：${m.amount}`,...(m.items.length?['','【内訳】',...m.items.map(([n,v])=>`${n}　${v}`)]:[]),...(m.fields.length?['',...m.fields.map(([k,v])=>`${k}：${v}`)]:[]),...(m.body.trim()?['',m.body]:[])].join('\n')}
