const rgb = hex => hex.replace('#','').match(/.{2}/g).map(x=>parseInt(x,16));
const hex = c => '#'+c.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('').toUpperCase();
const blend=(fg,bg,a)=>rgb(fg).map((c,i)=>c*a+rgb(bg)[i]*(1-a));
const multiply=(a,b)=>rgb(a).map((c,i)=>c*rgb(b)[i]/255);
const luminance=c=>{const v=rgb(c).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contrast=(a,b)=>{const [hi,lo]=[luminance(a),luminance(b)].sort((x,y)=>y-x);return(hi+.05)/(lo+.05)};
const ink='#3A1230',plum='#5A2A4E',mauve='#7A4A6B',cream='#FFF3F8',panel='#3A1230';
const accents=['#FF6FA9','#F0508F','#FFB199','#C8B6FF','#9A7BFF','#BFEFDD'];
const ambient=['#FFE9F2',...accents.map(a=>hex(multiply('#FFE9F2',a)))];
const checks=[];
const add=(label,fg,bg,min=4.5)=>checks.push({label,fg,bg,min});
for(const bg of ambient)add(`primary ink on page/aurora ${bg}`,ink,bg);
for(const base of ambient){
 const soft=hex(blend('#FFFFFF',base,.34));
 const glass=hex(blend('#FFFFFF',base,.72));
 const cardA=hex(blend('#FFFFFF',base,.6));
 const cardB=hex(blend('#FFD6E8',base,.8));
 for(const [name,bg] of [['shared aurora section overlay',soft],['glass panel worst blend',glass],['clay light stop',cardA],['clay petal stop',cardB]]){
  add(`primary ink on ${name} over ${base}`,ink,bg);add(`body plum on ${name} over ${base}`,plum,bg);
 }
}
for(const bg of ['#FFE9F2','#FFF3F8','#FFD6E8','#FBC7DF'])add(`secondary mauve on ${bg}`,mauve,bg);
for(const bg of ['#FF6FA9','#F0508F','#FFB199','#C8B6FF'])add(`ink button label on ${bg}`,ink,bg);
add('cream ticker/footer text on plum panel',cream,panel);
add('white robot-chip text on plum panel',cream,panel);
add('project cover subtitle ink on white-glass worst blend',ink,hex(blend('#FFFFFF','#FF6FA9',.72)));
let failed=false;
for(const c of checks){const value=contrast(c.fg,c.bg);const pass=value>=c.min;console.log(`${value.toFixed(2)}:1 ${pass?'PASS':'FAIL'} ${c.label}`);if(!pass)failed=true;}
console.log(`Checked ${checks.length} foreground/background combinations.`);
if(failed)process.exitCode=1;
