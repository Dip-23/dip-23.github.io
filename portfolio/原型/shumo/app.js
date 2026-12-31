'use strict';
(()=>{
const data={"scrolls":{"club":["3123:1260",0,91,375,639,[["3123:1261","FRAME",0,0,375,1062,"正文"]]],"intro":["3126:1441",0,90,375,695,[["3126:1442","FRAME",0,0,375,920,"正文"]]],"exhibit":["3126:1605",0,93,375,693,[["3126:1606","FRAME",0,0,375,906,"正文"]]],"lesson":["3126:1669",0,92,375,621,[["3126:1670","FRAME",0,0,375,651,"正文"]]],"note":["3128:2081",0,89,375,624,[["3128:2082","FRAME",0,0,375,758,"正文"]]],"sent":["3128:2145",0,89,375,624,[["3128:2146","FRAME",0,0,375,730,"正文"]]],"detail":["3130:2114",0,91,375,619,[["3130:2115","FRAME",0,0,375,957,"正文"]]]},"h":{"home":[["3123:1111","intro",0,0,375,361,"合川峡砚 · 主视觉"],["3123:1147","search",10,44,42,42,"导航 / 搜索"],["3123:1151","book",18,326,169,78,"活动预约"],["3123:1157","guide",187,326,169,78,"展厅导览"],["3123:1165","intro",13,423,69,65,"峡砚小识"],["3123:1169","exhibit",83,423,69,65,"峡砚展览"],["3123:1173","master",153,423,69,65,"传承人"],["3123:1177","lesson",223,423,69,65,"制砚课堂"],["3123:1181","msg",293,423,69,65,"消息"],["3123:1189","collect",267,516,88,30,"我的作品"],["3123:1194","rub",20,558,162,150,"传心拓印"],["3123:1199","craft",193,558,162,150,"口袋工匠"],["3123:1213","club",80,731,69,58,"底栏 / 工作坊"],["3123:1222","shop",226,731,69,58,"底栏 / 商城"],["3123:1227","me",299,731,69,58,"底栏 / 我的"]],"club":[["3123:1257","search",10,44,42,42,"导航 / 搜索"],["3123:1262","lesson",18,95,339,151,"本期工艺课"],["3123:1275","lesson",79,264,59,42,"制砚课堂"],["3123:1277","master",160,264,59,42,"匠人故事"],["3123:1279","sent",241,264,59,42,"我的笔记"],["3123:1281","note",18,314,164,261,"第一次给砚台试水"],["3123:1290","incise",193,314,164,292,"松枝上的浮雕细节"],["3123:1299","rub",18,596,164,266,"我拓了一张山水图"],["3123:1308","intro",193,627,164,247,"书桌上的青砂砚"],["3123:1317","master",18,884,164,215,"圆砚上的远山"],["3123:1326","sent",193,919,164,213,"我的第一方合川峡砚"],["3123:1338","home",7,731,69,58,"底栏 / 首页"],["3123:1353","shop",226,731,69,58,"底栏 / 商城"],["3123:1358","me",299,731,69,58,"底栏 / 我的"]],"post":[["3123:1387","back",10,44,42,42,"导航 / 返回"],["3123:1429","sent",20,730,335,48,"按钮 / 主操作"]],"shop":[["3123:1456","bag",22,54,22,22,"Shopping bag"],["3123:1458","search",18,96,339,42,"检索 / 输入框"],["3123:1521","home",7,731,69,58,"底栏 / 首页"],["3123:1526","club",80,731,69,58,"底栏 / 工作坊"],["3123:1541","me",299,731,69,58,"底栏 / 我的"],["3129:2269","green",99,154,45,42,"青砂石"],["3129:2271","gold",169,154,45,42,"金纹石"],["3129:2273","filter",293,154,64,32,"更多筛选"],["3129:2277","detail",18,205,339,285,"本期选砚"],["3129:2283","detail",20,498,335,40,"查看款式"],["3129:2285","detail",268,503,86,30,"查看详情"],["3129:2293","exhibit",260,566,94,30,"峡砚展览"],["3129:2299","exhibit",18,611,107,102,"图录 · 1"],["3129:2301","exhibit",134,611,107,102,"图录 · 2"],["3129:2303","exhibit",250,611,107,102,"图录 · 3"]],"me":[["3123:1573","msg",22,54,22,22,"Bell"],["3123:1575","login",20,107,335,70,"个人资料"],["3123:1590","ticket",188,202,84,89,"预约"],["3123:1598","orders",267,315,88,30,"全部订单"],["3123:1604","orders",16,359,68,64,"待付款"],["3123:1608","orders",85,359,68,64,"待发货"],["3123:1612","orders",154,359,68,64,"待收货"],["3123:1616","orders",223,359,68,64,"已完成"],["3123:1620","orders",292,359,68,64,"售后"],["3123:1625","ticket",34,449,307,50,"我的预约"],["3123:1634","collect",34,500,307,50,"我的作品"],["3123:1642","bag",34,551,307,50,"购物袋"],["3123:1651","guide",34,602,307,50,"展厅导览"],["3123:1659","login",34,653,307,50,"切换账号"],["3123:1669","home",7,731,69,58,"底栏 / 首页"],["3123:1674","club",80,731,69,58,"底栏 / 工作坊"],["3123:1683","shop",226,731,69,58,"底栏 / 商城"],["3123:1584","collect",20,202,84,89,"作品"],["3123:1587","sent",104,202,84,89,"笔记"],["3123:1593","bag",272,202,84,89,"购物袋"]],"a":[["3124:1304","b",0,0,375,702,"引导画面"],["3124:1331","login",14,44,60,42,"跳过"],["3124:1335","b",193,689,5,5,"第 2 页"],["3124:1336","c",205,689,5,5,"第 3 页"],["3124:1337","b",71,726,233,48,"按钮 / 次操作"]],"b":[["3124:1341","c",0,0,375,702,"引导画面"],["3124:1368","login",14,44,60,42,"跳过"],["3124:1371","a",166,689,5,5,"第 1 页"],["3124:1373","c",205,689,5,5,"第 3 页"],["3124:1374","c",71,726,233,48,"按钮 / 次操作"]],"c":[["3124:1378","login",0,0,375,702,"引导画面"],["3124:1406","a",166,689,5,5,"第 1 页"],["3124:1407","b",178,689,5,5,"第 2 页"],["3124:1409","login",71,726,233,48,"按钮 / 主操作"]],"login":[["3124:1437","back",10,44,42,42,"导航 / 返回"],["3124:1442","home",32,534,311,48,"按钮 / 主操作"],["3124:1444","home",0,605,375,22,"游客访问"]],"search":[["3124:1470","back",10,44,42,42,"导航 / 返回"],["3124:1480","rub",20,217,76,31,"传心拓印"],["3124:1482","craft",106,217,76,31,"口袋工匠"],["3124:1484","detail",192,217,76,31,"紫砂石砚"],["3124:1486","book",278,217,76,31,"活动预约"],["3124:1490","exhibit",20,330,335,70,"合川峡砚图录"],["3124:1499","master",20,418,335,70,"非遗传承人 · 易宗成"],["3124:1508","lesson",20,506,335,70,"峡砚制作入门"],["3124:1517","guide",20,594,335,70,"数字展厅"],["3124:1526","shop",20,682,335,70,"峡砚商城"]],"intro":[["3126:1438","back",10,44,42,42,"导航 / 返回"],["3126:1443","learn",18,95,339,249,"砚台图解"],["3126:1458","master",20,734,335,74,"易宗成"],["3126:1466","lesson",20,827,335,74,"山水浮雕"]],"master":[["3126:1499","back",10,44,42,42,"导航 / 返回"],["3126:1512","exhibit",20,730,335,48,"按钮 / 主操作"]],"guide":[["3126:1538","back",10,44,42,42,"导航 / 返回"],["3126:1549","exhibit",20,429,335,78,"峡砚展览"],["3126:1558","master",20,517,335,78,"匠人故事"],["3126:1567","craft",20,605,335,78,"制砚体验"],["3126:1576","exhibit",20,730,335,48,"按钮 / 主操作"]],"exhibit":[["3126:1602","back",10,44,42,42,"导航 / 返回"],["3126:1613","craft",229,401,124,35,"砚面赏析"],["3126:1624","qview",20,712,162,157,"青砂石砚"],["3126:1629","jview",193,712,162,157,"金纹石砚"],["3126:1634","master",20,900,335,74,"下一站 · 匠人故事"]],"lesson":[["3126:1666","back",10,44,42,42,"导航 / 返回"],["3126:1671","learn",18,98,339,194,"课程封面"],["3126:1678","learn",20,363,335,88,"砚台结构"],["3126:1687","craft",20,456,335,88,"选石与构图"],["3126:1696","incise",20,549,335,88,"浮雕"],["3126:1705","polish",20,642,335,88,"打磨和抛光"],["3126:1715","learn",20,727,335,48,"按钮 / 主操作"]],"craft":[["3127:1600","back",10,44,42,42,"导航 / 返回"],["3127:1606","craft2",0,147,375,305,"松亭山水 · 观察"],["3127:1625","craft2",20,730,335,48,"按钮 / 主操作"],["3127:1614","craft2",106,480,78,40,"第2步"],["3127:1617","incise",191,480,78,40,"第3步"],["3127:1620","polish",276,480,78,40,"第4步"]],"craft2":[["3127:1653","back",10,44,42,42,"导航 / 返回"],["3127:1659","incise",0,147,375,305,"松亭山水 · 观察"],["3127:1678","incise",20,730,335,48,"按钮 / 主操作"],["3127:1664","craft",21,480,78,40,"第1步"],["3127:1670","incise",191,480,78,40,"第3步"],["3127:1673","polish",276,480,78,40,"第4步"]],"rub":[["3127:1705","back",10,44,42,42,"导航 / 返回"],["3127:1710","puzzle",43,127,289,367,"嘉陵山水 · 拓片"],["3127:1721","puzzle",20,730,335,48,"按钮 / 主操作"]],"puzzle":[["3127:1747","back",10,44,42,42,"导航 / 返回"],["3127:1776","press",137,613,99,99,"砚纹 · 5"],["3127:1780","rub",0,739,375,24,"查看原图"],["3127:1774","extra",22,613,99,99,"砚纹 · 4"],["3127:1778","extra",252,613,99,99,"砚纹 · 6"]],"done":[["3127:1807","rub",10,44,42,42,"导航 / 返回"],["3127:1819","puzzle",20,728,134,48,"按钮 / 次操作"],["3127:1821","collect",164,728,191,48,"按钮 / 主操作"]],"book":[["3128:1821","back",10,44,42,42,"导航 / 返回"],["3128:1836","extra",88,275,62,79,"周四"],["3128:1840","extra",157,275,62,79,"周五"],["3128:1844","extra",226,275,62,79,"周六"],["3128:1848","extra",295,275,62,79,"周日"],["3128:1854","extra",20,421,162,44,"10:00 – 11:3"],["3128:1856","extra",193,421,162,44,"14:00 – 15:3"]],"ticket":[["3128:1916","me",10,44,42,42,"导航 / 返回"],["3128:1964","book",20,721,164,48,"按钮 / 次操作"],["3128:1966","home",193,721,162,48,"按钮 / 主操作"],["3128:1925","extra",43,331,158,32,"5 月 10 日   周"],["3128:1926","extra",44,375,114,26,"14:00 – 15:3"]],"msg":[["3128:1992","back",10,44,42,42,"导航 / 返回"],["3128:2000","ticket",17,165,77,86,"活动提醒"],["3128:2005","note",105,165,77,86,"互动消息"],["3128:2010","orders",193,165,77,86,"物流"],["3128:2023","ticket",20,339,335,82,"预约提醒"],["3128:2030","note",20,424,335,82,"非遗传承"],["3128:2037","lesson",20,509,335,82,"砚台制作工作坊"],["3128:2043","qview",20,594,335,82,"峡砚商城"],["3128:2049","guide",20,679,335,82,"数墨融砚"]],"note":[["3128:2078","back",10,44,42,42,"导航 / 返回"],["3128:2083","master",20,96,335,51,"作者"]],"sent":[["3128:2142","club",10,44,42,42,"导航 / 返回"],["3128:2147","me",20,96,335,51,"作者"],["3128:2172","club",20,727,335,48,"按钮 / 主操作"]],"detail":[["3130:2111","back",10,44,42,42,"导航 / 返回"],["3130:2123","sku",20,571,335,52,"款式"],["3130:2138","qview",20,890,162,132,"青岚入砚"],["3130:2143","jview",193,890,162,132,"金枝映墨"],["3130:2150","bag",10,721,56,58,"购物袋"],["3130:2154","sku",76,725,137,48,"按钮 / 辅助操作"],["3130:2156","order",221,725,136,48,"按钮 / 主操作"]],"sku":[["3130:2182","back",10,44,42,42,"导航 / 返回"],["3130:2206","bag",20,730,335,48,"按钮 / 主操作"]],"bag":[["3130:2232","back",10,44,42,42,"导航 / 返回"],["3130:2243","detail",61,190,281,97,"紫玉生辉 · 卷云纹"],["3130:2254","shop",267,414,88,30,"更多砚台"],["3130:2259","qview",20,468,162,176,"青岚入砚"],["3130:2264","jview",193,468,162,176,"金枝映墨"],["3130:2273","order",186,725,169,48,"按钮 / 主操作"]],"order":[["3130:2299","back",10,44,42,42,"导航 / 返回"],["3130:2308","detail",33,250,309,96,"紫玉生辉 · 卷云纹"],["3130:2328","orders",20,727,335,48,"按钮 / 主操作"]],"orders":[["3130:2354","me",10,44,42,42,"导航 / 返回"],["3130:2373","detail",34,240,307,97,"紫玉生辉 · 卷云纹"],["3130:2381","order",215,378,126,48,"按钮 / 次操作"],["3130:2384","shop",20,728,335,48,"按钮 / 次操作"]],"green":[["3129:1945","bag",22,54,22,22,"Shopping bag"],["3129:1947","search",18,96,339,42,"检索 / 输入框"],["3129:1954","home",7,731,69,58,"底栏 / 首页"],["3129:1959","club",80,731,69,58,"底栏 / 工作坊"],["3129:1974","me",299,731,69,58,"底栏 / 我的"],["3129:1983","shop",20,154,45,42,"紫砂石"],["3129:1988","gold",169,154,45,42,"金纹石"],["3129:1990","filter",293,154,64,32,"更多筛选"],["3129:1994","qview",18,205,339,285,"本期选砚"],["3129:2000","qview",20,498,335,40,"查看款式"],["3129:2002","qview",268,503,86,30,"查看详情"],["3129:2010","exhibit",260,566,94,30,"去看展览"],["3129:2016","exhibit",18,611,107,102,"图录 · 1"],["3129:2018","exhibit",134,611,107,102,"图录 · 2"],["3129:2020","exhibit",250,611,107,102,"图录 · 3"]],"gold":[["3129:2045","bag",22,54,22,22,"Shopping bag"],["3129:2047","search",18,96,339,42,"检索 / 输入框"],["3129:2054","home",7,731,69,58,"底栏 / 首页"],["3129:2059","club",80,731,69,58,"底栏 / 工作坊"],["3129:2074","me",299,731,69,58,"底栏 / 我的"],["3129:2083","shop",20,154,45,42,"紫砂石"],["3129:2085","green",90,154,45,42,"青砂石"],["3129:2090","filter",293,154,64,32,"更多筛选"],["3129:2094","jview",18,205,339,285,"本期选砚"],["3129:2100","jview",20,498,335,40,"查看款式"],["3129:2102","jview",268,503,86,30,"查看详情"],["3129:2110","exhibit",260,566,94,30,"去看展览"],["3129:2116","exhibit",18,611,107,102,"图录 · 1"],["3129:2118","exhibit",134,611,107,102,"图录 · 2"],["3129:2120","exhibit",250,611,107,102,"图录 · 3"]],"filter":[["3129:2144","back",10,44,42,42,"导航 / 返回"],["3129:2151","detail",20,180,105,44,"浅浮雕"],["3129:2155","exhibit",135,180,105,44,"镂空雕"],["3129:2157","exhibit",250,180,105,44,"平刻"],["3129:2161","green",20,325,105,44,"巴渝山水"],["3129:2163","gold",135,325,105,44,"花鸟草木"],["3129:2165","detail",250,325,105,44,"吉祥纹样"],["3129:2172","detail",20,508,335,87,"紫玉生辉 · 紫砂石砚"],["3129:2180","shop",20,728,129,48,"按钮 / 次操作"],["3129:2182","detail",159,728,196,48,"按钮 / 主操作"]],"qview":[["3129:2208","back",10,44,42,42,"导航 / 返回"],["3129:2219","green",20,728,162,48,"按钮 / 次操作"],["3129:2221","guide",193,728,162,48,"按钮 / 主操作"]],"jview":[["3129:2247","back",10,44,42,42,"导航 / 返回"],["3129:2258","gold",20,728,162,48,"按钮 / 次操作"],["3129:2260","guide",193,728,162,48,"按钮 / 主操作"]],"incise":[["3127:1849","back",10,44,42,42,"导航 / 返回"],["3127:1855","polish",0,147,375,305,"松亭山水 · 观察"],["3127:1874","polish",20,730,335,48,"按钮 / 主操作"],["3127:1860","craft",21,480,78,40,"第1步"],["3127:1863","craft2",106,480,78,40,"第2步"],["3127:1869","polish",276,480,78,40,"第4步"]],"polish":[["3127:1902","craft",10,44,42,42,"导航 / 返回"],["3127:1908","collect",0,147,375,305,"松亭山水 · 观察"],["3127:1927","collect",20,730,335,48,"按钮 / 主操作"],["3127:1913","craft",21,480,78,40,"第1步"],["3127:1916","craft2",106,480,78,40,"第2步"],["3127:1919","incise",191,480,78,40,"第3步"]],"collect":[["3127:1955","back",10,44,42,42,"导航 / 返回"],["3127:1960","polish",18,242,339,190,"制砚记录"],["3127:1968","done",18,448,339,190,"拓印记录"],["3127:1976","home",20,727,335,48,"按钮 / 次操作"]],"learn":[["3127:2002","back",10,44,42,42,"导航 / 返回"],["3127:2021","craft",20,730,335,48,"按钮 / 主操作"]],"press":[["3127:2047","puzzle",10,44,42,42,"导航 / 返回"],["3127:2054","done",21,203,333,333,"九片归位"],["3127:2078","done",20,730,335,48,"按钮 / 主操作"]]},"labels":{"home":"01   首页","club":"02   融砚工作坊","post":"03   发布笔记","shop":"04   峡砚商城","me":"05   我的","a":"06   初见 · 山水","b":"07   初见 · 龙纹","c":"08   初见 · 云水","login":"09   登录","search":"10   全站搜索","intro":"11   合川峡砚","master":"12   非遗传承人","guide":"13   展厅导览","exhibit":"14   峡砚展览","lesson":"15   在线课堂","craft":"16   口袋工匠","craft2":"17   工序 · 构图","rub":"18   传心拓印","puzzle":"19   拓片拼图","done":"20   拓印 · 完成","book":"21   活动预约","ticket":"22   预约凭证","msg":"23   消息","note":"24   工作坊笔记","sent":"25   我的发布","detail":"26   紫砂石砚","sku":"27   选择款式","bag":"28   购物袋","order":"29   确认订单","orders":"30   我的订单","green":"31   青砂石砚","gold":"32   金纹石砚","filter":"33   选砚","qview":"34   青砂石砚","jview":"35   金纹石砚","incise":"36   工序 · 雕刻","polish":"37   工序 · 打磨","collect":"38   我的作品","learn":"39   图解砚台","press":"40   拓印 · 上墨"},"boxes":{"home":[56,52,0],"club":[483,52,0],"post":[910,52,0],"shop":[1337,52,0],"me":[1764,52,0],"a":[56,52,1],"b":[483,52,1],"c":[910,52,1],"login":[1337,52,1],"search":[1764,52,1],"intro":[56,52,2],"master":[483,52,2],"guide":[910,52,2],"exhibit":[1337,52,2],"lesson":[1764,52,2],"craft":[56,52,3],"craft2":[483,52,3],"rub":[910,52,3],"puzzle":[1337,52,3],"done":[1764,52,3],"book":[56,52,4],"ticket":[483,52,4],"msg":[910,52,4],"note":[1337,52,4],"sent":[1764,52,4],"detail":[56,52,5],"sku":[483,52,5],"bag":[910,52,5],"order":[1337,52,5],"orders":[1764,52,5],"green":[56,52,6],"gold":[483,52,6],"filter":[910,52,6],"qview":[1337,52,6],"jview":[1764,52,6],"incise":[56,52,7],"polish":[483,52,7],"collect":[910,52,7],"learn":[1337,52,7],"press":[1764,52,7]}},assets={8:"asset-0.webp",9:"asset-1.webp"};
const $=s=>document.querySelector(s),stage=$('#device'),A='abc'.split(''),tabs=['home','club','shop','me','green','gold'],stages=['craft','craft2','incise','polish'];
let current='',historyStack=[],scale=1,selectedDay=2,selectedTime=1,vis=true,like=false,saved=false,dragged=0,offsets={},title='我的第一方合川峡砚',body='这方砚是上周在合川挑的。买的时候只顾着看砚边的花纹，回家才发现砚堂里也有几道浅浅的石纹。',extraImg='',comments=[];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion(e,f,d=300,opts={}){if(reduce)return;return e.animate(f,{duration:d,easing:'cubic-bezier(.18,.71,.18,1)',...opts})}
function size(){scale=Math.min(innerWidth/375,innerHeight/812);$('#stage').style.setProperty('--z',scale)}
addEventListener('resize',size);size();
for(const box of Object.values(data.boxes)){box[0]=box[1]=-40}
function create(p,c,tag='div',txt=''){let t=document.createElement(tag);t.className=c;t.textContent=txt;p.append(t);return t}
function pos(t,x,y,w,h){Object.assign(t.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',position:'absolute'});return t}
function area(p,x,y,w,h,name,fn,cls='hit'){const b=pos(create(p,'area '+cls,'button'),x,y,w,h);b.ariaLabel=name;b.onclick=e=>{if(performance.now()<dragged)return;e.stopPropagation();fn(b,e)};return b}
function tip(p,s){p.querySelector('.message')?.remove();const t=create(p,'message fade','div',s);setTimeout(()=>t.remove(),1950)}
const icon=path=>'<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>';
const paths={plus:'M12 3v18M3 12h18',arrow:'M4 12h16m-7-7 7 7-7 7',check:'M4 12l5 5L20 6',heart:'M12 21 3.3 12.1C-1.8 6.1 6.4-.9 12 5.7c5.6-6.6 13.8.4 8.7 6.4Z',mark:'M5 21V4Q5 3 6 3H18Q19 3 19 4V21L12 16Z',layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',edit:'M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6M18 3l3 3-10 10-4 1 1-4z',feather:'m2 22 13-13M6 18v-6L14 4a4.25 4.25 0 1 1 6 6l-8 8H6Zm6-4h4'};
function fan(p){let veil;const toggle=area(p,165,739,45,39,'创作菜单',b=>{b.classList.toggle('open');if(veil){let q=veil;motion(q,[{opacity:1},{opacity:0}],165);setTimeout(()=>q.remove(),155);veil=null;return}
veil=create(p,'backdrop');veil.onclick=()=>toggle.click();const m=create(veil,'fan');motion(m,[{opacity:0,transform:'translateY(24px) scale(.74)'},{opacity:1,transform:'none'}],240);[['拼拓片','layers','rub'],['发笔记','edit','post'],['学制砚','feather','craft']].forEach(([tx,ic,k],i)=>{let btn=area(m,34+92*i,i===1?21:59,78,80,tx,()=>go(k),'choice');btn.innerHTML='<i>'+icon(paths[ic])+'</i>'+tx;motion(btn,[{opacity:0,transform:'translate('+((1-i)*88)+'px,95px) scale(.14)'},{opacity:1,transform:'translate(0,-5px)'},{opacity:1,transform:'none'}],390,{delay:40*i,fill:'backwards'})})},'plus');toggle.innerHTML=icon(paths.plus)}
const days=['周四','周五','周六','周日'],times=['10:00 – 11:30','14:00 – 15:30'];
function booking(p){let ok=false,pin,dist=0,sx=0;
function reset(){ok=false;slide.classList.remove('ok');slide.firstChild.textContent='滑动确认预约';knob.innerHTML=icon(paths.arrow);move(0,true)}
function move(x,animate){knob.style.transition=animate?'transform .34s cubic-bezier(.22,.75,.23,1.12)':'none';knob.style.transform='translateX('+x+'px)'}
function confirm(){ok=true;slide.classList.add('ok');knob.innerHTML=icon(paths.check);slide.firstChild.textContent='查看预约码';move(283,true)}
const slide=area(p,20,724,335,52,'滑动确认预约',()=>{if(ok)go('ticket');else confirm()},'swipe');create(slide,'','span','滑动确认预约');let knob=create(slide,'thumb','i');knob.innerHTML=icon(paths.arrow);
slide.onpointerdown=e=>{if(ok)return;pin=e.pointerId;slide.setPointerCapture(pin);sx=e.clientX;dist=0};slide.onpointermove=e=>{if(ok||pin!==e.pointerId)return;dist=Math.min(283,Math.max(0,(e.clientX-sx)/scale));move(dist,false)};slide.onpointerup=e=>{if(pin!==e.pointerId)return;pin=null;if(dist>4){dragged=performance.now()+250;if(dist>188)confirm();else reset()}};slide.onpointercancel=()=>{pin=null;reset()};
const controls=[];function paint(){controls.forEach((b,i)=>{const a=i<4?i===selectedDay:i-4===selectedTime;b.classList.toggle('active',a);b.innerHTML=i<4?'<span>'+days[i]+'</span><strong>'+(8+i)+'</strong><i>'+(a?'已选':'可约')+'</i>':times[i-4]+(a?'　✓':'')})}
data.h.book.filter(o=>o[1]==='extra').forEach(([id,d,x,y,w,h],i)=>controls.push(area(p,x-.5,y,w+1,h,i<4?days[i]:times[i-4],b=>{if(i<4)selectedDay=i;else selectedTime=i-4;paint();reset();motion(b,[{transform:'scale(.93)'},{transform:'scale(1)'}])},i<4?'day':'period')));paint()}
function reaction(p){for(let [isLike,x] of [[true,165],[false,293]]){let b=area(p,x,727,61,44,isLike?'点赞':'收藏',()=>{if(isLike)like=!like;else saved=!saved;paint();motion(b.firstChild,[{transform:'scale(.78)'},{transform:'translateY(-5px) scale(1.32)'},{transform:'none'}],350);if(isLike?like:saved)for(let a=0;a<6;a++){let q=create(b,'','i');motion(q,[{opacity:1},{opacity:0,transform:'translate('+Math.sin(a*1.047)*21+'px,'+Math.cos(a*1.047)*21+'px)'}],400);setTimeout(()=>q.remove(),410)}},'react '+(isLike?'like':''));function paint(){const on=isLike?like:saved;b.innerHTML=icon(isLike?paths.heart:paths.mark)+((isLike?128:32)+(on?1:0));b.classList.toggle('active',on)}paint()}
let edit=pos(create(p,'field','input'),20,729,134,41);edit.placeholder='写下你的评论';edit.maxLength=35;edit.style.cssText+=';border-radius:21px;background:#e8e9d9;font-size:13px;padding:0 12px';edit.onkeydown=e=>{if(e.key==='Enter'&&edit.value.trim()){comments.push(edit.value.trim());edit.value='';edit.blur();go('note',true);let v=stage.lastChild.querySelector('.scroll');v.scrollTop=v.scrollHeight}};area(p,228,726,62,45,'评论',()=>{let v=p.querySelector('.scroll');v.scrollTo({top:v.scrollHeight,behavior:'smooth'})});
if(comments.length){let l=p.querySelector('.article');let counter=pos(create(p,'area','span',String(44+comments.length)),259,736,27,28);counter.style.cssText+=';pointer-events:none;background:#fffbef;font:13px Arial';let ct=pos(create(l,'','div','评论  '+(44+comments.length)),20,634,115,24);ct.style.cssText+=';font:600 17px/24px SimSun;background:#f7f3e7';comments.forEach((tx,j)=>{let line=pos(create(l,'','div','我　'+tx),20,757+62*j,335,60);line.style.cssText+=';border-top:1px solid #dce4df;padding:12px;overflow-wrap:anywhere'});l.style.height=758+comments.length*62+'px'}}
function paper(p,k){let written=k==='sent',target=written?p.querySelector('.article'):p;
let a=pos(create(target,'field',written?'div':'input'),written?18:34,written?410:121,written?340:307,36);let t=pos(create(target,'field',written?'div':'textarea'),written?19:34,written?461:185,written?338:308,written?95:78);
a.style.cssText+=';font:600 20px/32px STSong,SimSun,serif;overflow:hidden;white-space:nowrap';let cr=written?'#f7f3e7':'#fffbef';a.style.background=t.style.background=cr;
if(written){a.textContent=title;t.textContent=body;t.style.height='93px';t.style.overflow='auto';t.style.overflowWrap='anywhere';if(!vis){let u=pos(create(target,'area','div','仅自己可见'),260,19,75,26);u.style.background='#d6e2cf';u.style.fontSize='12px'}return}
a.value=title;t.value=body;a.maxLength=15;t.maxLength=72;a.oninput=()=>title=a.value;let length=pos(create(p,'area'),245,266,101,24);length.style.cssText+=';background:#fffbef;font:12px Arial;color:#65776d;justify-content:end;padding-right:6px';t.oninput=()=>{body=t.value;length.textContent=body.length+' / 72'};t.oninput();
let sw=area(p,288,593,51,28,'公开可见',()=>{vis=!vis;sw.classList.toggle('off',!vis);motion(sw.firstChild,[{right:(vis?26:3)+'px',width:'22px'},{right:'7px',width:'37px'},{right:(vis?3:26)+'px',width:'22px'}],270);tip(p,vis?'公开可见':'仅自己可见')},'toggle'+(vis?'':' off'));create(sw,'','i');
let add=area(p,244,307,96,96,'本地预览照片',()=>file.click());let file=create(p,'','input');file.hidden=true;file.type='file';file.accept='image/*';function show(){if(extraImg){add.style.background='center/cover url('+extraImg+')';p.querySelector('.added')?.remove();let ed=pos(create(p,'area added','div','已添加 3 张照片'),33,412,110,24);ed.style.cssText+=';background:#fffbef;font-size:12px;color:#556862;justify-content:start'}}file.onchange=()=>{let f=file.files[0];if(f){if(extraImg)URL.revokeObjectURL(extraImg);extraImg=URL.createObjectURL(f);show()}};show()}
function dots(p,i,j){let r=create(p,'dots');for(let [n,v] of A.entries())area(r,10.5+n*26,0,26,28,'第 '+(n+1)+' 页',()=>go(v));const el=create(r,'worm');let x=13+i*26;el.style.left=x+'px';el.style.width='21px';if(j>=0)motion(el,[{left:13+j*26+'px',width:'21px'},{left:13+Math.min(j,i)*26+'px',width:(21+26*Math.abs(i-j))+'px'},{left:x+'px',width:'21px'}],440)}
function search(p){let ip=pos(create(p,'field','input'),59,108,277,32);ip.placeholder='搜索峡砚、工艺、活动';ip.style.cssText+=';background:#fffbef;font-size:14px';let rs=create(p,'result');rs.hidden=true;ip.oninput=()=>{const q=ip.value.trim();rs.innerHTML='';rs.hidden=!q;if(!q)return;const keys={lesson:'制砚入门 制砚课堂 工艺',master:'易宗成 匠人',exhibit:'松亭山水砚 展品',detail:'紫玉生辉 紫砂石 浅浮雕 卷云纹',qview:'青岚入砚 青砂石 山水纹',jview:'金枝映墨 金纹石 花鸟纹',intro:'合川峡砚 峡砚小识',guide:'数字展厅',rub:'传心拓印 山水 拓片 拼图',book:'预约 活动 工作坊',craft:'工序 口袋工匠 选石',learn:'砚堂 砚边 砚池',note:'砚台 试水',incise:'浮雕 雕刻 松枝'};let l=Object.keys(data.labels).filter(k=>(data.labels[k]+(keys[k]||'')).includes(q));if(!l.length)rs.textContent='暂无相关内容';for(const k of l){let b=create(rs,'','button',data.labels[k].slice(5)+'　›');b.onclick=()=>go(k)}}}
function inkPlay(p,k){
 if(k!=='puzzle'&&k!=='press')return;
 const hits=[...p.querySelectorAll('button.area')], xy=e=>{let r=p.getBoundingClientRect();return [(e.clientX-r.left)*375/r.width,(e.clientY-r.top)*812/r.height]};
 if(k==='press'){
  const board=hits.find(el=>el.offsetWidth===333), btn=hits.find(el=>el.offsetWidth===335);
  const cover=pos(create(p,'inkwash'),27,209,321,321);cover.style.cssText+=';pointer-events:none;background:#fffbee;opacity:.76;transition:opacity .3s';
  let count=0,busy=false;board.ariaLabel='轻拍上墨';btn.ariaLabel='揭纸';
  const reveal=()=>{if(busy)return;busy=true;cover.style.opacity='0';let copy=pos(create(p,'area'),21,203,333,333),[x,y]=data.boxes.press;
   Object.assign(copy.style,{backgroundImage:p.style.backgroundImage,backgroundSize:'375px 812px',backgroundPosition:-(x+61)+'px '+(-(y+243))+'px',pointerEvents:'none',transformOrigin:'top center'});
   motion(copy,[{boxShadow:'0 0 0 #0000'},{transform:'perspective(850px) rotateX(12deg) translateY(-42px) scale(.91)',boxShadow:'0 18px 30px #31281840'}],480,{fill:'forwards'});
   setTimeout(()=>{if(stage.lastElementChild===p)go('done')},reduce?0:435)};
  board.onclick=e=>{if(count>=3)return reveal();e.stopPropagation();
   const [x,y]=e.detail?xy(e):[187,369], pulse=pos(create(p,'area'),x-34,y-34,68,68);
   pulse.style.cssText+=';pointer-events:none;border-radius:50%;background:radial-gradient(#2933209c,transparent 68%)';
   motion(pulse,[{transform:'scale(.32)',opacity:1},{transform:'scale(2.4)',opacity:0}],490);setTimeout(()=>pulse.remove(),500);
   cover.style.opacity=String(.76*(1-(++count)/3));if(count===3){board.ariaLabel='轻点揭纸';motion(btn,[{boxShadow:'0 0 0 3px #648363a8'},{boxShadow:'0 0 0 12px #64836300'}],650)}
  };btn.onclick=reveal;return
 }
 let active=null,locked=false;
 const [sx,sy]=data.boxes.puzzle;
 const make=(left)=>{const g=pos(create(p,'area'),left,613,99,99);Object.assign(g.style,{pointerEvents:'none',zIndex:9,backgroundImage:p.style.backgroundImage,backgroundSize:'375px 812px',backgroundPosition:-(sx+40+left)+'px '+(-(sy+653))+'px',borderRadius:'5px',boxShadow:'0 6px 20px #28382840'});return g};
 const slot=pos(create(p,'area'),135,317,105,105);slot.style.cssText+=';pointer-events:none;transition:box-shadow .15s;border-radius:4px';
 function place(g,left,ok,cancel=false){
   const hit=ok&&left===137;locked=hit;slot.style.boxShadow='none';
   const end=hit?'translate(1px,-293px) scale(1.061)':'none';
   motion(g,[{transform:g.style.transform||'none'},{transform:end}],320,{easing:'cubic-bezier(.24,.86,.33,1.07)'});g.style.transform=end;
   if(!hit&&!cancel)tip(p,left===137?'请放到问号处':left===22?'这块在左侧，请重新选择。':'这块在右侧，请重新选择。');
   setTimeout(()=>{if(hit&&stage.lastElementChild===p)go('press');else g.remove()},reduce?0:336)
 }
 for(const b of hits.filter(el=>el.offsetTop===613&&el.offsetWidth===99)){
  const left=b.offsetLeft;let block=false;
  b.ariaLabel=['左侧碎片','中间碎片','右侧碎片'][(left-22)/115];b.style.touchAction='none';b.style.cursor='grab';
  b.onclick=e=>{e.stopPropagation();if(locked||block&&e.detail)return;if(left!==137){let g=make(left);motion(g,[{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(4px)'},{transform:'none'}],250);place(g,left,false)}else place(make(left),left,true)};
  b.onpointerdown=e=>{if(active||locked||!e.isPrimary||e.button!==0)return;p.querySelector('.message')?.remove();block=false;let [x,y]=xy(e);active={id:e.pointerId,x,y};b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{if(active?.id!==e.pointerId||!b.hasPointerCapture(e.pointerId))return;
    let [x,y]=xy(e),dx=x-active.x,dy=y-active.y;if(!active.g&&Math.hypot(dx,dy)<5)return;
    if(!active.g){block=true;active.g=make(left);b.style.cursor='grabbing'}
    active.g.style.transform='translate('+dx+'px,'+dy+'px) scale(1.06)';
    slot.style.boxShadow=(Math.abs(x-187.5)<64&&Math.abs(y-369.5)<64)?'0 0 0 3px #d6b174':'0 0 0 2px #f9efd2'
  };
  function finish(e){if(active?.id!==e.pointerId)return;let g=active.g;active=null;b.style.cursor='grab';if(!g)return;const [x,y]=xy(e);place(g,left,e.type==='pointerup'&&Math.abs(x-187.5)<64&&Math.abs(y-369.5)<64,e.type!=='pointerup')}
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=finish;
 }
}
function galleryImage(index,side=375,dy=0){return {url:'url('+assets[9]+')',pos:-(index%4*side)+'px '+(-Math.floor(index/4)*side-dy)+'px'}}
function lightbox(p,x,y,w,h,cut,alt,el=p){
 let layer=pos(create(p,'viewbox','button'),0,0,375,812);
 layer.style.cssText+=';z-index:30;background:#202a20e3;display:flex;align-items:center;justify-content:center;touch-action:none;overflow:hidden';
 const picture=create(layer,'','div');let z=Math.min(345/w,650/h);
 Object.assign(picture.style,{borderRadius:'7px',width:w+'px',height:h+'px',backgroundImage:el.style.backgroundImage,backgroundPosition:cut||'0 0',backgroundSize:el.style.backgroundImage.includes('40.webp')?'375px 812px':cut?'auto':'cover',transform:'scale('+z+')'});
 if(!cut)picture.style.backgroundPosition='center';
 let close=pos(create(layer,'','span','×'),310,54,44,44);close.style.cssText+=';font:28px/44px Arial;color:#fff';
 layer.ariaLabel='关闭'+alt;layer.onclick=()=>layer.remove();motion(layer,[{opacity:0},{opacity:1}],175);
 let pin;layer.onpointerdown=e=>{pin=[e.clientX,e.clientY]};layer.onpointerup=e=>{if(pin&&Math.hypot(e.clientX-pin[0],e.clientY-pin[1])>42){dragged=performance.now()+300;layer.remove()}}
}
function extras(p,k){
 const [sx,sy]=data.boxes[k];const cut=(x,y)=>-(sx+40+x)+'px '+(-(sy+40+y))+'px';
 if(k==='done')area(p,61,144,253,253,'放大拓片',()=>{let [x,y]=data.boxes.press;lightbox(p,61,144,321,321,-(x+67)+'px '+(-(y+249))+'px','拓片',{style:{backgroundImage:'url(assets/40.webp)'}})});
 if(k==='rub')area(p,63,147,249,249,'放大原图',()=>{let [x,y]=data.boxes.press;lightbox(p,63,147,321,321,-(x+67)+'px '+(-(y+249))+'px','原图',{style:{backgroundImage:'url(assets/40.webp)'}})});
 if(['shop','green','gold'].includes(k)){
  const options=[...p.querySelectorAll('button')].filter(b=>b.offsetTop===611);
  options.forEach((el,j)=>{el.ariaLabel='查看局部 '+(j+1);el.onclick=()=>{let item=galleryImage(['shop','green','gold'].indexOf(k)*3+j);lightbox(p,0,0,375,375,item.pos,'图片',{style:{backgroundImage:item.url}})}})
 }
 if(k==='sent'||k==='note'){
   const f=p.querySelector('.article'),delta=-375*Object.keys(data.scrolls).indexOf(k);
   const block=area(f,0,68,375,322,'查看大图',()=>{let item=galleryImage(11);lightbox(p,0,0,375,375,item.pos,'图片',{style:{backgroundImage:item.url}})});
   if(k==='sent'){
    let i=0;const images=[galleryImage(10,375,27),galleryImage(9,375,27)];if(extraImg)images.push({url:'url('+extraImg+')',extra:true});
    const show=()=>{const item=images[i];let img=f.querySelector('.carousel')||pos(create(f,'carousel'),0,68,375,322);img.style.cssText+=';pointer-events:none;overflow:hidden;background:#e8e6d6';img.replaceChildren();
      let shot=pos(create(img,'photo'),0,0,375,322);
      Object.assign(shot.style,{backgroundImage:item.url,backgroundPosition:item.pos||'center',backgroundSize:item.extra?'cover':'auto',transformOrigin:'0 0',transform:'none'});
      let c=pos(create(img,'area','span',(i+1)+' / '+images.length),300,272,60,26);c.style.cssText+=';font:12px Arial;color:white;background:#263326ee;border-radius:15px';
      motion(img,[{opacity:.3},{opacity:1}],250)};
    if(extraImg)show();block.style.height='322px';block.ariaLabel='下一张照片';block.onclick=()=>{i=(i+1)%images.length;show()};
    area(f,20,630,335,79,'第二张照片',()=>{i=1;show();p.querySelector('.scroll').scrollTo({top:0,behavior:'smooth'})})
   }
 }
 if(k==='me'){for(let btn of p.querySelectorAll('.hit')){if(btn.offsetTop===359){let sub=btn.ariaLabel.split(' /')[0];if(sub!=='待付款')btn.onclick=()=>tip(p,'暂无'+sub+'订单')}}}
 if(k==='orders'){for(let j=0;j<5;j++)area(p,9+72*j,98,70,49,['全部','待付款','待发货','待收货','已完成'][j],()=>{if(j>1)tip(p,'暂无'+['','','待发货','待收货','已完成'][j]+'订单');else tip(p,'1 笔待付款订单')})}
 if(k==='msg')area(p,280,165,78,86,'客服',()=>tip(p,'演示版暂未接入客服'));
}
let guestCount=1,guestName='张同学',guestPhone='183 **** 4812',topic='合川峡砚',placeName='重庆 · 合川';
function infoFunctions(p,k){
 const ink='#283828',paper='#fffbef';
 function member(label,value,x,y,w,callback){
   let b=area(p,x,y,w,32,label,()=>callback(b),'value');
   b.textContent=value;Object.assign(b.style,{background:paper,justifyContent:'end',color:'#4d5b48',fontSize:'13px',borderRadius:'0px'});return b
 }
 function sheet(label,choices,value,save,max=12){
   const overlay=pos(create(p,'sheet'),0,0,375,812);overlay.style.cssText+=';z-index:18;background:#162c1d5c;display:flex;align-items:end';
   const box=create(overlay,'');box.style.cssText='background:#f7f3e7;width:100%;padding:23px 23px 42px;border-radius:22px 22px 0 0;display:grid;gap:12px';
   const h=create(box,'','h3',label);h.style.cssText='margin:0 0 7px;font:600 19px SimSun';
   const close=()=>overlay.remove();overlay.onclick=e=>{if(e.target===overlay)close()};
   const set=v=>{save(v);close()};
   if(choices){for(let name of choices){const b=create(box,'','button',name);b.style.cssText='padding:13px;border-radius:12px;background:'+(name===value?'#d6e2cf':'#fffbef');b.onclick=()=>set(name)}}
   else{const ip=create(box,'','input');ip.autocomplete='off';ip.setAttribute('aria-label',label);ip.value=value;ip.maxLength=max;ip.style.cssText='font:16px Microsoft YaHei;background:#fffbef;border:1px solid #ccd4bf;outline-color:#728e71;border-radius:10px;padding:13px 16px';
    const ok=create(box,'','button','确定');ok.style.cssText='background:#8da38d;color:#172819;padding:13px;border-radius:24px;font-weight:600';ok.onclick=()=>{if(ip.value.trim())set(ip.value.trim())};ip.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)ok.click();if(e.key==='Escape')close()};ip.focus();ip.select()}
   const cancel=create(box,'','button','取消');cancel.style.cssText='color:#526750;padding:7px';cancel.onclick=close;
   motion(box,[{transform:'translateY(70%)'},{transform:'translateY(0)'}],255)
 }
 if(k==='book'){
   let name=member('姓名',guestName,133,550,186,b=>sheet('姓名',null,guestName,tx=>{guestName=tx;setName()},6));
   member('联系电话',guestPhone,133,607,186,b=>sheet('联系电话',null,guestPhone,tx=>{guestPhone=b.textContent=tx.length>7?tx.slice(0,3)+' **** '+tx.slice(-4):tx},13));
   const setName=()=>{name.textContent=guestName+(guestCount>1?' 等 '+guestCount+' 人':'')};setName();
   area(p,240,485,119,43,'参加人数',()=>sheet('参加人数',['1 人','2 人','3 人','4 人','5 人'],guestCount+' 人',v=>{guestCount=parseInt(v);setName()}));
   area(p,20,275,62,79,'已满',()=>tip(p,'当天名额已满'));
 }
 if(k==='ticket'){
   const l=pos(create(p,'','div','合川峡砚工作坊　·　'+guestName+'  '+guestCount+' 人'),42,419,288,30);
   l.style.cssText+=';background:#fffbef;color:#4d5b48;font-size:14px;line-height:26px'
 }
 if(k==='post'){
   member('话题',topic,132,479,187,b=>sheet('话题',['合川峡砚','制砚日记','传心拓印','非遗传承'],topic,v=>{b.textContent=topic=v}));
   member('地点',placeName,132,535,187,b=>sheet('地点',['重庆 · 合川','合川峡砚工作坊','不显示'],placeName,v=>{b.textContent=placeName=v}))
 }
 if(k==='sent'){
   let l=p.querySelector('.article');
   const line=pos(create(l,'','div','# '+topic+(topic==='制砚日记'?'':'　 # 制砚日记')),19,559,335,28);
   line.style.cssText+=';background:#f7f3e7;color:#4f6f54;line-height:24px';
   const stamp=pos(create(l,'','div','刚刚'+(placeName==='不显示'?'':' · '+placeName)),66,32,196,25);stamp.style.cssText+=';background:#f7f3e7;color:#4d5b48;line-height:22px;font-size:12px'
 }
 if(k==='sku'){area(p,142,501,125,48,'素面',()=>tip(p,'素面款暂时缺货'));area(p,241,589,115,63,'购买数量',()=>tip(p,'仅剩 1 件'))}
 if(k==='filter'){
   const buttons=[...p.querySelectorAll('button.hit')], group=buttons.filter(b=>b.offsetTop===180||b.offsetTop===325), action=buttons.find(b=>b.offsetLeft===159), card=buttons.find(b=>b.offsetTop===508);
   let first=0,second=2,chosen='detail';let names=['浅浮雕','镂空雕','平刻','巴渝山水','花鸟草木','吉祥纹样'];
   let products=[['青岚入砚','青砂石砚','420','green','qview'],['金枝映墨','金纹石砚','560','gold','jview'],['紫玉生辉','紫砂石砚','480','shop','detail']];
   function paint(){for(let [i,el] of group.entries()){let on=i<3?first===i:second===i-3;el.textContent=names[i]+(on?' ✓':'');Object.assign(el.style,{background:on?'#d6e2cf':'#fffbef',border:on?'1px solid #526e53':'1px solid #fffbef',color:on?'#354d36':ink,borderRadius:'8px'});el.ariaLabel=names[i];el.setAttribute('aria-pressed',on);el.onclick=()=>{if(i<3)first=i;else second=i-3;paint()}}
    const [name,kind,price,key,target]=products[second];chosen=first===0?target:null;
    card.replaceChildren();card.style.cssText+=';background:#fffbef;border-radius:10px;display:flex;align-items:center;gap:14px;padding:6px;justify-content:center;font-size:14px';
    card.ariaLabel=chosen?name:'暂无匹配款式';
    if(chosen){let f=create(card,'','span'),thumb=galleryImage(12+second,80,3);
     Object.assign(f.style,{width:'80px',height:'74px',borderRadius:'7px',backgroundImage:thumb.url,backgroundSize:'320px auto',backgroundPosition:thumb.pos});
     let caption=create(card,'','span',name+' · '+kind);caption.style.cssText='width:190px;text-align:left;font-weight:600';create(caption,'','span',names[first]+'　 ¥ '+price).style.cssText='color:#586552;font-size:13px;font-weight:400;display:block;margin-top:8px';create(card,'','span','›').style.fontSize='20px'
    }else card.textContent='暂无匹配款式';
    card.onclick=action.onclick=()=>{if(chosen)go(chosen);else tip(p,'请选择其他工艺')};action.style.background=chosen?'transparent':'#ced3c4';action.style.borderRadius='26px';action.textContent=chosen?'':'暂无结果';action.ariaLabel=chosen?'查看详情':'暂无结果'
   }paint()
 }
}
function go(k,replace=false){if(k==='back'){k=historyStack.pop()||'home';replace=true}if(!data.boxes[k])return;let old=current;if(!replace&&old&&old!==k)historyStack.push(old);current=k;let prev=stage.lastElementChild;if(prev){prev.style.pointerEvents='none';prev.inert=true;}
const id=data.labels[k].slice(0,2);stage.dataset.page=id;stage.setAttribute('aria-label',data.labels[k].slice(5));const p=create(stage,'page view');p.dataset.key=k;p.dataset.page=id;p.ariaLabel=data.labels[k];
const img=create(p,'base','img');img.alt='';img.draggable=false;img.src='assets/'+id+'.webp';p.style.backgroundImage='url('+img.src+')';p.style.backgroundPosition='0 0';
const sc=data.scrolls[k];let inner,view;if(sc){let [,left,top,w,h,ls]=sc;view=pos(create(p,'scroll'),left,top,w,h);inner=create(view,'article');inner.style.height=ls[0][5]+'px';inner.style.backgroundImage='url('+assets[8]+')';inner.style.backgroundPosition=(-375*Object.keys(data.scrolls).indexOf(k))+'px 0';let sharpLayer=pos(create(inner,'long-plate','img'),0,0,w,h);sharpLayer.alt='';sharpLayer.draggable=false;sharpLayer.onload=()=>sharpLayer.style.height=Math.round(sharpLayer.naturalHeight*w/sharpLayer.naturalWidth)+'px';sharpLayer.src='assets/'+k+'.webp';view.onscroll=()=>offsets[k]=view.scrollTop;if(offsets[k])view.scrollTop=offsets[k]}
for(let [id,dest,l,t,w,h,n]of data.h[k]){if(dest==='extra'||A.includes(k)&&w===5)continue;let scroll=sc&&t>=sc[2]&&(!(/底栏|购物袋/.test(n)||k==='detail'&&t===725||k==='sent'&&t===727)&&!(t>=710&&h<=58&&k==='lesson'));let el=scroll?inner:p;if(scroll)t-=sc[2];if(w<37){l-=(37-w)/2;w=37}if(h<32){t-=(32-h)/2;h=32}
area(el,l,t,w,h,n+' / '+(data.labels[dest]?.slice(5)||'返回'),b=>{if(k==='post'&&dest==='sent'&&(!title.trim()||!body.trim()))return tip(p,'请填写标题和正文');go(dest)})}
if(tabs.includes(k))fan(p);if(A.includes(k)){dots(p,A.indexOf(k),A.indexOf(old));let start;p.style.touchAction='pan-y';p.addEventListener('pointerdown',e=>start=e.clientX);p.addEventListener('pointerup',e=>{let d=e.clientX-start;if(Math.abs(d)>44){dragged=performance.now()+350;go(A[A.indexOf(k)+(d<0?1:-1)]||(d<0?'login':'a'))}})}
if(k==='book')booking(p);if(k==='ticket'){for(let [i,[y,v]]of [[331,'5 月 '+(selectedDay+8)+' 日　'+days[selectedDay]],[375,times[selectedTime]]].entries()){let l=pos(create(p,'area','div',v),42,y-1,252,35);l.style.cssText+=';background:#fffbef;justify-content:start;font:'+(i?'18px Arial':'600 22px SimSun')}}
if(k==='puzzle')for(let l of [22,252])area(p,l,613,99,99,'拓片',()=>{});
if(k==='craft2'||k==='incise'){let xx=k==='craft2'?209:179,yy=k==='craft2'?292:253;pos(create(p,'radar'),xx-3,yy-3,6,6)}
if(k==='post'||k==='sent')paper(p,k);if(k==='note')reaction(p);if(k==='search')search(p);
inkPlay(p,k);extras(p,k);infoFunctions(p,k);capsule(p);
if(prev){let reverse=replace?-1:1;let typ=(stages.includes(k)&&stages.includes(old))?'scale(1.12)':A.includes(k)||tabs.includes(k)?'translateY(3px)':k==='filter'||k==='sku'?'translateY(100px)':'translateX('+reverse*21+'px)';motion(p,[{opacity:.12,transform:typ},{opacity:1,transform:'none'}],stages.includes(k)?500:310);setTimeout(()=>prev.remove(),reduce?0:510)}
}
function leave(){
 if(parent!==window)parent.postMessage('case-exit','*');
 else{historyStack=[];go('home',true)}
}
function capsule(p){
 area(p,280,46,44,37,'更多',()=>{
  const layer=create(p,'mini fade'),sheet=create(layer,'','section');
  layer.onclick=e=>{if(e.target===layer)layer.remove()};
  for(const [label,action] of [['返回上一步',()=>go('back')],['回到首页',()=>{historyStack=[];go('home',true)}],['初见峡砚',()=>go('a')],['重新体验',()=>location.reload()],['取消',()=>layer.remove()]]){
    create(sheet,'','button',label).onclick=action
  }
  motion(sheet,[{transform:'translateY(90%)'},{transform:'none'}],315)
 });
 area(p,324,46,42,37,'退出体验',leave);
}
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select')||e.defaultPrevented)return;
 if(e.key==='Home'){e.preventDefault();historyStack=[];go('home',true);return}
 if(!['Escape','Backspace','ArrowLeft'].includes(e.key))return;
 e.preventDefault();const p=stage.lastElementChild,m=p.querySelector('.mini,.sheet,.viewbox,.backdrop');
 if(m){if(m.matches('.backdrop,.viewbox'))m.click();else m.remove()}
 else if(current==='home'&&e.key==='Escape')leave();else go('back');
});
addEventListener('message',e=>{if(e.source===parent&&e.data==='case-reset')location.reload()});
go('home');
})();
