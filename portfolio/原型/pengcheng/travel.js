(()=>{
'use strict';
// 徐行记 · Page 2009:233. Hotspots use the 375 × 812 design coordinates.
// [Accessible name, left, top, width, height, target page or local action]
const titles={
  "1": "首页 · 漫游徐州",
  "2": "社区 · 旅行手记",
  "3": "行程 · 三日两晚",
  "4": "消息 · 来信",
  "5": "我的 · 旅行相册",
  "6": "景区 · 推荐",
  "7": "景区介绍 · 彭城七里",
  "8": "景区介绍 · 云龙湖",
  "9": "景区介绍 · 徐州博物馆",
  "10": "搜索 · 目的地",
  "11": "制定计划 · 第一天",
  "12": "制定计划 · 第二天",
  "13": "制定计划 · 第三天",
  "14": "出行 · 交通方案",
  "15": "行程 · 添加到计划",
  "16": "住宿 · 酒店列表",
  "17": "酒店介绍 · 桔子酒店",
  "18": "预订 · 确认信息",
  "19": "美食 · 徐州味道",
  "20": "美食介绍 · 把子肉",
  "21": "欢迎 · 徐行记",
  "22": "登录 · 手机号",
  "23": "社区分享 · 游记详情",
  "24": "消息 · 私信",
  "25": "我的 · 收藏夹",
  "26": "预订 · 完成",
  "27": "预订 · 双床房",
  "28": "社区分享 · 评论"
};
const routes={
  1:[ // 2011:265 首页 · 漫游徐州
    ["搜索框",20,223,335,44,10],
    ["全部景区",292,368,63,40,6],
    ["云龙湖",20,415,162,170,8],
    ["彭城七里",193,415,162,170,7],
    ["更多",315.5,597,40,40,6],
    ["景点榜",30,652,156,50,9],
    ["美食榜",195,652,156,50,20],
    ["旅行手记",81,732,71,58,2],
    ["行程",152,732,71,58,3],
    ["消息",223,732,71,58,4],
    ["我的",294,732,71,58,5],
    ["景区",20,281,83,76,6],
    ["住宿",104,281,83,76,16],
    ["出行",188,281,83,76,14],
    ["美食",272,281,83,76,19],
    ["彭城七里",0,80,375,142,7]
  ],
  2:[ // 2011:266 社区 · 旅行手记
    ["搜索",315.5,50.5,40,40,10],
    ["景点",169.5,97,40,41,6],
    ["美食",245.25,97,40,41,19],
    ["酒店",321,97,40,41,16],
    ["黄楼下，走一遍老徐州的春天",20,156,162,272,23],
    ["吃地锅鸡，记得把饼贴在锅边",193,156,162,242,19],
    ["云龙山顶的风，把整座湖都吹蓝了",20,438,162,230,8],
    ["在苏宁广场附近，睡了个舒服的懒觉",193,408,162,260,16],
    ["首页",10,732,71,58,1],
    ["行程",152,732,71,58,3],
    ["消息",223,732,71,58,4],
    ["我的",294,732,71,58,5],
    ["关注",78,97,72,41,23]
  ],
  3:[ // 2011:267 行程 · 三日两晚
    ["制定计划",315.5,50.5,40,40,11],
    ["查看路线",20,133,335,166,11],
    ["古城街巷",32,319,311,56,11],
    ["湖山之间",32,376,311,56,12],
    ["街头寻味",32,433,311,56,13],
    ["查交通",20,510.5,162,46,14],
    ["订住宿",193,510.5,162,46,16],
    ["游记",315.5,569,40,40,2],
    ["徐州老城",20,615,335,98,23],
    ["首页",10,732,71,58,1],
    ["旅行手记",81,732,71,58,2],
    ["消息",223,732,71,58,4],
    ["我的",294,732,71,58,5]
  ],
  4:[ // 2011:268 消息 · 来信
    ["点赞",26,122,80,86,25],
    ["评论",107,122,80,86,23],
    ["关注",188,122,80,86,2],
    ["通知",269,122,80,86,"order"],
    ["七里香",34,290,307,79,24],
    ["服务通知",34,450,307,79,3],
    ["首页",10,732,71,58,1],
    ["旅行手记",81,732,71,58,2],
    ["行程",152,732,71,58,3],
    ["我的",294,732,71,58,5],
    ["新韵",34,370,307,79,"reply"],
    ["徐行记客服",34,530,307,79,"help"],
    ["消息选项",316,51,39,39,"more"]
  ],
  5:[ // 2011:269 我的 · 旅行相册
    ["个人资料",271,127.5,84,40,22],
    ["收藏",20,198.5,83,64,25],
    ["足迹",104,198.5,83,64,3],
    ["历史",188,198.5,83,64,10],
    ["喜欢",272,198.5,83,64,2],
    ["全部订单",260,291,67,40,"order"],
    ["待支付",28,334,79,71,"order"],
    ["待使用",108,334,79,71,"order"],
    ["笔记",104.66667175292969,439,40,41,23],
    ["计划",191.33334350585938,439,40,41,3],
    ["点评",278,439,40,41,20],
    ["彭城七里",20,498,163,209,7],
    ["云龙湖",191,498,164,101,8],
    ["把子肉",191,606,164,101,20],
    ["首页",10,732,71,58,1],
    ["旅行手记",81,732,71,58,2],
    ["行程",152,732,71,58,3],
    ["消息",223,732,71,58,4],
    ["设置",316,51,39,39,"settings"],
    ["旅拍",16,438,48,43,"shots"],
    ["已完成",188,334,79,71,"order"],
    ["钱包",268,334,79,71,"wallet"]
  ],
  6:[ // 2011:270 景区 · 推荐
    ["返回",15,47,40,40,"back"],
    ["搜索",319,47,40,40,10],
    ["彭城七里",20,103,335,199,7],
    ["附近",227,319,40,41,14],
    ["云龙湖",20,378,335,92,8],
    ["徐州博物馆",20,494,335,92,9],
    ["黄楼",20,610,335,92,23],
    ["在地图上查看",20,733,335,46,14],
    ["人气榜",96,319,95,41,"rank"]
  ],
  7:[ // 2011:271 景区介绍 · 彭城七里
    ["返回",16.5,50.5,40,40,"back"],
    ["收藏夹",318.5,50.5,40,40,25],
    ["黄楼游记",20,630,107,62,23],
    ["街巷游记",134,630,107,62,23],
    ["彭城七里游记",248,630,107,62,23],
    ["查交通",11,722,82,49,14],
    ["查看第一天行程",102,722,253,48,11]
  ],
  8:[ // 2011:272 景区介绍 · 云龙湖
    ["返回",16.5,50.5,40,40,"back"],
    ["收藏夹",318.5,50.5,40,40,25],
    ["查交通",11,722,82,49,14],
    ["加入行程",102,722,253,48,15],
    ["查看湖山路线",20,630,335,62,12]
  ],
  9:[ // 2011:273 景区介绍 · 徐州博物馆
    ["返回",16.5,50.5,40,40,"back"],
    ["收藏夹",318.5,50.5,40,40,25],
    ["云龙湖",248,630,107,62,8],
    ["查交通",11,722,82,49,14],
    ["查看第二天行程",102,722,253,48,12],
    ["查看湖山路线",20,630,219,62,12]
  ],
  10:[ // 2011:274 搜索 · 目的地
    ["返回",10.5,52,40,37,"back"],
    ["清除搜索",314.5,54,40,33,"clear"],
    ["彭城七里",20,167.5,70,32,7],
    ["地锅鸡",99,167.5,57,32,19],
    ["桔子酒店",165,167.5,70,32,17],
    ["黄楼",244,167.5,44,32,23],
    ["云龙湖",32,287,311,101,8],
    ["云龙山",32,399,311,101,12],
    ["一日湖山",20,587,335,157,12]
  ],
  11:[ // 2011:275 制定计划 · 第一天
    ["返回",15,47,40,40,"back"],
    ["查看地图",319,47,40,40,14],
    ["第2天",135,105,105,66,12],
    ["第3天",250,105,105,66,13],
    ["总览",315.5,189,40,40,3],
    ["黄楼",50,245,305,114,23],
    ["户部山",50,376,305,114,7],
    ["戏马台",50,507,305,114,7],
    ["增补地点",20,641,335,46,10],
    ["保存并返回行程",20,725,335,48,3]
  ],
  12:[ // 2011:276 制定计划 · 第二天
    ["返回",15,47,40,40,"back"],
    ["查看地图",319,47,40,40,14],
    ["第1天",20,105,105,66,11],
    ["第3天",250,105,105,66,13],
    ["总览",315.5,189,40,40,3],
    ["徐州博物馆",50,245,305,114,9],
    ["云龙山",50,376,305,114,8],
    ["云龙湖",50,507,305,114,8],
    ["增补地点",20,641,335,46,10],
    ["保存并返回行程",20,725,335,48,3]
  ],
  13:[ // 2011:277 制定计划 · 第三天
    ["返回",15,47,40,40,"back"],
    ["查看地图",319,47,40,40,14],
    ["第1天",20,105,105,66,11],
    ["第2天",135,105,105,66,12],
    ["总览",315.5,189,40,40,3],
    ["富国街",50,245,305,114,19],
    ["徐州把子肉",50,376,305,114,20],
    ["地锅鸡",50,507,305,114,19],
    ["增补地点",20,641,335,46,10],
    ["保存并返回行程",20,725,335,48,3]
  ],
  14:[ // 2011:278 出行 · 交通方案
    ["返回",16.5,50.5,40,40,"back"],
    ["我的行程",318.5,50.5,40,40,3],
    ["修改目的地",300,428,40,40,10],
    ["查看第二天行程",20,725,335,48,12],
    ["云龙湖",34,207,80,34,8],
    ["徐州博物馆",203,144,108,34,9],
    ["浏览目的地",20,396,258,103,10],
    ["公交",80,516,59,39,"transit"],
    ["骑行",152,516,59,39,"transit"],
    ["租车",224,516,59,39,"transit"],
    ["订票",296,516,59,39,"transit"]
  ],
  15:[ // 2011:279 行程 · 添加到计划
    ["返回",15,47,40,40,"back"],
    ["第二天  ·  4 月 25 日",34,450,307,83,12],
    ["确认并查看当天行程",20,725,335,48,12],
    ["查看行程总览",20,285,335,80,3]
  ],
  16:[ // 2011:280 住宿 · 酒店列表
    ["返回",15,47,40,40,"back"],
    ["收藏夹",319,47,40,40,25],
    ["查找酒店",35,251,305,43,17],
    ["地图",315.5,329,40,40,14],
    ["桔子酒店",20,382,335,119,17],
    ["维也纳国际酒店",20,514,335,119,"altRoom"],
    ["市中心精品酒店",20,646,335,119,"altRoom"],
    ["民宿公寓",109,111,101,41,"altRoom"],
    ["钟点房",237,111,100,41,"altRoom"],
    ["入住条件",27,154,313,92,"dates"]
  ],
  17:[ // 2011:281 酒店介绍 · 桔子酒店
    ["返回",16.5,50.5,40,40,"back"],
    ["收藏夹",318.5,50.5,40,40,25],
    ["打车",292,289.5,45,40,14],
    ["预订大床房",20,465,335,101,18],
    ["预订高级双床房",20,577,335,101,27],
    ["预订大床房",20,725,335,48,18]
  ],
  18:[ // 2011:282 预订 · 确认信息
    ["返回",15,47,40,40,"back"],
    ["确认预订  ·  ¥506",20,725,335,48,26],
    ["更改房型",20,105,335,111,17],
    ["体验模式下的信息",20,321,335,155,"sample"]
  ],
  19:[ // 2011:283 美食 · 徐州味道
    ["返回",15,47,40,40,"back"],
    ["搜索",319,47,40,40,10],
    ["美食路线",20,104,335,200,13],
    ["徐州把子肉",20,387,335,113,20],
    ["肉酱米线",20,512,335,113,13],
    ["地锅鸡",20,637,335,113,13],
    ["街巷小吃",116,321,109,48,13],
    ["好评餐馆",257,321,98,48,20]
  ],
  20:[ // 2011:284 美食介绍 · 把子肉
    ["返回",16.5,50.5,40,40,"back"],
    ["收藏夹",318.5,50.5,40,40,25],
    ["收藏夹",11,722,82,49,25],
    ["查看第三天美食路线",102,722,253,48,13]
  ],
  21:[ // 2011:285 欢迎 · 徐行记
    ["进入彭城",0,0,375,812,1]
  ],
  22:[ // 2011:286 登录 · 手机号
    ["返回",14.5,49.5,40,40,"back"],
    ["登录",20,545,335,48,5],
    ["先逛逛",21,686,333,46,1],
    ["模拟登录",20,352,335,165,"sample"]
  ],
  23:[ // 2011:287 社区分享 · 游记详情
    ["返回",10,50,40,40,"back"],
    ["古城街巷一日游",34,611,307,77,11],
    ["写评论",20,735.5,118,40,28],
    ["点赞",154,733,61,45,"like"],
    ["收藏",224,733,61,45,"save"],
    ["评论",294,733,61,45,28],
    ["关注",283,53,72,34,"follow"]
  ],
  24:[ // 2011:288 消息 · 私信
    ["返回",15,47,40,40,"back"],
    ["分享美食",70,325,232,192,20],
    ["发送",314,719,42,42,"send"],
    ["分享地点",15,719,40,40,6],
    ["更多",320,48,38,38,"more"]
  ],
  25:[ // 2011:289 我的 · 收藏夹
    ["返回",15,47,40,40,"back"],
    ["搜索",319,47,40,40,10],
    ["景区",91,100,40,41,6],
    ["酒店",164,100,40,41,16],
    ["美食",237,100,40,41,19],
    ["游记",310,100,40,41,2],
    ["查看路线",20,161,335,172,12],
    ["彭城七里",20,352,335,94,7],
    ["徐州把子肉",20,459,335,94,20],
    ["桔子酒店",20,566,335,94,17],
    ["一日古城漫游",20,673,335,94,23]
  ],
  26:[ // 2019:805 预订 · 完成
    ["关闭",315.5,51.5,40,40,1],
    ["查看我的行程",20,660,335,48,3],
    ["返回首页",20,719,335,48,1],
    ["查看酒店",20,345,335,249,17]
  ],
  27:[ // 2019:842 预订 · 双床房
    ["返回",15,47,40,40,"back"],
    ["确认预订  ·  ¥554",20,725,335,48,26],
    ["更改房型",20,105,335,111,17],
    ["体验模式下的信息",20,321,335,155,"sample"]
  ],
  28:[ // 2026:947 社区分享 · 评论
    ["轻触收起",0,0,375,246,"back"],
    ["关闭",318,267,40,40,"back"],
    ["发表评论",314,737,41,41,"comment"],
    ["赞同七里香",300,326,47,44,"up0"],
    ["赞同徐州漫游记",300,443,47,44,"up1"],
    ["赞同小满",300,589,47,44,"up2"]
  ]
};
const host=document.getElementById('device'),toast=document.getElementById('toast');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const num=n=>String(n).padStart(2,'0'),file=n=>'assets/'+num(n)+'.webp';
const initial=Number(new URLSearchParams(location.search).get('page'));
const first=routes[initial]?initial:21;
const historyStack=[],cache=new Map(),flags=new Set();
const tabs=['','home','community','trips','inbox','me'];
const samples={reply:'新韵 · 你分享的路线我收藏啦。',help:'可从「行程」选择交通、住宿或游览路线。',more:'消息仅在本次体验中展示',wallet:'体验模式不会产生支付记录',altRoom:'当前可体验桔子酒店的大床房与双床房',dates:'本次行程为 4 月 24 日至 26 日，共两晚',sample:'仅展示示例信息，无需输入真实个人资料',rank:'黄楼 4.8   ·   云龙湖 4.7   ·   徐州博物馆 4.6',shots:'轻触下方照片，查看目的地',transit:'本次体验展示打车方案，选择地图上的地点可查看详情'};
const vocab=[['彭城七里','古城 中轴线 户部山 戏马台',7],['云龙湖','湖山 湖边',8],['徐州博物馆','文物 历史',9],['黄楼','街巷 老城 徐州游记',23],['桔子酒店','酒店 苏宁广场 住宿',17],['徐州把子肉','美食 富国街',20],['地锅鸡','美食 小吃',19],['云龙山','湖山 路线 第二天',12]];
let layer=null,page=0,timer,entry=null,comment='',reply='',order=0,swipe=null;
const make=(tag,cls,label='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=label;return el};
function place(el,x,y,w,h){
  Object.assign(el.style,{left:x/3.75+'%',top:y/8.12+'%',width:w/3.75+'%',height:h/8.12+'%'});
  layer.append(el);return el
}
function say(text){
  clearTimeout(timer);toast.textContent=text;toast.classList.add('on');
  timer=setTimeout(()=>toast.classList.remove('on'),1800)
}
function warm(n){
  if(!routes[n]||cache.has(n))return;
  const im=new Image();im.src=file(n);cache.set(n,im);
  if(cache.size>3)cache.delete(cache.keys().next().value);
}
function toggle(key,button){
  const on=flags.has(key);
  if(on)flags.delete(key);else flags.add(key);
  const labels={like:'♥ 213',save:'已收藏',follow:'已关注',up0:'♥ 7',up1:'♥ 13',up2:'♥ 3'};
  button.setAttribute('aria-pressed',String(!on));button.textContent=on?'':labels[key];
}
function hit([label,x,y,w,h,target],index){
  const b=make('button','hit');b.type='button';
  b.id=target==='back'&&index===0?'back':page===21?'enter':page<=5&&y===732?'tab-'+tabs[target]:'hot-'+num(page)+'-'+index;
  b.dataset.to=typeof target==='number'?num(target):target;
  b.setAttribute('aria-label',label);
  if(['like','save','follow','up0','up1','up2'].includes(target)){
    b.setAttribute('aria-pressed','false');
    if(flags.has(target)){flags.delete(target);toggle(target,b)}
  }
  const hint=()=>warm(target);
  b.addEventListener('pointerenter',hint);b.addEventListener('focus',hint);
  b.onclick=()=>activate(target,b);
  place(b,x,y,w,h)
}
function input(x,y,w,h,placeholder,text='',write=false){
  const el=make('input',write?'field write':'field');
  el.placeholder=placeholder;el.value=text;el.autocomplete='off';el.spellcheck=false;
  el.maxLength=write?38:24;
  el.setAttribute('aria-label',placeholder);
  return place(el,x,y,w,h)
}
function search(){
  const term=entry.value.trim().toLowerCase();
  layer.querySelector('.results')?.remove();
  if(term==='云龙湖')return;
  const box=make('div','results');
  for(const [title,tags,n] of vocab){
    if(!(title+' '+tags).toLowerCase().includes(term))continue;
    const el=make('button','result',title);el.type='button';el.onclick=()=>navigate(n);
    box.append(el)
  }
  if(!box.children.length)box.append(make('p','','没有找到相关地点，试试「黄楼」'));
  layer.append(box)
}
function extras(){
  entry=null;
  if(page===10){
    entry=input(100,55,214,30,'搜索景点、美食或酒店','云龙湖');
    entry.addEventListener('focus',()=>entry.select(),{once:true});
    entry.addEventListener('input',search);
    entry.addEventListener('keydown',e=>{
      if(e.key!=='Enter'||e.isComposing)return;
      if(entry.value.trim()==='云龙湖')navigate(8);
      else layer.querySelector('.result')?.click()
    })
  }
  if(page===24||page===28){
    const chat=page===24;
    entry=chat?input(81,725,205,30,'发消息…','',true):input(34,742,246,31,'说说你的旅行故事…','',true);
    entry.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)activate(chat?'send':'comment')});
    if(chat&&reply){
      const bubble=make('div','overlay bubble');bubble.append(make('span','',reply));
      place(bubble,75,604,280,92);
    }else if(!chat&&comment){
      const note=make('div','overlay comment');note.append(make('strong','','彭彭'),document.createTextNode(comment),make('small','','刚刚'));
      place(note,58,592,241,128)
    }
  }
}
function activate(target,b){
  if(typeof target==='number'){
    if(target===26)order=page;
    if(target===28&&page===23)warm(23);
    navigate(target);
    return
  }
  switch(target){
    case 'back':back();break;
    case 'settings':{
      const options=make('div','options');
      const go=make('button','','重新开始体验'),leave=make('button','','取消');
      go.onclick=reset;leave.onclick=()=>options.remove();
      options.append(go,leave);layer.append(options);leave.focus();
      break;
    }
    case 'clear':entry.value='';search();entry.focus();break;
    case 'order':navigate(order?26:18);break;
    case 'send':
      if(!entry.value.trim()){entry.focus();return}
      reply=entry.value.trim();paint(24,'instant');break;
    case 'comment':
      if(!entry.value.trim()){entry.focus();return}
      comment=entry.value.trim();paint(28,'instant');break;
    default:
      if(samples[target])say(samples[target]);else toggle(target,b)
  }
}
function navigate(next){
  if(page===next||!routes[next])return;
  let mode='push';
  if(next<=5||page===21){
    historyStack.length=0;mode='tab';
  }else if(page>=11&&page<=13&&next>=11&&next<=13){
    mode=next>page?'next-day':'prev-day'
  }else if(historyStack[historyStack.length-1]===next){
    historyStack.pop();mode='back'
  }else historyStack.push(page);
  paint(next,mode)
}
function back(){
  const options=layer.querySelector('.options');if(options){options.remove();return}
  if(page===21||page===1&&historyStack.length===0){
    if(parent!==window)parent.postMessage('case-exit','*');
    else if(page!==21)paint(21,'back');
    return
  }
  const fallback={7:6,8:6,9:6,11:3,12:3,13:3,15:8,17:16,18:17,20:19,22:5,23:2,24:4,25:5,27:17,28:23};
  paint(historyStack.pop()||fallback[page]||1,'back')
}
function reset(){
  flags.clear();historyStack.length=0;order=0;reply=comment='';
  paint(first,'tab')
}
function transition(old,mode){
  if(!old||mode==='instant'||reduced.matches){old?.remove();return}
  const turn=mode.endsWith('-day'),inward=mode==='back'||mode==='prev-day'?-1:1;
  const x=mode==='tab'?0:(turn?10:3)*inward;
  const opts={duration:turn?320:220,easing:'cubic-bezier(.22,.65,.27,1)'};
  const a=layer.animate([{opacity:0,transform:'translateX('+x+'%)'},{opacity:1,transform:'none'}],opts);
  a.onfinish=a.oncancel=()=>old.remove()
}
function paint(n,mode){
  const old=layer,wasFocused=old?.contains(document.activeElement);
  if(old){
    old.inert=true;old.setAttribute('aria-hidden','true');
    old.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
    for(const panel of host.querySelectorAll('.screen'))if(panel!==old)panel.remove();
  }
  toast.classList.remove('on');toast.textContent='';
  page=n;host.dataset.page=num(n);
  const current=layer=make('section','screen');
  layer.dataset.page=num(n);layer.tabIndex=-1;layer.setAttribute('aria-label',titles[n]);
  document.title=titles[n]+' · 徐行记';
  document.getElementById('scene').textContent=titles[n];
  host.insertBefore(layer,toast);
  const image=cache.get(n)||new Image();cache.delete(n);
  image.alt=titles[n];image.draggable=false;
  image.onerror=()=>{if(current===layer)say('缺少本地画面 '+num(n))};
  if(!image.getAttribute('src'))image.src=file(n);
  layer.append(image);
  routes[n].forEach(hit);extras();
  if(wasFocused)layer.focus({preventScroll:true});
  transition(old,mode);
  if(n===21)warm(1)
}
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
  if(e.target.tagName==='INPUT'){
    if(e.key==='Escape'){e.preventDefault();e.target.blur()}
    return
  }
  if(['Escape','Backspace','ArrowLeft'].includes(e.key)){e.preventDefault();back()}
  else if(e.key==='Home'){e.preventDefault();navigate(1)}
  else if(e.key.toLowerCase()==='r'){e.preventDefault();reset()}
});
host.addEventListener('pointerdown',e=>{
  const r=host.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(x<r.width*.08&&e.isPrimary)swipe=[e.pointerId,x,y];
  if(reduced.matches||!e.target.closest('button'))return;
  const dot=make('span','pulse');
  dot.style.left=x+'px';dot.style.top=y+'px';host.append(dot);
  const ripple=dot.animate([{transform:'scale(.25)',opacity:1},{transform:'scale(1.45)',opacity:0}],{duration:375,easing:'ease-out'});
  ripple.onfinish=ripple.oncancel=()=>dot.remove()
});
host.addEventListener('pointerup',e=>{
  const r=host.getBoundingClientRect();
  if(swipe&&swipe[0]===e.pointerId&&e.clientX-r.left-swipe[1]>r.width*.24&&Math.abs(e.clientY-r.top-swipe[2])<r.width*.2)back();
  swipe=null
});
host.addEventListener('pointercancel',()=>{swipe=null});
window.addEventListener('message',e=>{
  if(e.source!==parent||parent===window)return;
  if(e.data==='case-reset')reset();
  if(e.data==='case-back')back()
});
paint(first,'instant');

})();
