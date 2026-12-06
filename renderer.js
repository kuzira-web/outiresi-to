export const designs={receipt:{label:'レシート風',font:'sans',size:23,bold:false,rule:'dashed',align:'left',margin:20,spacing:8},formal:{label:'正式な書類風',font:'serif',size:23,bold:false,rule:'solid',align:'left',margin:24,spacing:12},cute:{label:'かわいいデザイン',font:'sans',size:24,bold:false,rule:'dotted',align:'center',margin:24,spacing:10},simple:{label:'シンプル',font:'sans',size:24,bold:false,rule:'solid',align:'left',margin:20,spacing:8}};
export const limits={size:[18,34],margin:[8,40],spacing:[3,22]};
const W=384, MAX_H=24000;
export function renderReceipt(canvas,m,style,design){const ctx=canvas.getContext('2d');const x=style.margin, width=W-2*x;let y=x;const commands=[];
 const font=(size,bold)=>`${bold?'700':'400'} ${size}px ${style.font==='serif'?'serif':'sans-serif'}`;
 function measure(str,f){ctx.font=f;return ctx.measureText(str).width}
 function wrap(str,f,max){const result=[];for(const p of String(str).split('\n')){let line='';for(const char of Array.from(p)){if(line&&measure(line+char,f)>max){result.push(line);line=char}else line+=char}result.push(line)}return result}
 function text(str,{size=style.size,bold=style.bold,align=style.align}={}){const f=font(size,bold);for(const line of wrap(str,f,width)){commands.push({type:'text',line,f,align,y:y+size});y+=Math.ceil(size*1.24)+style.spacing}}
 function gap(n=8){y+=n}
 function rule(){if(style.rule==='none'){gap(5);return}y+=5;commands.push({type:'rule',y});y+=13}
 function amount(){const label=m.amountLabel; text(label,{size:Math.max(18,style.size-3),align:'center'});let size=42;while(size>22&&measure(m.amount,font(size,true))>width-12)size--;if(design==='formal'&&style.rule!=='none'){const top=y;gap(5);text(m.amount,{size,bold:true,align:'center'});commands.push({type:'frame',top,bottom:y});gap(7)}else text(m.amount,{size,bold:true,align:design==='simple'?'left':'center'})}
 function pair(k,v){text(`${k}：${v}`)}
 if(design==='cute')text('♡  ♡  ♡  ♡  ♡',{size:24,align:'center'});
 text(m.title,{size:Math.max(30,style.size+6),bold:true,align:design==='simple'?'left':'center'});
 if(design==='simple')rule();
 text(`${m.dateLabel}：${m.date}`,{size:Math.max(18,style.size-3),align:design==='formal'?'right':style.align});
 for(const [k,v] of m.people)if(v)pair(k,v);
 if(design!=='simple')rule();
 if(design==='receipt'&&m.items.length){text('【内訳】',{bold:true});for(const [n,v] of m.items)text(`${n}　${v}`);rule();amount()}else{amount();if(m.items.length){rule();text('【内訳】',{bold:true});for(const [n,v] of m.items)text(`${n}　${v}`)}}
 rule();for(const [k,v] of m.fields)pair(k,v);if(m.body.trim()){gap(5);text(m.body)}
 if(design==='cute'){gap(4);text('♡  ♡  ♡  ♡  ♡',{size:22,align:'center'})}else if(design==='receipt')rule();
 const h=Math.max(100,Math.ceil(y+x));if(h>MAX_H)throw new Error('RECEIPT_TOO_LONG');canvas.width=W;canvas.height=h;ctx.fillStyle='#fff';ctx.fillRect(0,0,W,h);ctx.fillStyle='#000';ctx.strokeStyle='#000';ctx.lineWidth=2;ctx.textBaseline='alphabetic';
 for(const c of commands){if(c.type==='text'){ctx.font=c.f;ctx.textAlign=c.align;ctx.fillText(c.line,c.align==='center'?W/2:c.align==='right'?W-x:x,c.y)}else if(c.type==='rule'){ctx.setLineDash(style.rule==='dashed'?[10,6]:style.rule==='dotted'?[2,5]:[]);ctx.beginPath();ctx.moveTo(x,c.y);ctx.lineTo(W-x,c.y);ctx.stroke();ctx.setLineDash([])}else if(c.type==='frame'){ctx.strokeRect(x,c.top,W-2*x,c.bottom-c.top)}}return h;
}
