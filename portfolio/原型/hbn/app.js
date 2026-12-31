// HBN · 品牌体验 V2. All coordinates use the original 375 × 812 artboard.
// The only transaction, account and diary state lives in this window.
(() => {
'use strict';
const stage=document.querySelector('#stage'), device=document.querySelector('#device'), status=document.querySelector('#status');
const quiet=matchMedia('(prefers-reduced-motion:reduce)');
const fit=()=>stage.style.setProperty('--size',Math.min(innerWidth/375,innerHeight/812));
fit(); addEventListener('resize',fit);
const pages={
  "01":"品牌启动",
  "02":"登录",
  "03":"首页",
  "04":"系列商城",
  "05":"搜索",
  "06":"视黄醇塑颜精华乳",
  "07":"购物袋",
  "08":"确认订单",
  "09":"收货地址",
  "10":"支付成功",
  "11":"我的",
  "12":"品牌故事",
  "13":"护肤日记",
  "14":"记录肤况",
  "15":"打卡完成",
  "16":"会员中心",
  "17":"积分兑换",
  "18":"每日签到",
  "19":"已加入购物袋",
  "20":"支付确认",
  "21":"我的订单",
  "22":"优惠券",
  "23":"往日记录",
  "24":"搜索结果",
  "25":"拍摄肤况",
  "26":"签到成功",
  "27":"积分明细",
  "28":"兑换确认",
  "29":"兑换完成",
  "30":"拍照权限",
  "31":"结果为空",
  "32":"使用条款",
  "33":"多重视黄醇紧塑赋活晚霜",
  "34":"御龄奢润微精华液",
  "35":"三重视黄醇塑颜微精华水",
  "36":"多重神经酰胺精华液",
  "37":"蕴能舒缓修护精华液",
  "38":"纤连蛋白修护凝水霜",
  "39":"α-熊果苷焕颜精萃水",
  "40":"α-熊果苷曜白微精华乳",
  "41":"客服中心",
  "42":"常见问题",
  "43":"在线咨询",
  "44":"咨询回复",
  "45":"意见反馈",
  "46":"反馈成功",
  "47":"售后申请",
  "48":"售后进度",
  "49":"臻萃净透温和卸妆乳",
  "50":"臻透安颜云感洁面乳",
  "51":"特护高倍臻颜防晒乳",
  "52":"物流追踪",
  "53":"新建地址",
  "54":"拍摄提示",
  "55":"待付款",
  "56":"支付处理中"
};
const products={
  "06":{"name":"视黄醇塑颜精华乳","tag":"紧致  ·  120 mL","price":223,"pair":["33","34"]},
  "33":{"name":"多重视黄醇紧塑赋活晚霜","tag":"紧致  ·  晚霜","price":429,"pair":["06","34"]},
  "34":{"name":"御龄奢润微精华液","tag":"紧致  ·  精华液","price":658,"pair":["06","33"]},
  "35":{"name":"三重视黄醇塑颜微精华水","tag":"紧致  ·  精华水","price":270,"pair":["06","33"]},
  "36":{"name":"多重神经酰胺精华液","tag":"修护  ·  精华液","price":199,"pair":["37","38"]},
  "37":{"name":"蕴能舒缓修护精华液","tag":"修护  ·  精华液","price":423,"pair":["36","38"]},
  "38":{"name":"纤连蛋白修护凝水霜","tag":"修护  ·  面霜","price":304,"pair":["36","37"]},
  "39":{"name":"α-熊果苷焕颜精萃水","tag":"焕亮  ·  精萃水","price":298,"pair":["40","06"]},
  "40":{"name":"α-熊果苷曜白微精华乳","tag":"焕亮  ·  精华乳","price":258,"pair":["39","06"]},
  "49":{"name":"臻萃净透温和卸妆乳","tag":"清洁  ·  卸妆乳","price":245,"pair":["50","06"]},
  "50":{"name":"臻透安颜云感洁面乳","tag":"清洁  ·  洁面乳","price":148,"pair":["49","06"]},
  "51":{"name":"特护高倍臻颜防晒乳","tag":"防护  ·  防晒乳","price":257,"pair":["06","33"]}
};
// Label, x, y, width, height, destination. Variable-driven controls are below.
const links={
  "01":[["进入 HBN",35,664,305,52,"03"],["探索品牌故事",143,739,89,21,"12"]],
  "02":[["返回",6,44,44,44,"back"],["本机号码一键登录",20,544,335,50,"11"],["查看用户协议与隐私政策",116,623,143,21,"32"],["暂不登录，继续浏览",125,704,126,21,"03"]],
  "03":[["探索单品",0,94,375,296,"06"],["搜索",6,44,44,44,"05"],["会员礼遇",12,405,88,78,"16"],["积分兑换",100,405,88,78,"17"],["每日签到",188,405,88,78,"18"],["在线客服",275,405,88,78,"41"],["查看商城",261,509,98,30,"04"],["品牌故事",20,552,335,149,"12"],["导航 / 商城",117,726,59,50,"04"],["导航 / 日记",176,726,59,50,"13"],["导航 / 购物袋",235,726,59,50,"07"],["导航 / 我的",294,726,59,50,"11"]],
  "04":[["搜索",6,44,44,44,"05"],["导航 / 首页",22,726,59,50,"03"],["导航 / 日记",176,726,59,50,"13"],["导航 / 购物袋",235,726,59,50,"07"],["导航 / 我的",294,726,59,50,"11"]],
  "05":[["返回",6,44,44,44,"back"],["搜索商品",20,114,335,44,"24"],["视黄醇",20,238,86,36,"24"],["晚霜",116,238,78,36,"33"],["试用装",204,238,84,36,"31"],["全部商品",261,314,98,30,"04"],["视黄醇塑颜精华乳",20,366,335,86,"06"],["多重视黄醇紧塑赋活晚霜",20,467,335,86,"33"],["御龄奢润微精华液",20,568,335,86,"34"],["多重神经酰胺精华液",20,669,335,86,"36"]],
  "07":[["导航 / 首页",22,726,59,50,"03"],["导航 / 商城",81,726,59,50,"04"],["导航 / 日记",140,726,59,50,"13"],["导航 / 我的",294,726,59,50,"11"],["继续选购",261,109,98,30,"04"]],
  "08":[["返回",6,44,44,44,"back"],["提交订单",202,721,153,48,"20"]],
  "09":[["返回",6,44,44,44,"back"],["文一路收货地址",20,195,335,135,"back"],["西溪路收货地址",20,346,335,135,"back"],["新增收货地址",20,722,335,48,"53"]],
  "10":[["查看订单",20,653,335,48,"21"],["返回首页",20,717,335,48,"03"]],
  "11":[["账号登录",94,150,52,19,"02"],["会员中心",250,119,104,32,"16"],["积分",22,204,83,84,"17"],["优惠券",105,204,83,84,"22"],["日记",188,204,83,84,"23"],["签到",271,204,83,84,"18"],["全部订单",244,319,98,30,"21"],["最近订单",28,357,80,69,"21"],["物流追踪",108,357,80,69,"52"],["退款售后",188,357,80,69,"48"],["在线咨询",268,357,80,69,"43"],["每日签到",36,454,303,44,"18"],["收货地址",36,503,303,44,"09"],["客服中心",36,552,303,44,"41"],["意见反馈",36,601,303,44,"45"],["品牌故事",36,650,303,44,"12"],["导航 / 首页",22,726,59,50,"03"],["导航 / 商城",81,726,59,50,"04"],["导航 / 日记",140,726,59,50,"13"],["导航 / 购物袋",199,726,59,50,"07"]],
  "12":[["返回",6,44,44,44,"back"],["开始记录",20,535,335,139,"13"],["开始记录",36,622,97,32,"13"],["浏览全系列",20,722,335,48,"04"]],
  "13":[["导航 / 首页",22,726,59,50,"03"],["导航 / 商城",81,726,59,50,"04"],["导航 / 购物袋",235,726,59,50,"07"],["导航 / 我的",294,726,59,50,"11"],["往日记录",261,449,98,30,"23"],["对比照片",20,499,335,174,"23"],["如何拍出便于对比的照片？",20,684,144,18,"54"]],
  "14":[["返回",6,44,44,44,"13"],["拍摄照片",38,325,102,40,"25"],["保存今天的记录",20,722,335,48,"15"]],
  "15":[["返回",6,44,44,44,"13"],["回看记录",20,651,335,48,"23"],["返回日记",20,714,335,48,"13"]],
  "16":[["返回",6,44,44,44,"back"],["可用积分",21,314,111,77,"17"],["连续签到",132,314,111,77,"18"],["优惠券",243,314,111,77,"22"],["全部优惠",261,418,98,30,"22"],["满300减30",20,465,161,100,"22"],["满500减60",194,465,161,100,"22"],["去兑换",20,589,335,166,"17"],["去兑换",38,694,93,32,"17"]],
  "17":[["返回",6,44,44,44,"back"],["积分明细",20,210,102,32,"27"],["签到赚积分",261,293,98,30,"18"]],
  "18":[["返回",6,44,44,44,"back"],["签到",20,222,160,45,"26"],["积分兑换",261,443,98,30,"17"],["每日签到",36,504,303,44,"26"],["查看积分明细",36,565,303,44,"27"],["浏览会员商城",36,626,303,44,"04"],["查看优惠券",36,687,303,44,"22"]],
  "19":[["返回",6,44,44,44,"back"],["查看购物袋",20,654,335,48,"07"],["继续选购",20,718,335,48,"04"]],
  "20":[["返回",6,44,44,44,"back"],["暂不支付",160,733,56,21,"55"]],
  "21":[["返回",6,44,44,44,"11"],["视黄醇塑颜精华乳",36,523,303,86,"06"],["申请售后",121,639,100,36,"47"],["查看物流",231,639,108,36,"52"],["退款售后",25,716,325,44,"48"]],
  "22":[["返回",6,44,44,44,"back"],["满500减60",20,196,335,100,"04"],["去使用",248,229,96,32,"04"],["满300减30",20,310,335,100,"04"],["去使用",248,343,96,32,"04"],["去逛商城",20,722,335,48,"04"]],
  "23":[["返回",6,44,44,44,"13"],["05.15",20,436,335,82,"15"],["返回护肤日记",20,722,335,48,"13"]],
  "24":[["返回",6,44,44,44,"05"],["搜索商品",20,114,335,44,"05"],["浏览商城",261,186,98,30,"04"],["视黄醇塑颜精华乳",20,240,161,219,"06"],["多重视黄醇紧塑赋活晚霜",194,240,161,219,"33"],["三重视黄醇塑颜微精华水",20,480,161,219,"35"]],
  "25":[["返回",6,44,44,44,"13"],["快门",149,644,77,77,"14"],["拍摄提示",24,675,56,21,"54"],["取消",322,675,28,21,"13"]],
  "26":[["返回",6,44,44,44,"18"],["去兑换好礼",20,652,335,48,"17"],["回到会员中心",20,717,335,48,"16"]],
  "27":[["返回",6,44,44,44,"back"],["去兑换好礼",20,722,335,48,"17"]],
  "28":[["返回",6,44,44,44,"17"],["收货信息",20,365,335,161,"09"],["确认兑换",20,722,335,48,"29"]],
  "29":[["返回",6,44,44,44,"17"],["查看积分明细",20,654,335,48,"27"],["返回会员中心",20,717,335,48,"16"]],
  "30":[["返回",6,44,44,44,"13"],["允许并继续",20,654,335,48,"25"],["暂不拍摄，只写日记",20,716,335,48,"14"]],
  "31":[["返回",6,44,44,44,"05"],["搜索商品",20,114,335,44,"05"],["重新搜索",132,394,112,36,"05"],["视黄醇塑颜精华乳",20,512,161,219,"06"],["多重视黄醇紧塑赋活晚霜",194,512,161,219,"33"]],
  "32":[["返回",6,44,44,44,"back"],["我知道了",20,722,335,48,"back"]],
  "41":[["返回",6,44,44,44,"back"],["在线咨询",20,206,110,40,"43"],["我的订单",28,279,80,91,"21"],["收货地址",108,279,80,91,"09"],["申请售后",188,279,80,91,"47"],["意见反馈",268,279,80,91,"45"],["全部问题",261,408,98,30,"42"],["怎么申请退换货？",36,461,303,51,"44"],["在哪里查看售后进度？",36,512,303,51,"48"],["订单还没发货，能修改地址吗？",36,563,303,51,"42"],["如何找到产品使用说明？",36,614,303,51,"42"],["联系在线客服",20,722,335,48,"43"]],
  "42":[["返回",6,44,44,44,"back"],["还有疑问，咨询客服",20,722,335,48,"43"]],
  "43":[["返回",6,44,44,44,"back"],["怎么申请退换货？",36,344,303,51,"44"],["在哪里查看我的订单？",36,396,303,51,"21"],["在哪里查看售后进度？",36,448,303,51,"48"],["常见问题",20,541,103,40,"42"],["收货地址",133,541,103,40,"09"],["意见反馈",246,541,103,40,"45"],["结束咨询",20,722,335,48,"41"]],
  "44":[["返回",6,44,44,44,"back"],["申请售后",36,522,126,40,"47"],["查看进度",175,522,126,40,"48"],["继续咨询",20,659,335,48,"43"],["结束咨询",20,722,335,48,"41"]],
  "45":[["返回",6,44,44,44,"back"],["订单问题入口",20,553,335,51,"43"],["提交反馈",20,722,335,48,"46"]],
  "46":[["返回",6,44,44,44,"41"],["返回客服中心",20,659,335,48,"41"],["返回首页",20,722,335,48,"03"]],
  "47":[["返回",6,44,44,44,"back"],["咨询客服",20,659,335,48,"43"],["提交申请",20,722,335,48,"48"]],
  "48":[["返回",6,44,44,44,"21"],["咨询客服",20,659,335,48,"43"],["查看我的订单",20,722,335,48,"21"]],
  "52":[["返回",6,44,44,44,"back"],["返回订单",20,722,335,48,"21"]],
  "53":[["返回",6,44,44,44,"back"],["保存并设为默认",20,722,335,48,"back"]],
  "54":[["返回",6,44,44,44,"back"],["开始记录",20,722,335,48,"25"]],
  "55":[["继续支付",20,653,335,48,"20"],["返回首页",20,717,335,48,"03"]],
  "56":[]
};
const rootTabs=['03','04','13','07','11'], moods=['舒适','干燥','出油','紧绷'];
const defaultNote='今天试了新的精华乳，想再观察几天。';
function fresh(){
  return {bag:{'33':1},added:'06',order:{'06':1,'33':1},bagOrder:false,paid:true,pending:false,
    signed:false,redeemed:false,address:0,loggedIn:false,recorded:false,photo:false,mood:0,note:defaultNote}
}
let state=fresh(), page='', trail=[], screen, timer, noticeTimer, menu, revision=0;
const url=id=>'assets/'+id+'.webp';
const px=v=>v+'px';
const images=new Map();
function fetchPlate(id){
  if(!images.has(id)){
    const img=new Image(1500,3248);img.src=url(id);img.alt='';img.draggable=false;img.className='base';
    images.set(id,img);
    if(images.size>10)images.delete(images.keys().next().value)
  }
  return images.get(id)
}
function el(parent,tag,cls,text){
  const e=document.createElement(tag);
  if(cls)e.className=cls;
  if(text!=null)e.textContent=text;
  parent.append(e);
  return e
}
function at(e,x,y,w,h){
  e.classList.add('zone');
  Object.assign(e.style,{left:px(x),top:px(y),width:px(w),height:px(h)});
  return e
}
function box(parent,rect,cls='',text){return at(el(parent,'div',cls,text),...rect)}
function note(parent,rect,text,cls='white',size=14,align='left'){
  const e=box(parent,rect,cls+' note',text);
  Object.assign(e.style,{fontSize:px(size),textAlign:align});
  return e
}
function button(parent,label,fn,rect,cls='hot'){
  const b=el(parent,'button',cls);
  b.type='button';b.setAttribute('aria-label',label);
  b.onclick=fn;
  return rect?at(b,...rect):b
}
function hot(parent,label,rect,fn,cls='hot'){
  const b=button(parent,label,typeof fn==='function'?fn:()=>go(fn),rect,cls);
  if(typeof fn==='string')b.dataset.to=fn;
  return b
}
function piece(parent,id,rect,source,cls=''){
  const p=box(parent,rect,'piece '+cls);
  p.style.backgroundImage='url('+url(id)+')';
  p.style.backgroundPosition=px(-source[0])+' '+px(-source[1]);
  return p
}
function motion(node,from,to,duration=190){
  if(!quiet.matches)node.animate([from,to],{duration,easing:'cubic-bezier(.2,.7,.25,1)'})
}
function alertUser(text){
  stage.querySelector('.alert')?.remove();clearTimeout(noticeTimer);
  const message=el(stage,'div','alert',text);message.setAttribute('role','status');
  noticeTimer=setTimeout(()=>message.remove(),1550)
}
function closeMenu(){
  if(!menu)return;
  menu.remove();menu=null;device.inert=false;
  screen.querySelector('#more')?.focus({preventScroll:true})
}
function reset(){
  closeMenu();state=fresh();trail=[];render('01')
}
function leave(){
  if(window!==parent)parent.postMessage('case-exit','*');
  else reset()
}
function options(){
  if(menu)return;
  device.inert=true;
  menu=el(stage,'div','veil');menu.onclick=e=>{if(e.target===menu)closeMenu()};
  const sheet=el(menu,'div','sheet');
  sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-label','更多操作');
  el(sheet,'h2','','HBN · 交互体验');
  for(const [name,action] of [['返回上一步',back],['回到首页',()=>go('03')],['重新体验',reset],...(window!==parent?[['返回作品',leave]]:[]),['取消',()=>{}]]){
    const b=button(sheet,name,()=>{closeMenu();action()},null,'');b.textContent=name
  }
  sheet.querySelector('button').focus({preventScroll:true});
  motion(sheet,{transform:'translateY(100%)'},{transform:'none'},290)
}
function back(){
  if(menu){closeMenu();return}
  const last=trail.pop();
  if(last)render(last.id,'back',last.scroll);
  else if(page!=='01')render(page==='03'?'01':'03','back');
  else if(window!==parent)leave()
}
function go(id){
  if(id==='back')return back();
  if(page===id||!Object.hasOwn(pages,id))return;
  if(rootTabs.includes(id))trail=[];
  else if(!['56','55','10'].includes(id)){
    if(trail.at(-1)?.id===id)return back();
    trail.push({id:page,scroll:screen.querySelector('.scroller')?.scrollTop||0});
    if(trail.length>32)trail.shift()
  }
  if(id==='10'||id==='55')trail=[];
  render(id,rootTabs.includes(id)&&rootTabs.includes(page)?'tab':'forward')
}
function handle(label,id){
  if(page==='09'&&label.endsWith('收货地址')&&id==='back')state.address=label.startsWith('西')?1:0;
  if(page==='53'&&label.startsWith('保存'))state.address=1;
  if(page==='02'&&id==='11')state.loggedIn=true;
  if(page==='20'&&id==='55')state.pending=true;
  if(page==='18'&&id==='26')state.signed=true;
  if(page==='28'&&id==='29')state.redeemed=true;
  if(page==='30'&&id==='25')state.photo=true;
  if(page==='54'&&id==='25'&&!state.photo)id='30';
  if(page==='14'&&id==='15')state.recorded=true;
  go(id)
}
const money=n=>'¥'+n;
const skuIds=bag=>Object.keys(bag).filter(k=>bag[k]>0).sort();
function totals(items){
  const amount=skuIds(items).reduce((n,k)=>n+items[k]*products[k].price,0);
  const discount=amount>=500?60:amount>=300?30:0;
  return {amount,discount,total:amount-discount,count:Object.values(items).reduce((a,b)=>a+b,0)}
}
function thumb(parent,id){
  const m=el(parent,'span','thumb');
  // Use the matching product still from the exported design.
  if(id==='06'||id==='33'){
    Object.assign(m.style,{backgroundImage:'url('+url('08')+')',backgroundSize:'375px 812px',backgroundPosition:'-33px -'+(id==='06'?241:369)+'px'})
  }else{
    Object.assign(m.style,{backgroundImage:'url('+url(id)+')',backgroundSize:'122px 264px',backgroundPosition:'right -30px'})
  }
  return m
}
function productCard(parent,id,x,y){
  const product=products[id],b=hot(parent,product.name,[x,y,161,219],id,'card');
  const t=el(b,'span','thumb');
  const src={'06':['07',20,394],'33':['04',194,358],'34':['07',194,394],'35':['24',20,480]}[id];
  if(src)Object.assign(t.style,{backgroundImage:'url('+url(src[0])+')',backgroundPosition:px(-src[1])+' '+px(-src[2]),backgroundSize:'375px 812px'});
  else Object.assign(t.style,{backgroundImage:'url('+url(id)+')',backgroundPosition:'right -45px',backgroundSize:'181px 392px'});
  el(b,'span','name',product.name);el(b,'span','price',money(product.price));el(b,'span','arrow','›')
}
function shop(){
  const body=box(screen,[0,92,375,622],'scroller paper');
  const area=box(body,[0,0,375,2130]);
  piece(area,'04',[0,0,375,489],[0,92]);
  hot(area,'视黄醇塑颜精华乳',[20,266,161,219],'06','hot broad');
  hot(area,'多重视黄醇紧塑赋活晚霜',[194,266,161,219],'33','hot broad');
  for(const [top,cn,en] of [[747,'修护保湿','HYDRATION'],[1283,'美白焕亮','BRIGHTENING'],[1585,'基础护理','DAILY CARE']]){
    const h=box(area,[20,top,335,33],'gallery-title',cn);el(h,'small','',en)
  }
  for(const [y,L,R] of [[500,'34','35'],[802,'36','37'],[1036,'38',null],[1338,'39','40'],[1640,'49','50'],[1874,'51',null]]){
    productCard(area,L,20,y);
    if(R)productCard(area,R,194,y);
    else {
      const story=hot(area,'品牌故事',[194,y,161,217],'12','brand-story');
      story.style.backgroundImage='url('+url('03')+')';el(story,'b','','品牌故事');el(story,'span','','去看看  ›')
    }
  }
}
function product(id){
  const body=box(screen,[0,92,375,632],'scroller white');
  const area=box(body,[0,0,375,920]);
  piece(area,id,[0,0,375,632],[0,92]);
  hot(area,'配送至',[20,560,335,44],'09');
  box(area,[20,640,260,25],'','同系列推荐').style.font='600 17px/25px sans-serif';
  products[id].pair.forEach((k,j)=>productCard(area,k,20+174*j,683));
  hot(screen,'返回',[6,44,44,44],back);
  hot(screen,'客服',[7,733,45,49],'41');
  hot(screen,'购物袋',[52,733,45,49],'07');
  hot(screen,'加入购物袋',[106,735,126,46],()=>{state.bag[id]=Math.min(99,(state.bag[id]||0)+1);state.added=id;go('19')});
  hot(screen,'立即购买',[238,735,121,46],()=>{state.order={[id]:1};state.bagOrder=false;go('08')})
}
function row(parent,id,y,qty,mode){
  const product=products[id],line=box(parent,[20,y,335,118],'goods');
  if(id==='06'||id==='33'){
    piece(line,'08',[0,0,335,118],[20,id==='06'?226:354]).style.borderRadius='16px'
  }else{
    thumb(line,id);el(line,'b','',product.name);el(line,'small','',product.tag);el(line,'strong','',money(product.price))
  }
  if(mode==='added'){
    box(line,[254,69,70,34],'white');return
  }
  if(mode==='cart'){
    hot(line,'查看'+product.name,[9,8,194,102],id,'hot broad');
    const counter=box(line,[211,66,112,42],'counter');
    for(const step of [-1,1]){
      if(step===1)el(counter,'span','',qty);
      const b=button(counter,(step<0?'减少':'增加')+product.name+'数量',()=>{
        if(qty+step>99)return;
        if(qty+step===0)delete state.bag[id];else state.bag[id]=qty+step;
        const scroll=parent.scrollTop;
        parent.remove();screen.querySelector('.subtotal')?.remove();
        cart(scroll)
      },null,'');
      b.textContent=step<0?'−':'+'
    }
  }else if(qty!==1||!['06','33'].includes(id))note(line,[247,68,72,33],'× '+qty,'white',13,'right')
}
function cart(scroll=0){
  const ids=skuIds(state.bag),total=totals(state.bag);
  const list=box(screen,[0,155,375,466],'scroller paper');
  const footer=box(screen,[0,621,375,93],'subtotal');
  if(!ids.length){
    list.style.height='559px';
    footer.remove();
    note(list,[18,75,339,38],'购物袋还是空的','paper',18,'center');
    hot(list,'去商城逛逛',[103,166,169,45],'04','pill').textContent='去商城逛逛';
    productCard(list,'06',20,286);productCard(list,'33',194,286);return
  }
  ids.forEach((id,i)=>row(list,id,i*130,state.bag[id],'cart'));
  const bottom=ids.length*130;
  piece(list,'07',[0,bottom,375,336],[0,285]);
  hot(list,'优惠券',[20,bottom,335,48],'22');
  hot(list,'视黄醇塑颜精华乳',[20,bottom+109,161,219],'06');
  hot(list,'御龄奢润微精华液',[194,bottom+109,161,219],'34');
  if(total.amount!==429)note(footer,[68,18,131,33],money(total.amount),'white price',20);
  hot(footer,'去结算',[206,25,139,47],()=>{
    state.order={...state.bag};state.bagOrder=true;go('08')
  });
  list.scrollTop=scroll
}
const secondaryAddress='西溪路  ** 号  * 座  *** 室';
function checkout(){
  const list=box(screen,[0,92,375,617],'scroller paper');
  piece(list,'08',[0,0,375,130],[0,92]);
  if(state.address)note(list,[64,82,220,24],secondaryAddress,'white',13);
  hot(list,'配送地址',[20,16,335,105],'09');
  const ids=skuIds(state.order),total=totals(state.order);
  ids.forEach((id,i)=>row(list,id,134+i*128,state.order[id],'order'));
  const top=134+ids.length*128;
  piece(list,'08',[0,top,375,175],[0,482]);
  if(total.amount!==652){
    note(list,[217,top+14,122,26],money(total.amount),'white',14,'right');
    note(list,[217,top+90,122,26],total.discount?'− '+money(total.discount):'¥0','white price',14,'right');
    note(screen,[56,724,144,42],money(total.total),'white price',24)
  }
  box(list,[0,top+175,375,14])
}
function amountSummary(){
  const {amount,discount,count,total}=totals(state.order);
  if(count===2&&amount===652)return;
  const payment=page==='20';
  const fields=[count+' 件',money(amount),'− '+money(discount),money(total)];
  fields.forEach((v,i)=>note(screen,[183,(payment?346:325)+45*i,156,34],v,i>=2?'white price':'white',14,'right'));
  if(payment)note(screen,[60,210,255,60],money(total),'paper',42,'center').style.fontWeight=650
}
function slideToPay(){
  const slider=button(screen,'向右滑动确认支付',e=>{
    if(e.detail===0)go('56')
  },[20,638,335,60],'slider');
  const fill=el(slider,'span','track'),knob=el(slider,'span','knob');
  knob.style.backgroundImage='url('+url('20')+')';
  let start=null,amount=0;
  function progress(dx){
    amount=Math.min(275,Math.max(0,dx));
    knob.style.transform='translateX('+amount+'px)';
    fill.style.width=px(49+amount)
  }
  slider.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    start=e.clientX;slider.setPointerCapture(e.pointerId);knob.style.transition=fill.style.transition='none'
  };
  slider.onpointermove=e=>{if(start!==null&&e.isPrimary)progress((e.clientX-start)*335/slider.getBoundingClientRect().width)};
  function finish(e){
    if(start===null||!e.isPrimary)return;
    const complete=e.type==='pointerup'&&(amount>165||Math.abs(e.clientX-start)<4);
    start=null;knob.style.transition=quiet.matches?'none':'transform .18s ease-out';
    fill.style.transition=quiet.matches?'none':'width .18s ease-out';progress(complete?275:0);
    if(complete){slider.disabled=true;go('56')}
  }
  slider.onpointerup=slider.onpointercancel=finish
}
function orders(){
  const items=skuIds(state.order),first=items[0],t=totals(state.order);
  if(first!=='06'){
    const line=box(screen,[36,216,303,87],'latest white');
    const thumbEl=thumb(line,first);
    at(thumbEl,0,0,76,81);
    note(line,[91,4,211,25],products[first].name,'white',14)
  }
  note(screen,[127,250,160,25],t.count+' 件','white',13);
  if(t.total!==592)note(screen,[77,324,133,37],money(t.total),'white price',18);
  if(state.pending){
    note(screen,[260,167,68,32],'待付款','white price',14,'right');
    hot(screen,'去付款',[227,327,111,36],'20','pill').textContent='去付款'
  }else hot(screen,'咨询客服',[227,327,111,36],'43');
  hot(screen,'订单商品',[36,216,303,87],first)
}
function points(){
  const balance=4312+(state.signed?7:0)-(state.redeemed?500:0);
  if(page==='11'){
    if(state.loggedIn)note(screen,[91,145,69,29],'已登录','frost',12,'center');
    if(balance!==4312)note(screen,[27,219,72,33],balance,'white rank',20,'center');
    if(state.recorded)note(screen,[200,219,60,33],'41','white rank',20,'center');
    if(state.signed)note(screen,[283,219,60,33],'4 天','white rank',20,'center')
  }
  if(page==='16'){
    if(balance!==4312)note(screen,[35,322,84,35],balance,'white rank',20,'center');
    if(state.signed)note(screen,[145,322,85,35],'4 天','white rank',20,'center')
  }
  if(page==='17'||page==='27'){
    if(balance!==4312){
      const top=page==='17'?136:152;
      const amount=note(screen,[15,top,98,56],balance,'frost rank',41,'center');
      amount.style.color='#434a29'
    }
    if(page==='17'){
      const list=box(screen,[0,275,375,507],'scroller paper');
      piece(list,'17',[0,0,375,451],[0,275]);
      hot(list,'签到赚积分',[261,18,98,30],'18');
      if(state.redeemed)note(list,[139,151,102,38],'已兑换','low pill',13,'center');
      hot(list,state.redeemed?'已兑换':'立即兑换',[20,67,335,136],state.redeemed?'29':'28','hot broad');
      for(let i=0;i<2;i++){
        hot(list,'积分不足，去签到',[20+i*174,221,161,218],'18');
        const gift=hot(list,'积分不足，去签到',[20+i*174,454,161,218],'18','card white');
        at(thumb(gift,i?'34':'33'),31,8,98,106);
        note(gift,[3,124,155,22],i?'御龄奢润微精华液':'多重视黄醇御龄睡眠面膜','white',12,'center');
        note(gift,[5,151,151,25],i?'43,000 积分':'23,000 积分','white price',13,'center');
        note(gift,[5,182,151,24],'积分不足，去签到','white',12,'center')
      }
      box(list,[0,672,375,12])
    } else if(balance!==4312){
      const added=[];
      if(state.redeemed)added.push(['试用装兑换','− 500']);
      if(state.signed)added.push(['今日签到','+ 7']);
      piece(screen,'27',[0,353+73*added.length,375,141],[0,353]);
      added.forEach(([name,value],i)=>{
        const line=box(screen,[20,353+73*i,335,64],'white');line.style.borderRadius='16px';
        note(line,[16,15,160,34],name);note(line,[191,15,128,34],value,'white price',14,'right')
      })
    }
  }
  if(page==='18'&&state.signed){
    note(screen,[20,222,160,45],'今天已签到','pill',14,'center');
    note(screen,[17,117,155,46],'连续签到 4 天','frost',22).style.color='#434a29'
  }
}
function diary(){
  if(page==='13'){
    if(state.recorded){
      piece(screen,'15',[172,203,31,31],[172,335]);
      const latest=box(screen,[20,261,335,162],'white');latest.style.borderRadius='18px';
      note(latest,[17,21,246,29],'今天已打卡','white',19).style.fontWeight=600;
      note(latest,[17,60,190,22],'连续记录 4 天','white',13);
      note(latest,[18,106,105,32],'查看记录','pill',12,'center')
    }
    hot(screen,state.recorded?'查看记录':'拍照打卡',[20,261,335,162],state.recorded?'15':state.photo?'25':'30')
  }
  if(page==='14'){
    const fields=moods.map((mood,i)=>hot(screen,mood,[35+i*78,462,70,38],()=>{state.mood=i;update()},'pill'));
    function update(){
      fields.forEach((b,i)=>{
        b.classList.toggle('low',i!==state.mood);b.setAttribute('aria-pressed',i===state.mood);
        b.style.borderRadius='12px';b.style.fontSize='13px';b.textContent=moods[i]
      })
    }
    update();
    const field=at(el(screen,'textarea','field'),36,587,303,71);
    field.style.paddingBottom='20px';field.maxLength=200;field.setAttribute('aria-label','护肤随记');
    field.value=state.note;
    const count=note(screen,[232,629,96,22],'','paper',11,'right');
    count.style.pointerEvents='none';count.style.color='var(--soft)';
    field.oninput=()=>{state.note=field.value;count.textContent=field.value.length+' / 200'};field.oninput()
  }
  if(page==='15'){
    if(state.mood)note(screen,[156,460,46,27],moods[state.mood],'white',13);
    if(state.note!==defaultNote){
      const body=box(screen,[158,486,182,80],'white',state.note);
      body.style.cssText+=';overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px'
    }
  }
  if(page==='23'&&state.recorded){
    piece(screen,'23',[0,528,375,174],[0,436]);
    const row=box(screen,[20,436,335,82],'white');row.style.borderRadius='15px';
    note(row,[16,12,250,23],'05.15    '+moods[state.mood]);
    const record=note(row,[16,42,300,22],state.note,'white',13);
    record.style.cssText+=';overflow:hidden;text-overflow:ellipsis;display:block'
  }
}
function extra(){
  if(products[page])return product(page);
  switch(page){
    case '04':shop();break;
    case '07':cart();break;
    case '08':checkout();break;
    case '09':
      if(state.address){
        box(screen,[307,247,30,30],'white');
        piece(screen,'09',[307,398,30,30],[307,247])
      }
      break;
    case '19':if(state.added!=='06')row(screen,state.added,336,1,'added');break;
    case '20':slideToPay();amountSummary();break;
    case '21':orders();break;
    case '10':case '55':case '56':amountSummary();break;
    case '11':case '16':case '17':case '18':case '27':points();break;
    case '28':if(state.address)note(screen,[38,418,211,24],secondaryAddress,'white',13);break;
    case '13':case '14':case '15':case '23':diary();break;
    case '45':{
      const f=at(el(screen,'textarea','field'),36,353,303,161);
      f.maxLength=200;f.setAttribute('aria-label','具体建议');f.placeholder='填写建议';
      f.value=state.feedback??'希望在护肤日记里，可以按月份筛选照片，这样回看之前的肤况会更方便。';
      f.style.padding='15px 14px 45px';f.style.lineHeight='24px';
      const meter=note(screen,[244,476,83,24],'','paper',12,'right');
      meter.style.color='var(--soft)';
      f.oninput=()=>{state.feedback=f.value;meter.textContent=f.value.length+' / 200'};
      f.oninput();
      break
    }
  }
}
function render(id,mode='initial',scroll=0){
  clearTimeout(timer);
  const stamp=++revision;
  const img=fetchPlate(id);
  const commit=()=>{
    if(stamp!==revision)return;
    if(img.naturalWidth===0){alertUser('未载入界面 '+id+'，请检查原型素材');return}
    const prior=screen;
    page=id;screen=el(device,'section','view');screen.dataset.page=id;
    screen.setAttribute('aria-label',pages[id]);screen.append(img.cloneNode());
    extra();
    for(const [label,x,y,w,h,to] of links[id]||[]){
      const b=hot(screen,label,[x,y,w,h],()=>handle(label,to),w>250&&h>80?'hot broad':'hot');
      b.dataset.to=to
    }
    if(id!=='56'){
      const menuButton=hot(screen,'更多操作',[282,45,42,42],options);
      menuButton.id='more';
      hot(screen,window===parent?'回到首页':'返回作品',[325,45,41,42],window===parent?()=>go('03'):leave)
    }
    if(scroll&&screen.querySelector('.scroller'))screen.querySelector('.scroller').scrollTop=scroll;
    device.dataset.page=id;status.textContent=pages[id];device.setAttribute('aria-label',pages[id]);
    if(prior){
      prior.inert=true;prior.removeAttribute('data-page');
      const duration=mode==='tab'?340:190;
      if(!quiet.matches){
        motion(screen,{opacity:0},{opacity:1},duration);
        setTimeout(()=>prior.remove(),duration+25)
      }else prior.remove()
    }
    if(id==='56'){
      timer=setTimeout(()=>{
        if(revision!==stamp)return;
        state.pending=false;state.paid=true;
        if(state.bagOrder)state.bag={};
        go('10')
      },550)
    }
    const warm={'01':['03'],'03':['04','06','16'],'04':['06','33'],'06':['19','07'],'19':['07'],'07':['08'],'08':['20'],'20':['56','10'],'16':['18'],'18':['26'],'26':['17'],'17':['28'],'28':['29']}[id]||[];
    for(const next of warm)fetchPlate(next)
  };
  if(img.complete&&img.naturalWidth)commit();
  else img.decode().then(commit,commit)
}
addEventListener('keydown',event=>{
  if(menu&&event.key==='Tab'){
    const entries=menu.querySelectorAll('button');
    if(event.shiftKey&&document.activeElement===entries[0]){event.preventDefault();entries[entries.length-1].focus()}
    else if(!event.shiftKey&&document.activeElement===entries[entries.length-1]){event.preventDefault();entries[0].focus()}
  }
  if(event.key==='Escape'||(event.key==='Backspace'&&!event.target.matches('input, textarea'))){
    event.preventDefault();back()
  }
  if(event.key==='Home'&&!event.target.matches('input, textarea')){event.preventDefault();reset()}
});
addEventListener('message',event=>{
  if(event.source===parent&&event.data==='case-reset')reset()
});
render('01');
})();
