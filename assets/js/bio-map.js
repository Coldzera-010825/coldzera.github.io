// About · Map notes. The component shares the page's navigation and language.
(() => {
'use strict';
const host = document.getElementById('journey-section');
if (!host) return;
const template = host.querySelector('#journey-template');
const root = host.attachShadow({mode:'open'});
root.append(template.content.cloneNode(true));
const $ = selector => root.querySelector(selector);
const panel = $('section');
const nav = document.querySelector('.pw-nav');
const fitHeader = () => host.style.setProperty('--journey-nav', Math.ceil(nav.getBoundingClientRect().height)+'px');
fitHeader();
new ResizeObserver(fitHeader).observe(nav);
const assets = './assets/fig/journey/';

// City histories and georeferenced map sheets. The first five are in timeline order.
// Index 5 is Sanjiang, 6 is the two-campus overview. Labels use fractions of each sheet.
const cities=[
  {
    "en": "Wenzhou",
    "zh": "温州",
    "period": [
      "Hometown · Zhejiang, China",
      "故乡 · 中国浙江"
    ],
    "prose": [
      "The coastal city where I grew up: river deltas, mountains stepping down into the sea, and a culture of restless, small-trader pragmatism. Most of my earliest curiosity about how places work—how land, water and people interlock—started here.",
      "我长大的海滨城市：江河入海、群山含海，以及一种永不停歇、小商小贩的务实气质。我最早对“地方如何运转”的好奇，都从这里开始。"
    ],
    "years": [
      "Hometown",
      "故乡"
    ]
  },
  {
    "en": "Ganzhou",
    "zh": "赣州",
    "period": [
      "2019 – 2023 · B.Sc. GIS, JXUST",
      "2019—2023 · 江西理工大学 · 地理信息科学 学士"
    ],
    "prose": [
      "Four undergraduate years in the red-soil hills of southern Jiangxi. Mornings in the GIS lab tracing rare-earth mining footprints from Landsat, afternoons biking through the old city wall. The discipline of remote sensing and Python—and a habit of asking what a map is hiding—was forged here.",
      "赣南红土丘陵间的本科四年。上午在 GIS 实验室用 Landsat 追踪稀土开采的足迹，下午骑车穿越老城墙。遥感与 Python 的基本功，以及“地图背后隐藏着什么”的习惯，都是在这里塑造的。"
    ],
    "years": [
      "2019 – 2023",
      "2019 — 2023"
    ]
  },
  {
    "en": "Bristol",
    "zh": "布里斯托",
    "period": [
      "2023 – 2024 · MSc, University of Bristol",
      "2023—2024 · 布里斯托大学 · 硕士"
    ],
    "prose": [
      "Across the world, into the pastel terraces and harbour fog of southwestern England. The MSc in Geographic Data Science taught me to think with code and with cities at once — spatial statistics, machine learning on satellite imagery, and long evenings in the Pervasive Media Studio debating what 'fair' means in a model.",
      "一路向西走到英格兰西南部。布里斯托大学的地理数据科学硕士，教会我同时用代码与城市思考问题——空间统计、遥感机器学习，以及在 Pervasive Media Studio 讨论“公平”于一个模型意味着什么的夜晚。"
    ],
    "years": [
      "2023 – 2024",
      "2023 — 2024"
    ]
  },
  {
    "en": "Beijing",
    "zh": "北京",
    "period": [
      "Joined 2025 · 51WORLD Digital Twin",
      "2025 年入职 · 51WORLD 数字孪生"
    ],
    "prose": [
      "I returned to China to work in Beijing. At 51WORLD, I worked on city-scale digital twins and sensor fusion, and learned how to explain a model’s findings and limitations in planning meetings.",
      "我回到中国，在北京加入 51WORLD，参与城市级数字孪生和多源传感器融合工作，也学习如何在规划会议上讲清模型的结果与局限。"
    ],
    "years": [
      "2025",
      "2025"
    ]
  },
  {
    "en": "Cardiff",
    "zh": "卡迪夫",
    "period": [
      "2026 – present · PhD, Cardiff University",
      "2026 年至今 · 卡迪夫大学 · 博士在读"
    ],
    "prose": [
      "I moved to Wales for my PhD in Earth Sciences at Cardiff University. Here I use geospatial data to study heatwaves, how heat exposure varies between neighbourhoods, and where communities need support to adapt.",
      "我来到威尔士，在卡迪夫大学攻读地球科学博士。我用地理空间数据研究热浪，关注不同街区的热暴露差异，以及哪些社区更需要适应支持。"
    ],
    "years": [
      "2026 – present",
      "2026 年至今"
    ]
  }
];
const plates=[
  {"name":"wenzhou","lat":27.9631,"lon":120.68498,"poi":["Wenzhou High School","浙江省温州中学"],"subtitle":["Wenrui Avenue","温瑞大道"],"ratio":1.397459165154265,"km":5.314622339025583,
   "labels":[
    ["Wutian","梧田街道",0.3967,0.1029],
    ["南仙大道","南仙大道",0.96274,0.12259,0.339],
    ["瓯海大道高架路","瓯海大道高架路",0.57092,0.24235,-0.193],
    ["Ouyue Avenue","瓯越大道",0.47357,0.92616,1.461],
    ["蛟凤路","蛟凤路",0.04334,0.36502,1.001],
    ["瓯海大道","瓯海大道",0.18303,0.41183,-0.518],
    ["瓯越大道高架路","瓯越大道高架路",0.44414,0.48138,1.502],
    ["南湖路","南湖路",0.25637,0.70606,-0.49],
    ["站南路","站南路",0.4761,0.19568,1.238],
    ["月乐西街","月乐西街",0.0948,0.10699,-0.283],
    ["博雅路","博雅路",0.35447,0.66223,1.423],
    ["西堡路","西堡路",0.04905,0.26683,-0.54],
    ["盛新路","盛新路",0.37467,0.25268,-0.293],
    ["东垟东路","东垟东路",0.56785,0.07391,-0.208],
    ["横河二路","横河二路",0.1931,0.95306,-0.421],
    ["梧三路","梧三路",0.40434,0.76743,1.219],
    ["金沙路","金沙路",0.77294,0.40732,-1.066],
    ["龙霞路","龙霞路",0.37417,0.93365,1.188],
    ["双凤路","双凤路",0.11306,0.51723,0.905],
    ["仙慈大道","仙慈大道",0.02061,0.96041,0.958],
    ["渊渟路","渊渟路",0.28346,0.8953,-0.457],
    ["汤家桥路","汤家桥路",0.83506,0.03841,1.523],
    ["三友路","三友路",0.6722,0.16725,-1.571],
    ["三茶路","三茶路",0.75448,0.94911,1.053],
    ["安澜路","安澜路",0.46255,0.31093,-1.047],
    ["仙垟路","仙垟路",0.75512,0.72437,0.978],
    ["东垟西路","东垟西路",0.2458,0.21094,-0.27],
    ["东方路","东方路",0.09311,0.82374,1.087],
    ["三垟大道","三垟大道",0.87089,0.54379,-1.251],
    ["张家桥路","张家桥路",0.80464,0.2429,-1.059],
    ["温中路","温中路",0.54944,0.40885,-0.146],
    ["月乐街道","月乐街道",0.29438,0.02246,-0.304],
    ["张严冯路","张严冯路",0.66674,0.49289,-0.112]
   ]},
  {"name":"ganzhou","lat":25.8574,"lon":114.92491,"poi":["Hongqi Campus","红旗校区"],"subtitle":["Jiangxi University of Science and Technology","江西理工大学"],"ratio":1.397459165154265,"km":5.414702345966266,
   "labels":[
    ["Dongwai","东外街道",0.729,0.6527],
    ["Nanwai","南外街道",0.6417,0.8168],
    ["Jiefang","解放街道",0.6069,0.238],
    ["Ganjiang","赣江街道",0.8141,0.5122],
    ["红旗大道","红旗大道",0.48953,0.55808,0.324],
    ["东江源高架路","东江源高架路",0.12084,0.31322,-0.851],
    ["金岭东大道","金岭东大道",0.06159,0.90105,0.009],
    ["赣通大道","赣通大道",0.39535,0.03105,0.389],
    ["迎宾高架路","迎宾高架路",0.93132,0.7433,-0.031],
    ["文明大道","文明大道",0.80612,0.75044,-0.032],
    ["五指峰路","五指峰路",0.34831,0.96908,-1.57],
    ["紫荆路","紫荆路",0.06988,0.19173,-0.132],
    ["杨梅渡大桥","杨梅渡大桥",0.25998,0.72117,-0.264],
    ["红旗大道辅道","红旗大道辅道",0.60689,0.60572,0.325],
    ["福寿路","福寿路",0.37317,0.76347,1.571],
    ["大公路","大公路",0.65244,0.41495,0.146],
    ["飞龙大桥","飞龙大桥",0.44656,0.89474,-1.465],
    ["金秋路","金秋路",0.16768,0.94467,1.233],
    ["青年路","青年路",0.51097,0.42195,0.318],
    ["东江源大道","东江源大道",0.23611,0.11961,-1.312],
    ["赣江路","赣江路",0.92214,0.36557,0.747],
    ["东阳山路","东阳山路",0.63984,0.70966,-1.071],
    ["西桥路","西桥路",0.37922,0.46439,1.199],
    ["稼轩路","稼轩路",0.52223,0.74017,0.265],
    ["章江北大道","章江北大道",0.47023,0.33104,-0.22],
    ["西河大桥","西河大桥",0.34568,0.35649,1.143],
    ["章江南大道","章江南大道",0.61989,0.92331,0.1],
    ["华鑫路","华鑫路",0.02026,0.05761,-1.402],
    ["东桥路","东桥路",0.92492,0.54289,-1.034],
    ["金东路","金东路",0.21859,0.39276,-0.704],
    ["金坪北大道","金坪北大道",0.1128,0.58838,0.086],
    ["香江大道","香江大道",0.04502,0.40448,0.145],
    ["金邮路","金邮路",0.1524,0.82783,0.042],
    ["高琰路","高琰路",0.39689,0.58352,-0.589],
    ["迎宾大道","迎宾大道",0.15339,0.73671,0.158],
    ["金凤东路","金凤东路",0.02547,0.56231,0.321],
    ["北京路","北京路",0.73203,0.29318,-0.008],
    ["关刀坪路","关刀坪路",0.9731,0.89253,0.105],
    ["濂溪路","濂溪路",0.78473,0.15227,0.936],
    ["健康路","健康路",0.77069,0.3972,1.379],
    ["厚德路","厚德路",0.70836,0.50926,0.049],
    ["八境路","八境路",0.70593,0.05498,1.134],
    ["云丘路","云丘路",0.38289,0.1712,-0.678],
    ["曹老巷","曹老巷",0.81996,0.24228,-0.592]
   ]},
  {"name":"bristol","lat":51.45635,"lon":-2.60406,"poi":["University of Bristol","布里斯托大学"],"subtitle":["Wills Memorial Building","威尔斯纪念楼"],"ratio":1.397459165154265,"km":3.749333492013344,
   "labels":[
    ["Cotham","Cotham",0.6009,0.1423],
    ["Clifton","Clifton",0.1999,0.2827],
    ["Kingsdown","Kingsdown",0.6592,0.2438],
    ["Old City","Old City",0.6759,0.5828],
    ["Hotwells","Hotwells",0.1751,0.7413],
    ["Spike Island","Spike Island",0.3812,0.8566],
    ["Cliftonwood","Cliftonwood",0.3165,0.7248],
    ["Wapping Wharf","Wapping Wharf",0.5893,0.9021],
    ["Broadmead","Broadmead",0.7765,0.4437],
    ["Stokes Croft","Stokes Croft",0.7611,0.2301],
    ["Redcliffe","Redcliffe",0.8045,0.7568],
    ["Finzels Reach","Finzels Reach",0.7732,0.6068],
    ["Ladies Mile","Ladies Mile",0.10525,0.07026,-1.086],
    ["Newfoundland Way","Newfoundland Way",0.95975,0.24175,-0.933],
    ["Park Street","Park Street",0.52128,0.57246,0.891],
    ["The Avenue","The Avenue",0.20837,0.16319,0.98],
    ["Princess Victoria Street","Princess Victoria Street",0.15919,0.59943,-0.407],
    ["Brunel Way","Brunel Way",0.14962,0.85365,-1.124],
    ["The Promenade","The Promenade",0.08243,0.29293,-1.291],
    ["Gibson Road","Gibson Road",0.69858,0.07283,0.743],
    ["Clanage Road","Clanage Road",0.06357,0.96911,-1.27],
    ["Hampton Road","Hampton Road",0.43881,0.07283,1.116],
    ["Hanbury Road","Hanbury Road",0.32161,0.3043,-1.369],
    ["Duchess Road","Duchess Road",0.29263,0.15833,0.873],
    ["Clifton Suspension Bridge","Clifton Suspension Bridge",0.06064,0.55727,-0.561],
    ["Woodland Road","Woodland Road",0.49131,0.33995,1.287],
    ["The Grove","The Grove",0.66707,0.78784,0.107],
    ["Clifton Park","Clifton Park",0.23114,0.42295,-0.321],
    ["Whiteladies Road","Whiteladies Road",0.40939,0.23482,1.338],
    ["Sussex Place","Sussex Place",0.95126,0.04461,-1.479],
    ["Franklyn Street","Franklyn Street",0.93201,0.14231,-0.873],
    ["Midland Road","Midland Road",0.96128,0.53044,1.06],
    ["Anvil Street","Anvil Street",0.95409,0.65865,0.537],
    ["Southwell Street","Southwell Street",0.58336,0.36477,-0.886],
    ["Mead Street","Mead Street",0.90397,0.93291,-0.579],
    ["Meridian Road","Meridian Road",0.56093,0.03337,-0.488],
    ["Picton Street","Picton Street",0.78503,0.12373,-1.176],
    ["Richmond Hill Avenue","Richmond Hill Avenue",0.34607,0.47642,-1.077],
    ["Cotham Vale","Cotham Vale",0.50302,0.16672,-0.752],
    ["Coronation Road","Coronation Road",0.67412,0.9472,-0.099],
    ["Deanery Road","Deanery Road",0.5131,0.69985,-0.268],
    ["University Road","University Road",0.47181,0.48148,-1.003],
    ["Temple Way Underpass","Temple Way Underpass",0.86859,0.50159,1.197],
    ["Eugene Street","Eugene Street",0.67472,0.3396,-0.869],
    ["Wade Street","Wade Street",0.9399,0.38315,0.725],
    ["York Place","York Place",0.3417,0.56885,-0.59],
    ["Islington Road","Islington Road",0.44993,0.96544,-0.099],
    ["Litfield Place","Litfield Place",0.13756,0.45513,0.081],
    ["Prince's Street","Prince's Street",0.87484,0.23863,0.774],
    ["Apsley Road","Apsley Road",0.31178,0.02214,-0.795],
    ["Temple Way","Temple Way",0.86958,0.63813,-1.387],
    ["Pritchard Street","Pritchard Street",0.84552,0.34952,1.113],
    ["Prewett Street","Prewett Street",0.76185,0.88368,0.174],
    ["Lewins Mead","Lewins Mead",0.68365,0.44701,-0.398],
    ["Saint Andrews Road","Saint Andrews Road",0.81445,0.02075,-0.853],
    ["Upper Belgrave Road","Upper Belgrave Road",0.19973,0.05411,1.163],
    ["Bridge Valley Road","Bridge Valley Road",0.03355,0.38412,-1.09],
    ["Greenbank Road","Greenbank Road",0.32433,0.95857,1.413],
    ["Jacobs Wells Road","Jacobs Wells Road",0.40562,0.66178,0.752]
   ]},
  {"name":"beijing","lat":39.94927,"lon":116.432012,"poi":["51WORLD","51WORLD"],"subtitle":["Linked Hybrid · 1 Xiangheyuan Road, Dongcheng","东城区东直门香河园路1号当代MOMA倍格硅巷"],"ratio":1.397459165154265,"km":4.612806239705712,
   "labels":[
    ["Hepingli","和平里街道",0.2272,0.3099],
    ["Xiangheyuan","香河园街道",0.4801,0.1442],
    ["Beixinqiao","北新桥街道",0.2469,0.7777],
    ["Zuojiazhuang","左家庄街道",0.7394,0.5376],
    ["东三环北路","东三环北路",0.94137,0.90538,-1.566],
    ["Dongzhimen Outer Street","东直门外大街",0.76884,0.81419,-0.009],
    ["2nd. Ring Road","北二环",0.21054,0.53751,-0.043],
    ["首都机场高速公路联络线","首都机场高速公路联络线",0.71157,0.40797,-0.868],
    ["North 3rd Ring Road","北三环",0.66041,0.08739,0.705],
    ["Jiaodaokou East Street","交道口东大街",0.04048,0.83333,-0.013],
    ["East 3rd Ring Road","东三环",0.93825,0.5597,-1.567],
    ["Shunyun Street","顺源街",0.85612,0.43703,-0.855],
    ["Sanlitun East 5th Street","三里屯东五街",0.87528,0.7289,-0.013],
    ["仓夹道","仓夹道",0.37935,0.89977,1.551],
    ["Zuojiazhuang West","左家庄西路",0.52544,0.27289,-1.561],
    ["和平里北街","和平里北街",0.18404,0.20618,-0.025],
    ["和平里东街","和平里东街",0.26155,0.44521,1.545],
    ["Qingniangou Road","青年沟路",0.18091,0.11457,-0.028],
    ["亮马河南路","亮马河南路",0.7741,0.65741,-0.141],
    ["Wudaoying Alley","五道营胡同",0.05274,0.57752,0.014],
    ["Hepingli Middle Street","和平里中街",0.03517,0.28953,-0.087],
    ["东直门南小街","东直门南小街",0.26805,0.88923,1.546],
    ["Xiangheyuan Road","香河园路",0.73355,0.31165,-0.861],
    ["朝阳党校路","朝阳党校路",0.64379,0.2068,0.696],
    ["Dongzhimen Inner Street","东直门内大街",0.14375,0.83021,-0.024],
    ["小黄庄前街","小黄庄前街",0.08936,0.053,-0.031],
    ["Dongtucheng Road","东土城路",0.38997,0.31353,1.54],
    ["Sanlitun Dongsanjie","三里屯东三街",0.85652,0.92612,0.011],
    ["Xiangheyuan North Street","香河园北街",0.49641,0.53203,-0.015],
    ["Jingmi Road","京密路",0.91572,0.03684,-0.861],
    ["Xingfucun Middle Road","幸福村中路",0.65679,0.97826,0.014],
    ["Xinghua Road","兴化路",0.05433,0.16638,1.54],
    ["Nongzhanguan North Road","农展馆北路",0.97531,0.72689,-0.004],
    ["胡家园路","胡家园路",0.61833,0.76864,1.544],
    ["凤凰环路-曙光南路","凤凰环路-曙光南路",0.7861,0.04495,-0.856],
    ["2nd. Ring Road","东二环",0.41597,0.65976,1.566],
    ["Xiaoyun Road","霄云路",0.92123,0.3396,-0.864],
    ["Guozijian Street","国子监街",0.07304,0.67502,-0.009],
    ["Xingfusancun Alley 4","幸福三村四巷",0.75559,0.93215,-0.009],
    ["北三环东路","北三环东路",0.73971,0.19453,0.719],
    ["South Xibahe Road","西坝河南路",0.52455,0.02567,-0.863],
    ["West Hepingli Street","和平里西街",0.13928,0.31339,1.535],
    ["东直门外斜街","东直门外斜街",0.60568,0.57572,-0.855],
    ["North Dongsi Street","东四北大街",0.10579,0.92473,1.548],
    ["Shizipo Street","十字坡街",0.51641,0.86482,1.523],
    ["Dongyangwei Street","东扬威街",0.38471,0.78625,1.561],
    ["South Zuojiazhuang Byway","左家庄南斜街",0.61377,0.37663,1.444],
    ["东直门北小街","东直门北小街",0.26666,0.66871,1.566],
    ["Andingmen East Avenue","安定门东大街",0.37434,0.52711,0.098]
   ]},
  {"name":"cardiff","lat":51.4877,"lon":-3.17898,"poi":["Cardiff University","卡迪夫大学"],"subtitle":["Main Building · Museum Avenue","主楼 · 博物馆大道"],"ratio":1.397459165154265,"km":3.7467578861630604,
   "labels":[
    ["Cardiff","Cardiff",0.496,0.751],
    ["Roath","Roath",0.7728,0.2473],
    ["Cathays","Cathays",0.5135,0.2709],
    ["Pontcanna","Pontcanna",0.1167,0.5678],
    ["Plasnewydd","Plasnewydd",0.7038,0.4899],
    ["Canal Quarter","Canal Quarter",0.6106,0.7348],
    ["Tredegarville","Tredegarville",0.6999,0.5965],
    ["Crockherbtown","Crockherbtown",0.5685,0.7129],
    ["Riverside","Riverside",0.3171,0.8553],
    ["Castle Quarter","Castle Quarter",0.4787,0.7958],
    ["Adamsdown","Adamsdown",0.8705,0.6528],
    ["Museum Avenue","Museum Avenue",0.47026,0.50389,0.926],
    ["Robert Street","Robert Street",0.50485,0.11431,0.592],
    ["Arabella Street","Arabella Street",0.63813,0.134,1.359],
    ["Blenheim Road","Blenheim Road",0.86103,0.15931,-0.736],
    ["East Tyndall Street","East Tyndall Street",0.89875,0.85373,-0.368],
    ["Salisbury Road","Salisbury Road",0.59982,0.49002,1.332],
    ["Lisvane Street","Lisvane Street",0.38947,0.15169,0.717],
    ["Colum Road","Colum Road",0.38913,0.374,0.689],
    ["Richmond Road","Richmond Road",0.62518,0.37803,1.373],
    ["Ninian Park Road","Ninian Park Road",0.1885,0.92592,0.135],
    ["Treharris Street","Treharris Street",0.75489,0.37165,-0.372],
    ["Melrose Avenue","Melrose Avenue",0.84719,0.04517,0.428],
    ["City Hall Road","City Hall Road",0.47974,0.6,-0.654],
    ["Ty-Draw Road","Ty-Draw Road",0.76149,0.04586,0.593],
    ["Richards Terrace","Richards Terrace",0.97402,0.40119,-0.93],
    ["Hamilton Street","Hamilton Street",0.21833,0.70873,-0.217],
    ["Bertram Street","Bertram Street",0.97685,0.50486,1.172],
    ["Albany Road","Albany Road",0.87984,0.27852,0.328],
    ["Merthyr Street","Merthyr Street",0.41667,0.26936,0.787],
    ["Mortimer Road","Mortimer Road",0.07298,0.47296,-0.283],
    ["Tudor Street","Tudor Street",0.38531,0.96774,0.204],
    ["Elm Street","Elm Street",0.79285,0.48128,0.268],
    ["Denton Road","Denton Road",0.05289,0.83584,-1.447],
    ["Wellington Street","Wellington Street",0.16245,0.82398,-0.376],
    ["Ordell Street","Ordell Street",0.94375,0.74542,0.455],
    ["Cowbridge Road East","Cowbridge Road East",0.02698,0.74091,0.097],
    ["Crwys Road","Crwys Road",0.60677,0.27137,0.606],
    ["Waterloo Gardens","Waterloo Gardens",0.9767,0.20342,-0.833],
    ["Plasturton Place","Plasturton Place",0.20344,0.61845,-0.834],
    ["Fitzalan Place","Fitzalan Place",0.70914,0.69424,1.144],
    ["Oakfield Street","Oakfield Street",0.88793,0.44169,0.53],
    ["North Road","North Road",0.2479,0.09586,1.258],
    ["Saint Mary Street","Saint Mary Street",0.53457,0.9341,1.079],
    ["Prince Leopold Street","Prince Leopold Street",0.84868,0.74535,0.892],
    ["Leckwith Avenue","Leckwith Avenue",0.05562,0.93764,0.453],
    ["Adam Street","Adam Street",0.71916,0.81608,-0.931],
    ["Ninian Road","Ninian Road",0.65173,0.02437,0.642],
    ["Southminster Road","Southminster Road",0.9644,0.30348,0.736],
    ["Severn Road","Severn Road",0.11179,0.65818,1.297],
    ["Central Link","Central Link",0.76506,0.94853,1.175],
    ["Cathedral Road","Cathedral Road",0.3076,0.74021,0.963],
    ["Sapphire Street","Sapphire Street",0.88609,0.54549,-0.497],
    ["St Andrew's Place","St Andrew's Place",0.56385,0.59736,-0.374],
    ["Senghennydd Road","Senghennydd Road",0.48103,0.40029,0.682],
    ["Bute Terrace","Bute Terrace",0.61863,0.91191,-0.638],
    ["Heol Wilf Wooller","Heol Wilf Wooller",0.05944,0.36471,0.53]
   ]},
  {"name":"sanjiang","lat":25.79665,"lon":114.7592,"poi":["Sanjiang Campus","三江校区"],"subtitle":["Jiangxi University of Science and Technology","江西理工大学"],"ratio":1.397459165154265,"km":5.417481777105167,
   "labels":[
    ["星光路","星光路",0.26445,0.87383,-0.001],
    ["康唐公路","康唐公路",0.074,0.68784,-1.084],
    ["唐龙大桥","唐龙大桥",0.62511,0.03115,1.197],
    ["Keji Ave","科技大道",0.37461,0.79179,-1.443],
    ["车都大道","车都大道",0.17444,0.79339,-1.454],
    ["临江大道","临江大道",0.47664,0.30548,-0.751],
    ["唐龙大道","唐龙大道",0.66808,0.66739,-1.323],
    ["伍岭路","伍岭路",0.73254,0.28779,-0.504],
    ["南山路","南山路",0.2453,0.6635,1.39],
    ["章田路","章田路",0.58144,0.44403,1.103],
    ["唐章路","唐章路",0.59146,0.27039,-0.747],
    ["海桐路","海桐路",0.71249,0.16887,1.285],
    ["遂川-龙布","遂川-龙布",0.23215,0.03177,0.105],
    ["唐凤大道","唐凤大道",0.56,0.59631,-0.506],
    ["谷山路","谷山路",0.78469,0.54603,-1.526],
    ["新街上街","新街上街",0.12184,0.23627,-1.394],
    ["511县道","511县道",0.89847,0.17663,-0.561],
    ["唐兴东大道","唐兴东大道",0.34861,0.05493,-0.42],
    ["白桦路","白桦路",0.76425,0.39972,-0.081],
    ["970乡道","970乡道",0.11067,0.52398,0.513],
    ["Nankang Airport Expressway","科技大道（在建）",0.38374,0.64922,-1.463]
   ]},
  {"name":"both","lat":25.82703,"lon":114.842055,"poi":["Jiangxi University of Science and Technology","江西理工大学"],"subtitle":["Hongqi & Sanjiang campuses","红旗校区与三江校区"],"ratio":0.7373124800510693,"km":56.36258959483696,
   "labels":[
    ["Mashuang","麻双乡",0.2352,0.2841],
    ["Longhua","龙华镇",0.2139,0.4979],
    ["Shibatang","十八塘乡",0.2479,0.3738],
    ["Nankang","南康区",0.3553,0.7375],
    ["Zhufang","朱坊镇",0.1922,0.6427],
    ["Hengzhai","横寨乡",0.2387,0.7524],
    ["Tangjiang","唐江镇",0.3127,0.5524],
    ["Taiwo","太窝镇",0.2926,0.5989],
    ["Jingba","镜坝镇",0.3198,0.6756],
    ["Shadi","沙地镇",0.4646,0.0936],
    ["Wuyun","五云镇",0.5894,0.2522],
    ["Chutan","储潭镇",0.7088,0.3265],
    ["Shuidong","水东镇",0.7113,0.4456],
    ["Shashi","沙石镇",0.6658,0.5604],
    ["Longbu","龙埠",0.6707,0.6121],
    ["Yangbu","阳埠乡",0.6398,0.8062],
    ["Fengshu","枫树村",0.6884,0.7736],
    ["Hefang","和坊村",0.6946,0.8011],
    ["Xuwu","许屋村",0.6845,0.8388],
    ["Ganxian","赣县区",0.8103,0.4567],
    ["Maodian","茅店镇",0.863,0.3852],
    ["Shahe","沙河镇",0.7245,0.4986],
    ["Wangmudu","王母渡镇",0.7657,0.8058],
    ["Taojiang","桃江",0.7474,0.7956],
    ["Lingxia","岭下",0.7355,0.8244],
    ["迎宾高架路","迎宾高架路",0.55536,0.46633,0.002],
    ["赣南高架路","赣南高架路",0.54468,0.5751,-0.691],
    ["飞翔高架路","飞翔高架路",0.45908,0.49792,0.429],
    ["迎宾大道","迎宾大道",0.54709,0.97522,-1.347]
   ]}
];
const stops=cities.map((c,i)=>({...plates[i],...c}));

// Request only the local map selected by the visitor. Keep navigation usable on an image error.
function streetImage(index) {
  const place = plates[index];
  if (!place.image || place.failed) {
    const img = new Image();
    img.alt = '';
    place.image = img;
    place.failed = false;
    img.onerror = () => {place.failed=true; missingMap()};
    img.onload = () => missingMap();
    img.src = assets + place.name + '.webp';
  }
  return place.image;
}
let globeFailed = false;
function missingMap(globeError = false) {
  if (globeError) globeFailed = true;
  const error = $('#map-error');
  error.hidden = !(plateID<0 ? globeFailed : plates[plateID].failed);
  error.textContent = error.hidden ? '' : lang('Map unavailable. Use the timeline to explore the notes.', '地图暂时无法加载，可通过时间线阅读手记。');
}

// Globe projection, labels and map drawing

const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const mix=(x,y,t)=>x+(y-x)*t;
const ease=t=>clamp(t)**2*(3-2*clamp(t));
const PI=Math.PI, RAD=PI/180, sin=Math.sin, cos=Math.cos;
const chart=$('.chart'), lens=$('#lens'), overlay=$('#traces'), ctx=overlay.getContext('2d'), surface=$('#surface');
const texture=new Image();
const blue='#1b5093', ink='#132e50';
let W=0,H=0,D=0,R=0,C=0,M=0,dp=1,renderPlanet,small=false,hot=-1;
let hit=[];
const origin={lon:59,lat:30,zoom:1};
let view={...origin};
const vertex='attribute vec2 pos;varying vec2 p;void main(){p=pos;gl_Position=vec4(pos,0.,1.);}';
const fragment='precision highp float;varying vec2 p;uniform sampler2D image;uniform vec4 a;'+
'void main(){vec2 q=p/a.w;float z=sqrt(max(0.,1.-dot(q,q)));'+
'float lon=atan(q.x,z*a.y-q.y*a.z)+a.x;float lat=asin(clamp(q.y*a.y+z*a.z,-1.,1.));'+
'vec2 uv=vec2(.5+lon/6.2831853,.5-lat/3.14159265);vec3 col=texture2D(image,uv).rgb;'+
'float shade=clamp(.99+.093*(-q.x+q.y)-.32*pow(1.-z,1.6),.51,1.045);'+
'col=mix(vec3(.11,.225,.35),col,shade);'+
'float light=pow(max(0.,dot(vec3(q,z),normalize(vec3(-.47,.65,.73)))),4.);'+
'col+=vec3(.025,.019,.012)*light;col=mix(col,vec3(.97,.98,.99),.17*pow(1.-z,7.));'+
'gl_FragColor=vec4(col,1.);}';
function makeRenderer(el){
  const gl=el.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});
  if(!gl)return software(el);
  const program=gl.createProgram();
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const s=gl.createShader(type);
    gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const pos=gl.getAttribLocation(program,'pos'),a=gl.getUniformLocation(program,'a');
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(pos);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texture);
  gl.generateMipmap(gl.TEXTURE_2D);
  return (lon,lat,scale)=>{
    const n=Math.round(D*dp);
    if(el.width!==n||el.height!==n){el.width=n;el.height=n;gl.viewport(0,0,n,n)}
    gl.uniform4f(a,lon*RAD,cos(lat*RAD),sin(lat*RAD),scale);gl.drawArrays(gl.TRIANGLES,0,3);
  };
}
// Same spherical projection when the device has no hardware acceleration.
// At fixed latitude the lookup only shifts in longitude during automatic rotation.
function software(el){
  const g=el.getContext('2d',{alpha:false}),plate=document.createElement('canvas');
  plate.width=2048;plate.height=1024;const p=plate.getContext('2d');
  p.drawImage(texture,0,0,2048,1024);
  const src=p.getImageData(0,0,2048,1024).data;
  let last='',out,lookup,tone;
  return (lon,lat,scale)=>{
    const n=Math.round(Math.min(700,D*dp)),id=n+':'+lat+':'+scale;
    if(last!==id){
      last=id;
      if(el.width!==n||!out){el.width=n;el.height=n;out=g.createImageData(n,n);lookup=new Int32Array(n*n);tone=new Float32Array(n*n)}
      const co=cos(lat*RAD),si=sin(lat*RAD);
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const i=y*n+x,u=((2*x+1)/n-1)/scale,v=(1-(2*y+1)/n)/scale,z=Math.sqrt(Math.max(0,1-u*u-v*v));
        const l=Math.atan2(u,z*co-v*si),b=Math.asin(clamp(v*co+z*si,-1,1));
        lookup[i]=(clamp(Math.floor((.5-b/PI)*1024),0,1023)<<11)+((1024+l*1024/PI)&2047);
        tone[i]=clamp(.99+.094*(v-u)-.32*(1-z)**1.6,.51,1.05);
      }
    }
    const shift=Math.round(lon/360*2048),pixels=out.data;
    for(let i=0,j=0;i<lookup.length;i++,j+=4){
      const a=lookup[i],k=((a&~2047)|((a+shift)&2047))*4,light=tone[i];
      pixels[j]=28+(src[k]-28)*light;pixels[j+1]=57+(src[k+1]-57)*light;
      pixels[j+2]=89+(src[k+2]-89)*light;pixels[j+3]=255;
    }
    g.putImageData(out,0,0);
  };
}
function fallback(){
  const flat=document.createElement('canvas');flat.id='surface';flat.setAttribute('aria-hidden','true');
  surface.replaceWith(flat);renderPlanet=software(flat);invalidate();
}
texture.onload=()=>{
  try{renderPlanet=makeRenderer(surface)}catch{fallback()}
  invalidate();
};
surface.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()},{once:true});
texture.onerror=()=>missingMap(true);
texture.src=assets+'sphere.webp';
const xyz=(lon,lat)=>[cos(lat*RAD)*sin(lon*RAD),sin(lat*RAD),cos(lat*RAD)*cos(lon*RAD)];
stops.forEach(p=>p.xyz=xyz(p.lon,p.lat));
const graticules=[];
for(let lat=-75;lat<=75;lat+=15)graticules.push(Array.from({length:181},(_,i)=>xyz(i*2-180,lat)));
for(let lon=0;lon<360;lon+=15)graticules.push(Array.from({length:91},(_,i)=>xyz(lon,i*2-90)));
// Offset the four narrative lines a little to keep the two returns across Eurasia distinct.
const paths=stops.slice(1).map((destination,i)=>{
  const a=stops[i].xyz,b=destination.xyz,arc=Math.acos(clamp(a.reduce((v,r,j)=>v+r*b[j],0),-1,1));
  return Array.from({length:97},(_,n)=>{
    const t=n/96,sa=sin((1-t)*arc)/sin(arc),sb=sin(t*arc)/sin(arc);
    const [x,y,z]=a.map((v,j)=>v*sa+b[j]*sb);
    return xyz(Math.atan2(x,z)/RAD,Math.asin(y)/RAD+sin(PI*t)*[.8,-8,-1,8][i]);
  });
});
function projector(){
  const lo=view.lon*RAD,la=view.lat*RAD,u=cos(lo),v=sin(lo),a=cos(la),b=sin(la),q=R*view.zoom;
  return ([x,y,z])=>{
    const t=z*u+x*v;
    return [C+q*(x*u-z*v),M+q*(t*b-y*a),t*a+y*b];
  };
}
function circle(x,y,r,color,line=0){
  ctx.beginPath();ctx.arc(x,y,r,0,2*PI);
  if(line){ctx.strokeStyle=color;ctx.lineWidth=line;ctx.stroke()}else{ctx.fillStyle=color;ctx.fill()}
}
function path(points,project){
  let start=true;
  for(const pt of points){
    const [x,y,z]=project(pt);
    if(z<.002){start=true;continue}
    if(start){ctx.moveTo(x,y);start=false}else ctx.lineTo(x,y);
  }
}
function rim(){
  const width=small?6:9,inner=R+width;
  circle(C,M,R-.25,'#24456c48',.8);
  circle(C,M,inner,'#4059734a',.65);
  ctx.beginPath();
  for(let j=1;j<180;j++){
    const a=j*2*RAD,dx=sin(a),dy=-cos(a),tick=j%15===0?7:j%5===0?4:2;
    ctx.moveTo(C+dx*inner,M+dy*inner);ctx.lineTo(C+dx*(inner+tick),M+dy*(inner+tick));
  }
  ctx.lineWidth=.72;ctx.strokeStyle='#2c435c6b';ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ink;
  ctx.font='600 '+(small?10:12)+'px JourneySpace, sans-serif';
  if(M-R>29)ctx.fillText('N',C,M-inner-15);
  ctx.beginPath();ctx.moveTo(C,M-inner-8);ctx.lineTo(C-3,M-inner+2);ctx.lineTo(C+3,M-inner+2);ctx.closePath();ctx.fill();
}
function drawLandmarks(project,alpha){
  const left=small?36:Math.max(64,W/2-R-52);
  const coords=stops.map(st=>project(st.xyz));
  const positions=[.02,.57,.45,-.50,.04];
  for(const i of [4,2,3,0,1]){
    const [x,y,z]=coords[i],b=pins[i];
    const visible=alpha>.01&&z>.003;
    b.hidden=!visible;
    if(!visible)continue;
    const side=(i===2||i===4)?-1:1;
    const e=clamp(z*10),strong=hot===i;
    const bx=side===1?W-left:left;
    const by=clamp(M+R*positions[i],24,H-24);
    b.style.transform='translate3d('+bx+'px,'+by+'px,0) translate(-50%,-50%)';
    b.style.opacity=String(alpha*e);
    b.classList.toggle('hot',strong);
    ctx.save();ctx.globalAlpha=alpha*e;
    const end=bx-side*(small?19:33);
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(end-side*(small?12:22),by);ctx.lineTo(end,by);
    ctx.lineWidth=strong?1.6:.85;ctx.strokeStyle=strong?blue:'#223e628f';ctx.stroke();
    ctx.restore();
    if(alpha>.75)hit.push([x,y,i]);
  }
  for(const [x,y,z] of coords){
    if(z<.003)continue;
    ctx.save();ctx.globalAlpha=alpha*clamp(z*10);
    const chosen=hot>=0&&Math.hypot(coords[hot][0]-x,coords[hot][1]-y)<1;
    if(chosen)circle(x,y,12,'#1a579638');
    circle(x,y,chosen?7:small?4:5.5,'#fcfcf8');circle(x,y,chosen?5.5:small?2.9:3.9,blue);ctx.restore();
  }
}
function drawGlobe(fade,labels){
  const project=projector();
  renderPlanet?.(view.lon,view.lat,view.zoom);
  ctx.save();ctx.beginPath();ctx.arc(C,M,R-.5,0,2*PI);ctx.clip();
  ctx.globalAlpha=fade;
  ctx.beginPath();for(const g of graticules)path(g,project);
  ctx.strokeStyle='rgba(25,58,89,.27)';ctx.lineWidth=small?.38:.54;ctx.stroke();
  ctx.globalAlpha=fade*.93;
  for(let i=0;i<paths.length;i++){
    const main=i===3||i===0;
    ctx.beginPath();path(paths[i],project);ctx.lineWidth=main?1.65:1.15;
    ctx.strokeStyle=main?'#154987':'#2b558e';ctx.setLineDash(main?[]:[3,4]);ctx.stroke();
  }
  ctx.restore();
  drawLandmarks(project,labels);
  if(labels<1&&nextPoint>=0){
    const [x,y,z]=project(stops[nextPoint].xyz);
    if(z>.01&&Math.hypot(x-C,y-M)<R-9){
      ctx.save();ctx.globalAlpha=(1-labels)*fade;
      circle(x,y,7,'white');circle(x,y,5,blue);ctx.restore();
    }
  }
}
function render(){
  if(D===0)return;
  ctx.setTransform(dp,0,0,dp,0,0);ctx.clearRect(0,0,W,H);
  hit=[];
  const alpha=blend,k=alpha>=1?cityScale:mix(.68,1,alpha);
  const labels=clamp((1.30-view.zoom)*3.3333);
  if(alpha<1)drawGlobe(1-alpha,labels);
  else for(const b of pins)b.hidden=true;
  local.style.opacity=String(alpha);
  if(alpha>0&&localIndex>=0)displayStreet(alpha);
  else spots.hidden=true;
  if(!alpha)rim();
}
function resize(){
  const rect=chart.getBoundingClientRect();
  W=Math.round(rect.width);H=Math.round(rect.height);
  if(!W||!H)return;
  small=W<610;
  dp=Math.min(devicePixelRatio||1,2);
  overlay.width=Math.round(W*dp);overlay.height=Math.round(H*dp);
  const old=D;
  D=Math.floor(Math.min(H-(small?25:28),W*(small?.94:.92)));
  R=D/2;C=W/2;M=H/2+5;
  chart.style.setProperty('--d',D+'px');
  if(old){offsetX*=D/old;offsetY*=D/old}
  invalidate();
}

// Place cards and in-memory photo previews
const spots=$('#spots'),campus=$('#campus'),dialog=$('#full'),files=$('#files'),album=$('#album');
let plateID=-1,cardVisible=true,uploadTarget=-1;
const picSets=plates.map(()=>({photos:[],n:0}));
const label=(p)=>p.poi[+zh];
const positions=(p,center)=>{
  const merc=lat=>Math.asinh(Math.tan(lat*RAD));
  const tiles=center.name==='both'?2048:16384;
  return [(p.lon-center.lon)/360*tiles/3.2,(merc(center.lat)-merc(p.lat))*tiles/(2*PI*4.34)];
};
function button(text,handle,cls,desc=text){
  const b=document.createElement('button');
  b.type='button';b.className=cls;b.textContent=text;b.setAttribute('aria-label',desc);
  b.addEventListener('click',handle);return b;
}
function toggleCard(show){
  cardVisible=show;
  $('#note').hidden=!show;
  for(const b of spots.children)describeSpot(b);
  invalidate();
}
function describeSpot(b){
  const id=Number(b.dataset.id);
  b.setAttribute('aria-expanded',String(cardVisible&&id===plateID));
  b.title=plateID===6?label(plates[id]):!cardVisible?lang('Show journal card','打开手记卡片'):picSets[id].photos.length?lang('View photographs','查看照片'):lang('Hide journal card','收起手记卡片');
  b.setAttribute('aria-label',plateID===6?b.title:label(plates[id])+' · '+b.title);
}
function navigate(id){
  if(flight||active!==1)return;
  plateID=localIndex=id;cityScale=1;offsetX=offsetY=0;$('#note').scrollTop=0;
  sheet.replaceChildren(streetImage(id));
  if(!reduced.matches)sheet.animate([{opacity:.56},{opacity:1}],{duration:310});
  cardVisible=true;updateStory();invalidate();
  title.focus({preventScroll:true});
}
function updatePlace(detail){
  spots.replaceChildren();campus.replaceChildren();
  $('#close-note').hidden=$('#memory').hidden=!detail;
  campus.hidden=active!==1;
  $('#resize-map').hidden=!detail||plateID===6;
  toggleCard(!detail||cardVisible);
  if(!detail)return;
  const map=plates[plateID];
  $('#place-name').textContent=label(map);
  $('#address').textContent=map.subtitle[+zh];
  $('#coordinates').textContent=plateID===6?'':map.lat.toFixed(4)+'° N, '+Math.abs(map.lon).toFixed(4)+'° '+(map.lon>0?'E':'W');
  setLabel($('#close-note'),lang('Hide journal card','收起手记卡片'));
  $('#upload-error').textContent='';
  if(active===1){
    for(const id of [6,1,5]){
      const b=button(id===6?lang('Both campuses','两校区'):label(plates[id]),()=>navigate(id),'chip');
      b.setAttribute('aria-pressed',String(id===plateID));
      campus.append(b);
    }
  }
  for(const id of plateID===6?[5,1]:[plateID]){
    const t=plates[id];
    const b=button('',()=>{
      if(plateID===6){navigate(id);return}
      if(!cardVisible){toggleCard(true);title.focus({preventScroll:true});return}
      if(picSets[id].photos.length)showPhoto();else toggleCard(false);
    },'spot',label(t));
    b.dataset.id=id;b.setAttribute('aria-controls','note');
    const name=document.createElement('span');name.textContent=label(t);
    const s=picSets[id];
    if(s.photos.length){
      const pic=new Image();pic.alt='';pic.src=s.photos[s.n];b.append(pic);
      name.textContent+=' · '+s.photos.length;
    }
    b.append(name);spots.append(b);
    describeSpot(b);
  }
  drawAlbum();
}
function drawAlbum(){
  album.replaceChildren();
  if(plateID<0)return;
  if(plateID===6){
    const explain=document.createElement('p');
    explain.textContent=lang('Select a campus to preview photos.','点选地图上的校区，在本机预览照片。');
    album.append(explain);return;
  }
  const set=picSets[plateID];
  const add=button('',()=>{uploadTarget=plateID;files.value='';files.click()},'add',lang('Preview local photos','试放本机照片'));
  add.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/></svg>';
  add.title=lang('Local preview only. Refreshing clears the pictures.','照片仅在本页预览，刷新后清空。');
  if(!set.photos.length){
    add.append(lang('Preview my photos','试放我的照片'));album.append(add);return;
  }
  const view=button('',showPhoto,'thumbnail',lang('Enlarge photograph','放大照片'));
  const pic=new Image();pic.src=set.photos[set.n];pic.alt=label(plates[plateID]);
  view.append(pic);album.append(view);
  const bar=document.createElement('div');bar.className='picbar';
  if(set.photos.length>1)albumButtons(bar,set);
  bar.append(add,button('×',()=>{
    const url=set.photos.splice(set.n,1)[0];URL.revokeObjectURL(url);
    set.n=Math.max(0,Math.min(set.n,set.photos.length-1));
    updatePlace(true);invalidate();$('.add').focus({preventScroll:true});
  },'remove',lang('Remove preview','移除预览')));
  album.append(bar);
}
function albumButtons(bar,set){
  const info=document.createElement('span');info.textContent=(set.n+1)+' / '+set.photos.length;
  for(const d of [-1,1]){
    if(d===1)bar.append(info);
    const cls=d<0?'older':'newer';
    bar.append(button(d<0?'←':'→',()=>{cycle(d);$('#'+bar.parentElement.id+' .'+cls)?.focus({preventScroll:true})},cls,d<0?lang('Previous photo','上一张照片'):lang('Next photo','下一张照片')));
  }
}
function cycle(d){
  const set=picSets[plateID];
  set.n=(set.n+d+set.photos.length)%set.photos.length;
  updatePlace(true);invalidate();
  if(dialog.open)showPhoto();
}
function showPhoto(){
  const set=picSets[plateID],pic=dialog.querySelector('img'),nav=$('#album-nav');
  pic.alt=label(plates[plateID]);pic.src=set.photos[set.n];
  nav.replaceChildren();if(set.photos.length>1)albumButtons(nav,set);
  setLabel($('#dismiss'),lang('Close photo','关闭照片'));
  if(!dialog.open)dialog.showModal();
}
dialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.stopPropagation();e.preventDefault();cycle(e.key==='ArrowRight'?1:-1)}
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
$('#dismiss').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{dialog.querySelector('img').removeAttribute('src');$('.thumbnail')?.focus({preventScroll:true})});
$('#close-note').onclick=()=>{toggleCard(false);spots.firstElementChild?.focus({preventScroll:true})};
files.onchange=async()=>{
  const id=uploadTarget,set=picSets[id],list=[...files.files];files.value='';
  let bad=false;
  for(const file of list){
    if(!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type)){bad=true;continue}
    const url=URL.createObjectURL(file),image=new Image();image.src=url;
    try{await image.decode();set.photos.push(url)}
    catch{bad=true;URL.revokeObjectURL(url)}
  }
  if(plateID===id||plateID===6){
    updatePlace(true);invalidate();
    if(bad)$('#upload-error').textContent=lang('An image could not be read. Try JPEG or PNG.','有图片无法读取，请尝试 JPEG 或 PNG。');
  }
};
function displayStreet(alpha){
  const p=plates[localIndex],both=localIndex===6,portrait=matchMedia('(max-width:760px),(max-aspect-ratio: 1/1)').matches;
  const centerX=W*(portrait?.50:both?.642:.61);
  const centerY=H*(portrait?(cardVisible?(active===1?.257:.302):.5):.497);
  const needWidth=2*Math.max(centerX,W-centerX);
  const needHeight=2*Math.max(centerY,H-centerY);
  const w=portrait&&both?Math.max(W*1.18,Math.min(W*2.16,H*p.ratio*1.78)):Math.max(needWidth,needHeight*p.ratio)*cityScale*(.975+.08*alpha);
  const h=w/p.ratio;
  const cx=centerX+offsetX,cy=centerY+offsetY;
  sheet.style.width=w+'px';sheet.style.height=h+'px';
  sheet.style.transform='translate3d('+(cx-w/2)+'px,'+(cy-h/2)+'px,0)';
  spots.hidden=!!flight||localIndex!==plateID;
  const avoid=[];
  if(!spots.hidden)for(const b of spots.children){
    const [u,v]=both?positions(plates[b.dataset.id],p):[0,0];
    const x=cx+w*u,y=cy+h*v;
    const limit=both?(zh?44:73):Math.min(W/2,105);
    const shift=clamp(x,limit,W-limit)-x;
    b.style.left=x+'px';b.style.top=y+'px';
    b.style.setProperty('--dx',shift+'px');
    avoid.push([x+shift,y-32,100,46]);
  }
  ctx.save();ctx.globalAlpha=alpha;ctx.textAlign='center';ctx.textBaseline='middle';
  for(const [en,native,u,v,a] of p.labels){
    const x=cx+w*(u-.5),y=cy+h*(v-.5),txt=zh?native:en;
    const road=a!==undefined;
    ctx.font=road?'500 12px JourneySpace, sans-serif':'600 15px JourneySpace, sans-serif';
    const half=ctx.measureText(txt).width/2;
    if(x<half+4||x>W-half-4||y<18||y>H-18||avoid.some(([xx,yy,ww,hh])=>Math.abs(x-xx)<ww+half+10&&Math.abs(y-yy)<hh+15))continue;
    avoid.push([x,y,half,road?Math.abs(sin(a))*half+7:13]);
    ctx.save();ctx.translate(x,y);ctx.rotate(road?a:0);
    ctx.strokeStyle='#fffdf5ee';ctx.lineWidth=3.5;ctx.strokeText(txt,0,0);
    ctx.fillStyle=road?'#656b71':'#394d63';ctx.fillText(txt,0,0);ctx.restore();
  }
  ctx.restore();
}

// Selection, motion, keyboard and touch
const input=$('#surface-input'),local=$('#local'),sheet=$('#sheet'),spin=$('#spin'),reset=$('#reset');
const back=$('#back'),begin=$('#begin'),prev=$('#prev'),next=$('#next'),minus=$('#minus'),plus=$('#plus');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const tabs=[...root.querySelectorAll('.stop')];
const title=$('#title'),intro=title.innerHTML;
const opening=[
  'I grew up between the mountains and the sea in Wenzhou. At Cardiff University, I now study how heat affects different neighbourhoods.',
  '我在温州的山海之间长大。如今，我在卡迪夫大学研究城市热浪，关注生活在不同街区的人们如何经历高温。'
];
let zh=window.PW_I18N?.lang==='zh',active=-1,nextPoint=-1,localIndex=-1,offsetX=0,offsetY=0,cityScale=1,blend=0,phase=0;
let flight=null,raf=0,onScreen=true,lastFrame=0,lastSpin=0,seconds=0;
let drag=null,userMoved=false,playing=!reduced.matches,hovered=false;
const lang=(en,cn)=>zh?cn:en, num=i=>String(i+1).padStart(2,'0');
const cityName=stop=>lang(stop.en,stop.zh);
const setLabel=(el,value)=>{el.setAttribute('aria-label',value);el.title=value};
const pins=stops.map((stop,i)=>{
  const b=document.createElement('button');
  b.type='button';b.hidden=true;b.className='place';
  $('#markers').append(b);
  b.addEventListener('click',()=>choose(i,true));
  tabs[i].addEventListener('click',()=>choose(i));
  for(const control of [b,tabs[i]]){
    for(const ev of ['pointerenter','focus'])control.addEventListener(ev,()=>{
      if(active<0&&!flight){hot=i;highlight()}
    });
    for(const ev of ['pointerleave','blur'])control.addEventListener(ev,()=>{if(hot===i){hot=-1;highlight()}});
  }

  return b;
});
function highlight(){
  tabs.forEach((el,i)=>el.classList.toggle('hot',i===hot));
  invalidate();
}
function words(){
  root.querySelectorAll('[data-en]').forEach(el=>el.textContent=zh?el.dataset.zh:el.dataset.en);
  $('#cities').setAttribute('aria-label',lang('Five cities in chronological order','按经历顺序选择城市'));
  $('.atlas').setAttribute('aria-label',lang('Journey map','旅程地图'));
  setLabel(reset,lang('Show all five cities','显示全部五个城市'));
  setLabel(plus,lang('Zoom in','放大地图'));setLabel(minus,lang('Zoom out','缩小地图'));
  stops.forEach((p,i)=>{
    const name=cityName(p);
    pins[i].innerHTML='<span><b>'+num(i)+'</b>'+name+'</span>';
    pins[i].setAttribute('aria-label',lang('Read about ','查看')+name+lang('','手记'));
    tabs[i].querySelector('.town').textContent=name;
    tabs[i].querySelector('.when').textContent=p.years[+zh];
    tabs[i].setAttribute('aria-label',num(i)+' '+name+', '+p.years[+zh]);
  });
  updateStory();invalidate();
}
function spinLabel(){
  spin.toggleAttribute('data-paused',!playing);
  setLabel(spin,playing?lang('Pause rotation','暂停旋转'):lang('Resume rotation','继续旋转'));
  reset.hidden=!userMoved;
}
function updateStory(){
  const detail=active>=0;
  panel.toggleAttribute('data-detail',detail);
  $('#pager').hidden=$('#period').hidden=$('#edition').hidden=$('#read-tools').hidden=!detail;
  begin.hidden=$('#explore').hidden=detail;
  $('#resize-map').hidden=!detail;
  input.setAttribute('aria-label',plateID===6?lang('Ganzhou map. Choose Hongqi or Sanjiang.','赣州地图，点选红旗或三江校区。'):detail?lang('City map. Zoom in to pan with the arrow keys.','城市地图，放大后可用方向键平移。'):lang('Globe. Drag or use the arrow keys to rotate.','地球，拖动或按方向键旋转。'));
  tabs.forEach((el,i)=>{if(active===i)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
  if(detail){
    const stop=stops[active],idx=+zh;
    title.textContent=cityName(stop);
    $('#edition').textContent=num(active)+' / 05';
    $('#period').textContent=stop.period[idx];
    $('#prose').textContent=stop.prose[idx];
    prev.hidden=active===0;next.hidden=active===stops.length-1;
    prev.lastElementChild.textContent=prev.hidden?'':cityName(stops[active-1]);
    next.firstElementChild.textContent=next.hidden?'':cityName(stops[active+1]);
    $('#coordinates').textContent=stop.lat.toFixed(2)+'° N, '+Math.abs(stop.lon).toFixed(2)+'° '+(stop.lon>0?'E':'W');
    $('#announce').textContent=num(active)+' / 05. '+cityName(stop)+'. '+stop.period[idx]+'. '+stop.prose[idx];
  }else{
    title.innerHTML=lang(intro,'从温州<br>到<em>卡迪夫</em>');
    $('#prose').textContent=opening[+zh];
    $('#announce').textContent=lang('All five cities on the globe','地球全览，五个城市');
  }
  updatePlace(detail);spinLabel();limits();missingMap();
}
function invalidate(){
  if(!raf&&onScreen&&!document.hidden)raf=requestAnimationFrame(frame);
}
function spinAllowed(){return active<0&&playing&&!hovered&&!drag&&hot<0&&!flight}
function frame(now){
  raf=0;
  if(!onScreen||document.hidden)return;
  if(flight)advance(now);
  else if(spinAllowed()){
    if(lastSpin&&now-lastSpin<32&&lastFrame===lastSpin){invalidate();return}
    seconds+=lastSpin?Math.min((now-lastSpin)/1000,.075):0;
    lastSpin=now;
    // Slow longitude sweep keeps the two groups of cities on the visible side.
    view.lon=origin.lon+20*sin(seconds/11);
  }else lastSpin=0;
  render();lastFrame=now;
  if(flight||spinAllowed())invalidate();
}
function pose(target,level){
  phase=clamp(level);view.zoom=2**(phase*3.35);blend=ease((phase-.52)/.43);
  if(target!==localIndex&&target>=0&&blend>0){
    localIndex=target;sheet.replaceChildren(streetImage(localIndex));
  }
}
function advance(now){
  const f=flight,t=reduced.matches?1:clamp((now-f.start)/f.duration);
  const out=f.split,arriving=f.target>=0;
  const flightStart=out*.70,rotation=arriving?ease((t-flightStart)/(.63*(1-out))):ease((t-.17)/.83);
  view.lon=mix(f.from.lon,f.to.lon,rotation);view.lat=mix(f.from.lat,f.to.lat,rotation);
  if(!arriving){pose(f.prev,f.initial*(1-ease(t/.8)))}
  else if(t<out){pose(f.prev,f.initial*(1-ease(t/out)))}
  else {pose(plateID,ease(((t-out)/(1-out)-.25)/.75))}
  if(t>=1){
    flight=null;nextPoint=-1;
    if(!arriving){view={...origin};seconds=0;lastSpin=0}
    input.classList.toggle('static',arriving&&cityScale===1);
    limits();
  }
}
function choose(i,moveFocus=false,instant=false){
  if(i< -1||i>=stops.length)i=-1;
  if(i>=0)streetImage(i===1?6:i);
  if(active===i&&i>=0){if(i===1&&plateID!==6){navigate(6);return}toggleCard(true);
    if(!flight){cityScale=1;offsetX=offsetY=0;limits();invalidate()}
    return;
  }
  if(drag){drag=null;input.classList.remove('grabbing')}
  const from={...view},target=i<0?origin:stops[i];
  const delta=((target.lon-from.lon)%360+540)%360-180;
  const split=i>=0&&phase>0?.33*phase:0;
  flight={target:i,prev:localIndex,initial:phase,from,to:{lon:from.lon+delta,lat:target.lat},
    start:performance.now(),duration:i<0?(phase===0?640:980):1200+split*1370,split};
  plateID=i===1?6:i;cardVisible=true;nextPoint=i<0?(localIndex>4?1:localIndex):i;active=i;hot=-1;
  $('#note').scrollTop=0;
  userMoved=false;cityScale=1;offsetX=offsetY=0;lastSpin=0;
  input.style.cursor='';
  updateStory();highlight();
  if(!reduced.matches&&!instant){
    $('#note').animate([{opacity:.25,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:240,easing:'ease-out'});
  }
  if(moveFocus||root.activeElement?.closest('[hidden]'))(i<0?begin:title).focus({preventScroll:true});
  if(reduced.matches||instant)advance(flight.start+flight.duration+1);
  invalidate();
}
function limits(){
  const edge=(cityScale-1)*R;
  const max=Math.min(edge,.26*R),len=Math.hypot(offsetX,offsetY);
  if(len>max){offsetX*=max/len;offsetY*=max/len}
  minus.disabled=!!flight||cityScale<=1;
  plus.disabled=!!flight||cityScale>=2.2;
  input.classList.toggle('static',active>=0&&cityScale<=1);
}
function zoom(k){
  if(flight||active<0||plateID===6)return;
  const before=cityScale;cityScale=clamp(+(cityScale+k).toFixed(2),1,2.2);
  offsetX*=cityScale/before;offsetY*=cityScale/before;limits();invalidate();
}
function pauseDrag(){
  playing=false;userMoved=true;spinLabel();lastSpin=0;
}
function pan(dx,dy){
  if(active>=0){
    offsetX+=dx;offsetY+=dy;limits();
  }else{
    pauseDrag();
    view.lon=(view.lon-dx*74/R+540)%360-180;
    view.lat=clamp(view.lat+dy*62/R,-83,83);
  }
  invalidate();
}
function nearest(e){
  const rect=chart.getBoundingClientRect();
  const x=e.clientX-rect.left,y=e.clientY-rect.top;
  let d=small?15:13,index=-1;
  for(const [cx,cy,i] of hit){
    const dist=Math.hypot(cx-x,cy-y);
    if(dist<d){d=dist;index=i}
  }
  return index;
}
input.addEventListener('pointerdown',e=>{
  if(drag||e.button!==0||!e.isPrimary||flight||active>=0&&cityScale===1)return;
  drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
  try{input.setPointerCapture(e.pointerId)}catch{ /* An interrupted pointer stream may already have ended. */ }
  input.classList.add('grabbing');
});
input.addEventListener('pointermove',e=>{
  if(!drag){
    if(active>=0||flight)return;
    const i=nearest(e);input.style.cursor=i<0?'':'pointer';
    if(hot!==i){hot=i;highlight()}
    return;
  }
  if(drag.pointer!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<4)return;
  drag.moved=true;drag.x=e.clientX;drag.y=e.clientY;
  if(hot>=0){hot=-1;highlight()}
  input.style.cursor='';pan(dx,dy);
});
function finishPointer(e){
  if(!drag||e.pointerId!==drag.pointer)return;
  const tap=!drag.moved&&e.type==='pointerup';
  drag=null;input.classList.remove('grabbing');
  if(input.hasPointerCapture(e.pointerId))input.releasePointerCapture(e.pointerId);
  if(tap&&active<0){const i=nearest(e);if(i>=0)choose(i,true)}
  invalidate();
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])input.addEventListener(type,finishPointer);
input.addEventListener('pointerleave',()=>{if(!drag){hot=-1;highlight()}});
input.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovered=true});
input.addEventListener('pointerleave',()=>{hovered=false;invalidate()});
spin.addEventListener('click',()=>{
  if(userMoved){playing=true;choose(-1);return}
  playing=!playing;spinLabel();invalidate();
});
reset.addEventListener('click',()=>{choose(-1);spin.focus({preventScroll:true})});
plus.addEventListener('click',()=>zoom(.4));minus.addEventListener('click',()=>zoom(-.4));
back.addEventListener('click',()=>choose(-1,true));
begin.addEventListener('click',()=>choose(0,true));
prev.addEventListener('click',()=>choose(active-1,active===1));
next.addEventListener('click',()=>choose(active+1,active===3));
root.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||dialog.open)return;
  const k=e.key;
  if(k==='Escape'){
    if(active===1&&plateID!==6){navigate(6);title.focus({preventScroll:true})}else if(active>=0||userMoved)choose(-1,true);
    return;
  }
  if(!onScreen)return;
  if(e.target===input){
    const v={ArrowLeft:[25,0],ArrowRight:[-25,0],ArrowUp:[0,25],ArrowDown:[0,-25]}[k];
    if(v&&!flight){e.preventDefault();pan(...v);return}
    if(k==='+'||k==='=')zoom(.4);if(k==='-')zoom(-.4);
    return;
  }
  if(k==='ArrowLeft'||k==='ArrowRight'){
    e.preventDefault();
    const i=tabs.indexOf(e.target),base=i>=0?i:active;
    const n=base===-1?(k==='ArrowRight'?0:4):(base+(k==='ArrowRight'?1:-1)+5)%5;
    choose(n);tabs[n].focus({preventScroll:true});
  }
});
new ResizeObserver(resize).observe(chart);
new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;lastSpin=0;invalidate()}).observe(chart);
document.addEventListener('visibilitychange',()=>{lastSpin=0;invalidate()});
reduced.addEventListener('change',e=>{if(e.matches){playing=false;spinLabel();invalidate()}});
document.fonts.ready.then(()=>invalidate());
window.PW_I18N?.onChange(language=>{zh=language==='zh';words()});
words();resize();
const id=stops.findIndex(stop=>location.hash==='#'+stop.name);
if(id>=0){choose(id,false,true);host.scrollIntoView({block:'start'})}

})();
