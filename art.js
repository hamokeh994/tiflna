/* All drawings are original flat SVG shapes. ART.x() returns markup. */
var ART=(function(){
function svg(vb,b,c){return '<svg class="'+(c||'art')+'" viewBox="'+vb+'" aria-hidden="true" focusable="false">'+b+'</svg>'}
function leaf(x,y,r,f,s){return '<path transform="translate('+x+' '+y+') rotate('+r+') scale('+(s||1)+')" d="M0 0C6-9 16-10 24-4C17 5 7 7 0 0Z" fill="'+(f||'#8fb79a')+'"/>'}
function flower(x,y,s,c,m){var o='';for(var i=0;i<5;i++)o+='<ellipse cx="0" cy="-8" rx="5.6" ry="7.6" transform="rotate('+i*72+')" fill="'+c+'"/>';return '<g transform="translate('+x+' '+y+') scale('+s+')">'+o+'<circle r="4.4" fill="'+(m||'#f7c969')+'"/></g>'}
function heart(x,y,s,c){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 6C-14-4-9-15-1.500-11.500Q-.5-11 0-9.500Q.5-11 1.500-11.500C9-15 14-4 0 6Z" fill="'+c+'"/>'}
function stem(d,c){return '<path d="'+d+'" fill="none" stroke="'+(c||'#8fb79a')+'" stroke-width="2.600" stroke-linecap="round"/>'}

/* curled baby, drawn around 0,0, about 120 units tall */
function baby(){
 var sk='#f8cdb6',sh='#efb59b';
 return '<g>'
 +'<path d="M-14-30C-50-22-62 22-38 48C-18 68 26 66 40 44C50 26 36 8 14 2Z" fill="'+sk+'"/>'
 +'<path d="M-38 48C-18 68 26 66 40 44C20 54-14 56-38 48Z" fill="'+sh+'" opacity=".55"/>'
 +'<path d="M-6 44C6 18 34 14 44 28C52 40 38 50 24 48" fill="'+sk+'" stroke="'+sh+'" stroke-width="2.500" stroke-linecap="round"/>'
 +'<path d="M24 48C34 46 50 50 50 57C50 64 32 63 22 60Z" fill="'+sk+'" stroke="'+sh+'" stroke-width="2.500" stroke-linejoin="round"/>'
 +'<circle cx="10" cy="-32" r="37" fill="'+sk+'"/>'
 +'<path d="M-18-56C-8-74 24-76 34-60C22-66 8-62 2-54C-4-62-12-60-18-56Z" fill="#8a5a4a"/>'
 +'<path d="M8-69C4-80 16-84 18-76" fill="none" stroke="#8a5a4a" stroke-width="3" stroke-linecap="round"/>'
 +'<circle cx="-15" cy="-26" r="7.500" fill="'+sk+'" stroke="'+sh+'" stroke-width="2.500"/>'
 +'<path d="M8-32Q14-26 20-32M32-32Q37-27 42-33" fill="none" stroke="#6b3f4a" stroke-width="2.600" stroke-linecap="round"/>'
 +'<circle cx="11" cy="-19" r="6" fill="#f39aa8" opacity=".6"/><circle cx="38" cy="-20" r="5" fill="#f39aa8" opacity=".6"/>'
 +'<path d="M21-16Q26-11 31-16" fill="none" stroke="#b5566b" stroke-width="2.600" stroke-linecap="round"/>'
 +'<path d="M-14 14C0 24 18 16 27 5" fill="none" stroke="'+sh+'" stroke-width="17" stroke-linecap="round"/>'
 +'<path d="M-14 14C0 24 18 16 27 5" fill="none" stroke="'+sk+'" stroke-width="13" stroke-linecap="round"/>'
 +'</g>';
}
function garden(){
 return stem('M22 196C14 160 20 128 34 104')+leaf(20,164,-150,'#a9cdb2')+leaf(20,150,-30,'#8fb79a')+leaf(26,124,-140,'#8fb79a')
 +stem('M218 196C228 160 222 126 208 100')+leaf(221,166,-30,'#a9cdb2')+leaf(222,148,-160,'#8fb79a')+leaf(216,122,-40,'#8fb79a')
 +flower(36,96,1.5,'#f3a6ba')+flower(12,140,1,'#cdb4e6')+flower(206,92,1.35,'#cdb4e6')+flower(230,136,1.05,'#f7b9a0')+flower(42,184,1.15,'#fff')+flower(200,186,1.25,'#f3a6ba')
}
/* womb scene: the baby grows with the week */
function womb(w){
 var s=.42+Math.max(0,Math.min(36,(w||4)-4))/36*.66;
 return svg('-12 0 264 214',garden()
 +'<path d="M120 12C176 12 204 56 200 106C196 160 164 202 120 202C76 202 44 160 40 106C36 56 64 12 120 12Z" fill="#f6b3c3"/>'
 +'<path d="M120 26C166 26 190 62 186 107C182 153 156 188 120 188C84 188 58 153 54 107C50 62 74 26 120 26Z" fill="#fbd3db"/>'
 +'<path d="M120 40C156 40 176 70 172 108C168 146 148 174 120 174C92 174 72 146 68 108C64 70 84 40 120 40Z" fill="#fde6ea"/>'
 +'<path d="M118 '+(110+18*s)+'C96 '+(130+18*s)+' 84 150 98 166C106 176 116 172 122 187" fill="none" stroke="#ee9db0" stroke-width="5" stroke-linecap="round"/>'
 +'<g class="float"><g transform="translate(118 108) scale('+s.toFixed(3)+')">'+baby()+'</g></g>'
 +heart(170,42,.8,'#fff')+heart(72,54,.55,'#fff'),'art womb');
}

/* ---- size comparison drawings, 100x100 ---- */
function hl(x,y,r){return '<ellipse cx="'+x+'" cy="'+y+'" rx="4.500" ry="10" transform="rotate('+(r||25)+' '+x+' '+y+')" fill="#fff" opacity=".45"/>'}
function round(c,o){o=o||{};var r=o.r||30;return '<ellipse cx="50" cy="56" rx="'+(o.rx||r)+'" ry="'+r+'" fill="'+c+'"/>'+(o.x||'')+hl(50-(o.rx||r)*.5,48)+(o.nostem?'':'<path d="M50 '+(58-r)+'q1-8 5-12" stroke="#8a6a4a" stroke-width="3.500" fill="none" stroke-linecap="round"/>'+leaf(53,50-r,-10))}
function seeds(c,rx,ry){var p=[[50,52,20],[32,40,-30],[68,38,60],[36,68,80],[66,68,-15]],o='';p.forEach(function(q){o+='<ellipse cx="'+q[0]+'" cy="'+q[1]+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+q[2]+' '+q[0]+' '+q[1]+')" fill="'+c+'"/>'});return o}
function pearS(c,x){return '<path d="M50 18C62 18 62 34 66 44C72 56 80 62 76 76C72 90 28 90 24 76C20 62 28 56 34 44C38 34 38 18 50 18Z" fill="'+c+'"/>'+(x||'')+hl(38,64)}
function head(c1,c2,c3){var o='';[[30,44],[70,44],[24,62],[76,62],[38,30],[62,30],[50,74]].forEach(function(p){o+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="18" fill="'+c1+'"/>'});return o+'<circle cx="50" cy="56" r="27" fill="'+c2+'"/><path d="M50 80V38M50 62L36 48M50 62L64 48M50 72L34 64M50 72L66 64" stroke="'+c3+'" stroke-width="2.600" stroke-linecap="round" fill="none"/>'}
function tall(c1,c2){return '<path d="M50 88C30 78 18 46 30 18C38 8 62 8 70 18C82 46 70 78 50 88Z" fill="'+c1+'"/><path d="M50 88C40 72 36 46 42 24H58C64 46 60 72 50 88Z" fill="'+c2+'"/><path d="M50 84V28M50 60L36 42M50 60L64 42" stroke="'+c1+'" stroke-width="2.600" fill="none" stroke-linecap="round"/>'}
function melon(c,s,st){return round(c,{r:32,rx:36,nostem:st,x:'<path d="M50 24C36 40 36 72 50 88M50 24C64 40 64 72 50 88M32 30C18 46 20 70 32 82M68 30C82 46 80 70 68 82" stroke="'+s+'" stroke-width="3" fill="none" stroke-linecap="round"/>'})}
function long(c,x){return '<g transform="rotate(38 50 50)"><rect x="37" y="12" width="26" height="78" rx="13" fill="'+c+'"/>'+(x||'')+'</g>'}
function pump(c,d,g){return '<ellipse cx="28" cy="58" rx="20" ry="25" fill="'+d+'"/><ellipse cx="72" cy="58" rx="20" ry="25" fill="'+d+'"/><ellipse cx="50" cy="58" rx="21" ry="29" fill="'+c+'"/><path d="M50 30q-2-10 6-14" stroke="'+g+'" stroke-width="6" fill="none" stroke-linecap="round"/>'+hl(42,50)}
var F={
4:function(){return seeds('#6d6480',4,5)},5:function(){return seeds('#ecd2a0',5,9)},6:function(){return seeds('#c98d5e',10,8)},
7:function(){return '<circle cx="50" cy="54" r="26" fill="#7285c2"/><path d="M50 40l4 7 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z" fill="#55669f"/>'+hl(35,50)},
8:function(){var o='';[[50,34],[36,40],[64,40],[44,48],[57,48],[34,54],[66,54],[50,60],[40,64],[60,64],[50,74]].forEach(function(p){o+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9.500" fill="#e0607e"/><circle cx="'+(p[0]-2.5)+'" cy="'+(p[1]-3)+'" r="2.600" fill="#fff" opacity=".5"/>'});return o+leaf(50,26,-150)+leaf(50,26,-30)},
9:function(){return '<ellipse cx="50" cy="54" rx="21" ry="29" transform="rotate(25 50 54)" fill="#9aaa58"/><circle cx="62" cy="33" r="5" fill="#d8604f"/>'+hl(40,56)},
10:function(){return round('#8e5a9a',{r:27})},
11:function(){return '<path d="M50 16C54 34 80 44 78 64C76 88 24 88 22 64C20 44 46 34 50 16Z" fill="#8a5a86"/><path d="M50 26V84M50 30C36 46 34 66 40 82M50 30C64 46 66 66 60 82" stroke="#a77aa3" stroke-width="2.500" fill="none"/>'+hl(34,62)},
12:function(){return '<path d="M14 56C22 50 26 30 50 30C74 30 78 50 86 56C78 62 74 82 50 82C26 82 22 62 14 56Z" fill="#f8d65c"/>'+hl(38,50,50)+leaf(66,32,-30)},
13:function(){return round('#f9b08c',{x:'<path d="M52 27C42 44 44 66 54 84" stroke="#ee8f72" stroke-width="3" fill="none" stroke-linecap="round"/>'})},
14:function(){return '<path d="M8 56C18 50 22 26 50 26C78 26 82 50 92 56C82 62 78 88 50 88C22 88 18 62 8 56Z" fill="#f6cc45"/>'+hl(36,50,50)+leaf(68,28,-30)+leaf(66,30,-80,'#a9cdb2')},
15:function(){return '<path d="M50 34C38 24 18 32 20 54C22 76 38 90 50 84C62 90 78 76 80 54C82 32 62 24 50 34Z" fill="#e2606c"/><path d="M50 34q0-10 5-15" stroke="#8a6a4a" stroke-width="3.500" fill="none" stroke-linecap="round"/>'+leaf(54,24,-10)+hl(33,50)},
16:function(){return pearS('#6f9a5c','<path d="M50 27C58 28 58 40 61 48C66 58 71 64 68 74C64 83 36 83 32 74C29 64 34 58 39 48C42 40 42 28 50 27Z" fill="#dbe7a0"/><circle cx="50" cy="65" r="11" fill="#a56b45"/>')},
17:function(){return pearS('#c3d36a','<path d="M50 20q0-8 5-12" stroke="#8a6a4a" stroke-width="3.500" fill="none" stroke-linecap="round"/>'+leaf(53,14,0))},
18:function(){return '<path d="M50 30C36 20 18 30 22 54C25 74 34 90 42 86Q50 82 58 86C66 90 75 74 78 54C82 30 64 20 50 30Z" fill="#ea6a5e"/><path d="M50 32C42 50 42 70 46 84M50 32C58 50 58 70 54 84" stroke="#cf4f49" stroke-width="2.600" fill="none"/><path d="M40 30q10-8 20 0M50 28q0-12 6-14" stroke="#6f9a5c" stroke-width="6" fill="none" stroke-linecap="round"/>'+hl(32,52)},
19:function(){return '<path d="M34 24C58 10 86 34 82 60C78 86 42 94 26 74C12 56 18 34 34 24Z" fill="#f7b34f"/><path d="M34 24C46 18 62 20 72 32C60 40 40 40 26 32Z" fill="#ee7f64" opacity=".7"/>'+leaf(36,24,-150)+hl(34,58)},
20:function(){return '<path d="M22 22C20 60 46 88 82 80C86 78 86 72 82 71C58 70 40 48 33 20C31 16 23 16 22 22Z" fill="#f8d65c"/><path d="M22 22C22 14 32 12 33 20L31 26L23 27Z M82 80C88 80 88 70 82 71L78 75Z" fill="#8a6a4a"/><path d="M29 32C36 54 54 72 74 76" stroke="#e2b63c" stroke-width="2.600" fill="none"/>'},
21:function(){return '<g transform="rotate(35 50 50)"><path d="M36 30C36 20 64 20 64 30C62 56 56 82 50 94C44 82 38 56 36 30Z" fill="#f3924e"/><path d="M38 42H50M44 56H57M45 70H52" stroke="#d97634" stroke-width="2.600" stroke-linecap="round"/><path d="M50 24C46 12 38 8 34 8M50 24V4M50 24C54 12 62 8 66 8" stroke="#7fae7f" stroke-width="5" fill="none" stroke-linecap="round"/></g>'},
22:function(){return '<ellipse cx="50" cy="52" rx="27" ry="40" fill="#f7a65a"/><ellipse cx="50" cy="52" rx="19" ry="32" fill="#fb8f62"/><ellipse cx="50" cy="54" rx="8" ry="19" fill="#fbd9a8"/>'+[[47,42],[53,48],[47,54],[53,60],[49,67]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#4f4a50"/>'}).join('')},
23:function(){var o='<circle cx="50" cy="54" r="34" fill="#f6a96a"/><circle cx="50" cy="54" r="29" fill="#fff1e6"/>';for(var i=0;i<8;i++)o+='<path transform="rotate('+i*45+' 50 54)" d="M50 51C43 42 43 30 50 28C57 30 57 42 50 51Z" fill="#ee7480"/>';return o},
24:function(){var o='<path d="M50 8C64 8 68 34 66 58C64 76 58 84 50 84C42 84 36 76 34 58C32 34 36 8 50 8Z" fill="#f8d65c"/>';for(var y=20;y<74;y+=9)[42,50,58].forEach(function(x){o+='<circle cx="'+x+'" cy="'+y+'" r="3.200" fill="#e9ba3a"/>'});return o+'<path d="M50 94C26 88 22 62 28 42C40 54 46 72 50 94ZM50 94C74 88 78 62 72 42C60 54 54 72 50 94Z" fill="#8fb77d"/>'},
25:function(){return '<path d="M50 90C20 88 12 60 18 48L82 48C88 60 80 88 50 90Z" fill="#8fb77d"/>'+[[32,44],[50,36],[68,44],[40,56],[60,56],[50,48]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="15" fill="#fff6e4"/><circle cx="'+(p[0]+3)+'" cy="'+(p[1]+3)+'" r="6" fill="#f0e2c4"/>'}).join('')},
26:function(){return head('#8fc07d','#b9dba0','#7dac6c')},
27:function(){return '<g transform="rotate(25 50 50)"><path d="M50 22C62 26 74 56 68 76C62 92 38 92 32 76C26 56 38 26 50 22Z" fill="#7a5196"/><path d="M36 32C42 18 58 18 64 32L56 30L50 38L44 30Z" fill="#7fae7f"/><path d="M50 24V10" stroke="#7fae7f" stroke-width="6" stroke-linecap="round"/>'+hl(40,64,8)+'</g>'},
28:function(){return long('#7fa869','<path d="M44 26V78M56 26V78" stroke="#a5c78c" stroke-width="3" stroke-linecap="round" stroke-dasharray="12 7"/><rect x="45" y="4" width="10" height="13" rx="3" fill="#5f8250"/>')},
29:function(){return '<path d="M50 14C64 14 62 34 66 44C82 54 82 90 50 90C18 90 18 54 34 44C38 34 36 14 50 14Z" fill="#f0b270"/><path d="M50 18V8" stroke="#7fa869" stroke-width="7" stroke-linecap="round"/>'+hl(34,66)},
30:function(){return head('#a8cfa0','#d3e8bd','#93b98a')},
31:function(){return '<circle cx="50" cy="54" r="34" fill="#8f6246"/><path d="M22 44Q36 34 50 36M28 74Q46 82 66 74M62 28Q76 38 78 54" stroke="#b08565" stroke-width="2.600" fill="none" stroke-linecap="round"/><circle cx="42" cy="50" r="4.500" fill="#5f3e2c"/><circle cx="57" cy="50" r="4.500" fill="#5f3e2c"/><circle cx="50" cy="62" r="4.500" fill="#5f3e2c"/>'},
32:function(){return '<path d="M10 58C22 36 40 26 60 30C78 34 88 44 92 50C82 66 66 80 44 78C28 76 18 68 10 58Z" fill="#d9806a"/><path d="M34 44L42 47M58 40L66 44M44 64L52 66M68 60L74 57" stroke="#b9614d" stroke-width="3" stroke-linecap="round"/>'},
33:function(){return '<path d="M50 36C42 20 30 16 24 18C34 22 38 30 42 38M50 36C58 20 70 16 76 18C66 22 62 30 58 38M50 38C46 22 48 10 50 4C52 10 54 22 50 38Z" fill="#7fae7f"/><ellipse cx="50" cy="64" rx="24" ry="30" fill="#f5bf4e"/><path d="M32 48L64 88M28 62L52 92M42 38L72 74M68 48L36 88M72 62L48 92M58 38L28 74" stroke="#d99a34" stroke-width="2.400" stroke-linecap="round"/>'},
34:function(){return melon('#f3cf8c','#dcb068')},35:function(){return melon('#c9e0a0','#a5c67a')},
36:function(){return tall('#7fae6b','#cfe6b2')},37:function(){return '<path d="M50 60C22 56 14 28 30 12C50 4 82 10 80 34C78 52 64 60 50 60Z" fill="#6f9f63"/><path d="M50 94V34M50 52L34 34M50 46L66 28" stroke="#f0a3b4" stroke-width="6" stroke-linecap="round" fill="none"/>'},
38:function(){return '<g transform="rotate(12 50 50)"><path d="M44 46L28 8L42 14L50 4L58 14L72 8L56 46Z" fill="#7fae7f"/><rect x="42" y="42" width="16" height="44" rx="6" fill="#eef4dc"/><path d="M43 88q-3 6-6 7M50 88v8M57 88q3 6 6 7" stroke="#d9cfae" stroke-width="2.600" stroke-linecap="round" fill="none"/></g>'},
39:function(){return '<circle cx="50" cy="54" r="35" fill="#6fa56c"/><path d="M50 19C36 34 36 74 50 89M50 19C64 34 64 74 50 89M28 28C14 44 16 66 28 80M72 28C86 44 84 66 72 80" stroke="#48784a" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-dasharray="9 5"/>'+hl(34,46)},
40:function(){return pump('#f5a256','#ea8c42','#7fae7f')}
};
function fruit(w){return svg('0 0 100 100',(F[w]||F[4])())}

/* ---- little scene drawings for tiles, 100x80 ---- */
var P={
cal:'<rect x="24" y="16" width="52" height="52" rx="10" fill="#fff"/><path d="M24 34V26a10 10 0 0 1 10-10H66a10 10 0 0 1 10 10v8z" fill="#e98aa5"/><path d="M38 10v12M62 10v12" stroke="#b0476f" stroke-width="5" stroke-linecap="round"/>'+heart(50,54,1.25,'#e98aa5')+flower(80,62,.9,'#cdb4e6'),
ask:'<path d="M20 14H72a10 10 0 0 1 10 10V44a10 10 0 0 1-10 10H46L32 68V54H20A10 10 0 0 1 10 44V24A10 10 0 0 1 20 14Z" fill="#fff"/><path d="M38 28c1-9 18-8 16 2-1 5-8 5-8 10" stroke="#9a7cc4" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="46" cy="47" r="3" fill="#9a7cc4"/>'+heart(80,64,.8,'#e98aa5'),
bag:'<path d="M36 30V22a14 12 0 0 1 28 0v8" fill="none" stroke="#b0476f" stroke-width="5"/><rect x="18" y="28" width="64" height="42" rx="11" fill="#e98aa5"/><path d="M18 44H82" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/>'+heart(50,56,1.05,'#fff')+leaf(80,28,-60),
book:'<path d="M50 22C40 13 24 12 12 16V62C24 58 40 60 50 68C60 60 76 58 88 62V16C76 12 60 13 50 22Z" fill="#fff"/><path d="M50 22V68" stroke="#9cc2a6" stroke-width="3"/><text x="31" y="46" font-size="17" font-weight="700" text-anchor="middle" fill="#b0476f" font-family="sans-serif">ض</text><text x="69" y="46" font-size="17" font-weight="700" text-anchor="middle" fill="#5d8f6c" font-family="sans-serif">Ä</text>',
onesie:'<path d="M34 14L16 26L24 42L32 38V56C32 62 42 64 44 72H56C58 64 68 62 68 56V38L76 42L84 26L66 14C62 24 38 24 34 14Z" fill="#cdb4e6"/><path d="M34 14C38 24 62 24 66 14" fill="none" stroke="#9a7cc4" stroke-width="3"/>'+heart(50,46,1,'#fff'),
bottle:'<path d="M43 8q7-7 14 0l2 10H41z" fill="#f2b48f"/><rect x="36" y="17" width="28" height="9" rx="3" fill="#e98aa5"/><rect x="33" y="26" width="34" height="46" rx="10" fill="#fff"/><path d="M33 44H67V62a10 10 0 0 1-10 10H43a10 10 0 0 1-10-10z" fill="#fbe3c0"/><path d="M58 36h9M58 46h9M58 56h9" stroke="#e98aa5" stroke-width="2.600"/>',
paper:'<rect x="30" y="8" width="44" height="58" rx="7" fill="#fbd3db" transform="rotate(8 52 37)"/><rect x="24" y="10" width="44" height="58" rx="7" fill="#fff"/><path d="M33 26H58M33 36H58M33 46H48" stroke="#cdb4e6" stroke-width="4" stroke-linecap="round"/><circle cx="72" cy="58" r="12" fill="#f7c969"/><path d="M76 53a6 6 0 1 0 0 10M65 56.500h8M65 60h7" stroke="#8a5d14" stroke-width="2.200" fill="none" stroke-linecap="round"/>',
hosp:'<rect x="20" y="24" width="60" height="46" rx="6" fill="#fff"/><path d="M14 28L50 6L86 28Z" fill="#e98aa5"/>'+heart(50,24,.75,'#fff')+'<rect x="42" y="50" width="16" height="20" rx="4" fill="#cdb4e6"/><rect x="27" y="36" width="11" height="11" rx="3" fill="#cfe5d5"/><rect x="62" y="36" width="11" height="11" rx="3" fill="#cfe5d5"/>'+flower(22,68,.75,'#f3a6ba')+flower(79,68,.75,'#f7b9a0'),
work:'<rect x="16" y="26" width="68" height="42" rx="9" fill="#f2b48f"/><path d="M38 26V19a5 5 0 0 1 5-5H57a5 5 0 0 1 5 5v7" fill="none" stroke="#b5714f" stroke-width="5"/><path d="M16 42C36 52 64 52 84 42" stroke="#fff" stroke-width="3" fill="none"/><rect x="45" y="42" width="10" height="11" rx="3" fill="#fff"/>',
link:'<circle cx="50" cy="40" r="28" fill="#fff"/><path d="M22 40H78M50 12C36 26 36 54 50 68M50 12C64 26 64 54 50 68" fill="none" stroke="#9cc2a6" stroke-width="3.500"/>'+heart(72,62,1,'#e98aa5'),
booties:'<path d="M20 14H42V40C54 40 62 48 60 60H20C14 60 14 50 18 44Z" fill="#f3a6ba"/><rect x="17" y="10" width="28" height="11" rx="5.500" fill="#fff"/><path d="M52 26H72V46C84 46 90 54 88 66H50C46 66 46 58 50 52Z" fill="#cdb4e6"/><rect x="48" y="21" width="28" height="11" rx="5.500" fill="#fff"/>'+heart(34,42,.65,'#fff')+heart(64,50,.65,'#fff'),
sprig:stem('M10 66C30 58 60 58 90 66')+leaf(26,61,-60)+leaf(70,60,-120,'#a9cdb2')+flower(50,46,1.900,'#f3a6ba')+flower(28,44,1.05,'#cdb4e6')+flower(73,44,1.05,'#f7b9a0')
};
function pic(n){return svg('0 0 100 80',P[n]||P.sprig)}
return {womb:womb,fruit:fruit,pic:pic};
})();
