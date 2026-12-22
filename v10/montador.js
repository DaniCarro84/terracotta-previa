(() => {
  const root = document.querySelector('#huebowl');
  if (!root) return;
  const url = new URL('media/', document.currentScript.src);
  const buttons = [...root.querySelectorAll('[data-food]')];
  const plate = root.querySelector('.plate');
  const total = root.querySelector('#total');
  const combo = root.querySelector('#combo-desayuno');
  const ticket = document.querySelector('#ticket');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const euros = new Intl.NumberFormat('es-ES', {style:'currency',currency:'EUR'});
  const data = {
    "aguacate": [
      ["huebowl-aguacate-1.webp", 477, 242, 128, 155],
      ["huebowl-aguacate-2.webp", 558, 284, 159, 144],
      ["huebowl-aguacate-3.webp", 405, 315, 171, 175],
      ["huebowl-aguacate-4.webp", 465, 344, 147, 138],
      ["huebowl-aguacate-5.webp", 364, 435, 174, 158],
      ["huebowl-aguacate-6.webp", 469, 421, 146, 100],
      ["huebowl-aguacate-7.webp", 388, 539, 138, 141],
      ["huebowl-aguacate-8.webp", 459, 486, 106, 110],
      ["huebowl-aguacate-9.webp", 459, 569, 141, 140],
      ["huebowl-aguacate-10.webp", 511, 592, 116, 153]
    ],
    "salmon": [
      ["huebowl-salmon-limpio-1.webp", 661, 294, 135, 159],
      ["huebowl-salmon-limpio-2.webp", 679, 352, 173, 177],
      ["huebowl-salmon-limpio-3.webp", 621, 389, 202, 170],
      ["huebowl-salmon-limpio-4.webp", 701, 459, 166, 183]
    ],
    "coc-piloto": [
      ["huebowl-coc-piloto-1.webp", 522, 334, 99, 106],
      ["huebowl-coc-piloto-2.webp", 560, 481, 242, 188],
      ["huebowl-coc-piloto-3.webp", 562, 565, 116, 128],
      ["huebowl-coc-piloto-4.webp", 551, 405, 194, 146]
    ],
    "coc": [
      ["huebowl-coc-1.webp", 493, 332, 145, 118],
      ["huebowl-coc-2.webp", 584, 340, 94, 112],
      ["huebowl-coc-3.webp", 451, 397, 155, 119],
      ["huebowl-coc-4.webp", 414, 468, 110, 132],
      ["huebowl-coc-5.webp", 506, 471, 162, 145],
      ["huebowl-coc-6.webp", 560, 411, 153, 111],
      ["huebowl-coc-7.webp", 610, 443, 135, 112],
      ["huebowl-coc-8.webp", 477, 503, 127, 134],
      ["huebowl-coc-9.webp", 555, 511, 115, 116]
    ],
    "rev": [
      ["huebowl-rev-1.webp", 535, 400, 262, 220],
      ["huebowl-rev-2.webp", 452, 496, 208, 194],
      ["huebowl-rev-3.webp", 630, 509, 198, 178]
    ],
    "pavo": [
      ["huebowl-pavo-1.webp", 485, 423, 193, 147],
      ["huebowl-pavo-2.webp", 580, 476, 172, 156],
      ["huebowl-pavo-3.webp", 549, 408, 173, 177]
    ],
    "paleta": [
      ["huebowl-paleta-1.webp", 469, 426, 193, 130],
      ["huebowl-paleta-2.webp", 541, 419, 187, 169],
      ["huebowl-paleta-3.webp", 600, 479, 180, 115]
    ],
    "plancha": [
      ["huebowl-plancha-1.webp", 535, 438, 282, 240],
      ["huebowl-plancha-2.webp", 431, 511, 218, 168]
    ],
    "baja": [
      ["huebowl-baja-1.webp", 497, 418, 304, 222],
      ["huebowl-baja-2.webp", 625, 502, 238, 177]
    ],
    "mayo": [
      ["huebowl-mayo-1.webp", 917, 275, 133, 132]
    ],
    "tartara": [
      ["huebowl-tartara-1.webp", 936, 466, 135, 138]
    ],
    "tomate": [
      ["huebowl-tomate-1.webp", 910, 652, 135, 135]
    ],
    "pan": [
      ["huebowl-pan-1.webp", 145, 474, 263, 306]
    ],
    "desayuno": [
      ["huebowl-desayuno-1.webp", 433, 105, 104, 135],
      ["huebowl-desayuno-2.webp", 735, 158, 230, 283]
    ],
    "salmon-piloto": [
      ["huebowl-salmon-1.webp", 661, 294, 135, 159],
      ["huebowl-salmon-2.webp", 679, 352, 173, 177],
      ["huebowl-salmon-3.webp", 621, 389, 202, 170],
      ["huebowl-salmon-4.webp", 701, 459, 166, 183]
    ]
  };
  const contours = {
    "huebowl-aguacate-1.webp": [[0.452,-0.049],[0.429,0.206],[0.31,0.363],[0.119,0.461],[-0.119,0.461],[-0.357,0.382],[-0.429,0.324],[-0.476,0.265],[-0.476,0.245],[-0.476,0.029],[-0.381,-0.069],[-0.095,-0.343],[-0.048,-0.363],[0.119,-0.304]],
    "huebowl-aguacate-2.webp": [[0.462,-0.042],[0.443,0.292],[0.387,0.354],[0.33,0.396],[0.274,0.417],[-0.104,0.458],[-0.443,0.292],[-0.462,0.271],[-0.481,-0.125],[-0.406,-0.458],[-0.387,-0.479],[-0.311,-0.479],[0.255,-0.229]],
    "huebowl-aguacate-3.webp": [[0.465,-0.224],[0.43,0.086],[0.36,0.259],[0.325,0.31],[0.149,0.448],[-0.289,0.466],[-0.325,0.431],[-0.412,0.328],[-0.412,0.31],[-0.36,-0.052],[-0.342,-0.086],[0.149,-0.483],[0.237,-0.466],[0.272,-0.448],[0.289,-0.431]],
    "huebowl-aguacate-4.webp": [[0.459,-0.13],[0.459,0.109],[0.398,0.239],[0.296,0.348],[0.214,0.413],[-0.194,0.457],[-0.439,0.435],[-0.459,0.413],[-0.48,0.348],[-0.48,0.239],[-0.48,0.13],[-0.194,-0.457],[0.092,-0.478],[0.296,-0.478],[0.378,-0.391]],
    "huebowl-aguacate-5.webp": [[0.466,-0.058],[0.431,0.346],[0.397,0.385],[0.293,0.462],[0.103,0.462],[-0.103,0.423],[-0.207,0.288],[-0.345,-0.019],[-0.379,-0.288],[-0.345,-0.385],[-0.086,-0.462],[0.241,-0.442],[0.31,-0.423],[0.328,-0.404]],
    "huebowl-aguacate-6.webp": [[0.458,-0.318],[0.458,0.227],[0.375,0.348],[0.312,0.409],[-0.312,0.439],[-0.438,0.379],[-0.479,0.348],[-0.479,0.227],[-0.458,-0.47],[0.333,-0.409],[0.438,-0.348]],
    "huebowl-aguacate-7.webp": [[0.457,-0.245],[0.435,0.074],[0.37,0.245],[0.261,0.415],[0.196,0.436],[0.109,0.436],[0.022,0.394],[-0.065,0.33],[-0.37,-0.053],[-0.391,-0.096],[-0.435,-0.436],[-0.239,-0.479],[0.391,-0.415],[0.413,-0.394],[0.435,-0.33]],
    "huebowl-aguacate-8.webp": [[0.443,-0.139],[0.414,0.25],[0.186,0.444],[-0.1,0.444],[-0.214,0.417],[-0.3,0.389],[-0.414,0.278],[-0.471,0.194],[-0.471,-0.194],[-0.443,-0.306],[-0.386,-0.417],[-0.329,-0.444],[-0.186,-0.472],[0.129,-0.472],[0.3,-0.389],[0.329,-0.361]],
    "huebowl-aguacate-9.webp": [[0.457,-0.261],[0.415,0.304],[0.394,0.348],[0.33,0.435],[0.117,0.435],[-0.457,0.196],[-0.479,0.174],[-0.479,-0.13],[-0.457,-0.239],[-0.351,-0.478],[0.223,-0.457],[0.415,-0.391],[0.436,-0.37]],
    "huebowl-aguacate-10.webp": [[0.447,-0.402],[0.447,-0.049],[0.421,0.029],[0.237,0.343],[0.211,0.363],[-0.026,0.363],[-0.263,0.265],[-0.474,0.127],[-0.474,0.108],[-0.316,-0.48],[0.237,-0.48]],
    "huebowl-salmon-1.webp": [[0.433,0.142],[0.433,0.179],[0.322,0.349],[0.167,0.462],[-0.056,0.462],[-0.233,0.443],[-0.278,0.425],[-0.433,0.292],[-0.478,0.236],[-0.478,0.047],[-0.411,-0.198],[-0.389,-0.236],[-0.122,-0.349],[-0.033,-0.349],[0.322,-0.123],[0.344,-0.085]],
    "huebowl-salmon-2.webp": [[0.465,0.297],[0.465,0.314],[0.412,0.381],[0.342,0.449],[0.026,0.466],[-0.009,0.449],[-0.342,0.212],[-0.482,-0.127],[-0.482,-0.212],[-0.482,-0.297],[-0.465,-0.331],[-0.412,-0.398],[-0.36,-0.449],[-0.272,-0.483],[0.009,-0.483],[0.149,-0.415],[0.167,-0.398]],
    "huebowl-salmon-3.webp": [[0.47,0.161],[0.47,0.339],[0.381,0.464],[0.082,0.464],[-0.381,0.286],[-0.455,0.232],[-0.47,0.214],[-0.485,-0.036],[-0.41,-0.286],[-0.396,-0.304],[-0.157,-0.482],[0.082,-0.464],[0.112,-0.446],[0.381,-0.054]],
    "huebowl-salmon-4.webp": [[0.373,-0.27],[0.318,0.107],[0.227,0.32],[0.191,0.352],[-0.336,0.434],[-0.427,0.402],[-0.445,0.385],[-0.482,0.27],[-0.482,0.238],[-0.464,-0.107],[-0.445,-0.172],[-0.027,-0.418],[0.118,-0.484],[0.264,-0.484],[0.282,-0.467]],
    "huebowl-coc-1.webp": [[0.375,-0.167],[0.375,0.167],[0.292,0.397],[0.25,0.397],[0.062,0.372],[-0.146,0.218],[-0.292,0.013],[-0.354,-0.115],[-0.354,-0.218],[-0.354,-0.346],[-0.312,-0.372],[0.167,-0.321],[0.354,-0.244]],
    "huebowl-coc-2.webp": [[0.403,-0.365],[0.403,-0.23],[0.177,0.338],[0.113,0.392],[-0.048,0.392],[-0.306,0.284],[-0.339,0.257],[-0.371,0.203],[-0.403,0.095],[-0.403,0.041],[-0.21,-0.257],[-0.113,-0.338],[0.048,-0.419]],
    "huebowl-coc-3.webp": [[0.422,-0.013],[0.402,0.218],[0.382,0.244],[0.186,0.372],[-0.049,0.397],[-0.284,0.244],[-0.324,0.192],[-0.461,-0.115],[-0.461,-0.218],[-0.461,-0.295],[-0.441,-0.321],[-0.363,-0.372],[-0.147,-0.372],[0.245,-0.192],[0.382,-0.064]],
    "huebowl-coc-4.webp": [[0.361,-0.068],[0.361,0.0],[0.333,0.045],[0.111,0.25],[-0.194,0.386],[-0.222,0.386],[-0.333,0.295],[-0.361,0.023],[-0.333,-0.409],[-0.139,-0.432],[0.0,-0.432],[0.25,-0.318],[0.278,-0.273]],
    "huebowl-coc-5.webp": [[0.407,0.062],[0.407,0.125],[0.352,0.271],[0.333,0.292],[0.278,0.312],[0.185,0.312],[-0.259,0.083],[-0.352,-0.042],[-0.463,-0.25],[-0.444,-0.271],[-0.204,-0.354],[0.13,-0.312],[0.167,-0.292]],
    "huebowl-coc-6.webp": [[0.461,-0.284],[0.343,0.095],[0.167,0.311],[0.127,0.338],[-0.029,0.419],[-0.088,0.419],[-0.147,0.365],[-0.343,0.149],[-0.48,-0.311],[-0.461,-0.338],[-0.186,-0.446],[0.382,-0.473],[0.422,-0.419]],
    "huebowl-coc-7.webp": [[0.411,0.014],[0.278,0.203],[0.1,0.338],[-0.233,0.365],[-0.389,0.176],[-0.411,0.122],[-0.411,0.041],[-0.389,-0.176],[-0.344,-0.23],[-0.144,-0.365],[0.078,-0.338],[0.256,-0.23],[0.389,-0.041]],
    "huebowl-coc-8.webp": [[0.333,-0.023],[0.333,0.136],[0.119,0.318],[0.048,0.341],[-0.095,0.364],[-0.238,0.182],[-0.357,-0.068],[-0.357,-0.159],[-0.214,-0.432],[-0.167,-0.432],[0.31,-0.068]],
    "huebowl-coc-9.webp": [[0.395,-0.079],[0.395,-0.026],[0.316,0.211],[0.263,0.263],[0.105,0.368],[0.053,0.395],[0.026,0.395],[-0.211,0.368],[-0.395,0.184],[-0.421,0.105],[-0.421,-0.158],[-0.395,-0.211],[-0.342,-0.263],[-0.237,-0.368],[-0.158,-0.395],[-0.053,-0.421],[0.026,-0.421],[0.289,-0.289]],
    "huebowl-plancha-1.webp": [[0.491,-0.073],[0.333,0.237],[0.061,0.432],[-0.164,0.486],[-0.294,0.457],[-0.339,0.418],[-0.494,0.112],[-0.43,-0.116],[-0.352,-0.308],[-0.209,-0.415],[0.136,-0.493],[0.224,-0.464],[0.47,-0.158]],
    "huebowl-plancha-2.webp": [[0.488,0.018],[0.385,0.229],[0.27,0.414],[0.115,0.484],[-0.233,0.469],[-0.309,0.418],[-0.491,0.018],[-0.494,-0.088],[-0.288,-0.363],[0.006,-0.488],[0.252,-0.484],[0.361,-0.418],[0.403,-0.355]],
    "huebowl-baja-1.webp": [[0.488,0.085],[0.467,0.185],[0.424,0.276],[0.315,0.388],[0.121,0.479],[-0.042,0.471],[-0.227,0.392],[-0.4,0.23],[-0.433,0.176],[-0.482,0.01],[-0.491,-0.106],[-0.467,-0.189],[-0.415,-0.263],[-0.242,-0.409],[-0.085,-0.479],[0.082,-0.483],[0.239,-0.421],[0.33,-0.351],[0.388,-0.28],[0.476,-0.06]],
    "huebowl-baja-2.webp": [[0.488,0.141],[0.464,0.222],[0.424,0.28],[0.245,0.414],[0.058,0.48],[-0.109,0.467],[-0.291,0.369],[-0.397,0.251],[-0.479,0.027],[-0.488,-0.141],[-0.43,-0.296],[-0.388,-0.353],[-0.288,-0.427],[-0.1,-0.488],[0.067,-0.463],[0.258,-0.357],[0.427,-0.165],[0.482,0.039]],
    "huebowl-rev-1.webp": [[0.491,-0.052],[0.458,0.117],[0.388,0.316],[0.221,0.446],[-0.055,0.489],[-0.179,0.482],[-0.382,0.37],[-0.433,0.265],[-0.494,0.085],[-0.403,-0.204],[-0.267,-0.392],[-0.191,-0.446],[0.036,-0.493],[0.127,-0.489],[0.312,-0.366]],
    "huebowl-rev-2.webp": [[0.345,0.383],[0.282,0.425],[0.027,0.487],[-0.045,0.471],[-0.315,0.338],[-0.4,0.253],[-0.479,0.062],[-0.491,-0.039],[-0.442,-0.279],[-0.409,-0.36],[-0.379,-0.383],[-0.064,-0.49],[0.076,-0.484],[0.17,-0.458],[0.37,-0.334],[0.461,-0.149],[0.488,0.081]],
    "huebowl-rev-3.webp": [[0.485,0.172],[0.221,0.426],[0.079,0.48],[-0.018,0.49],[-0.255,0.446],[-0.394,0.304],[-0.491,0.101],[-0.458,-0.257],[-0.409,-0.321],[-0.236,-0.459],[-0.161,-0.49],[0.17,-0.47],[0.27,-0.426],[0.409,-0.27],[0.455,-0.179],[0.491,0.071]],
    "huebowl-pavo-1.webp": [[0.491,0.167],[0.33,0.341],[0.194,0.437],[-0.027,0.48],[-0.485,0.187],[-0.491,-0.044],[-0.461,-0.361],[-0.445,-0.381],[-0.273,-0.437],[0.206,-0.484],[0.37,-0.306],[0.412,-0.234],[0.476,-0.04]],
    "huebowl-pavo-2.webp": [[0.285,0.453],[0.242,0.487],[0.052,0.433],[-0.397,0.212],[-0.479,-0.012],[-0.491,-0.085],[-0.476,-0.276],[-0.412,-0.44],[-0.206,-0.487],[-0.039,-0.487],[0.176,-0.403],[0.485,0.065],[0.412,0.242]],
    "huebowl-pavo-3.webp": [[0.469,-0.367],[0.485,-0.121],[0.466,0.012],[0.382,0.197],[0.354,0.227],[-0.132,0.488],[-0.277,0.397],[-0.488,0.209],[-0.416,0.003],[-0.156,-0.424],[0.125,-0.491],[0.324,-0.452]],
    "huebowl-paleta-1.webp": [[0.479,0.226],[0.382,0.46],[0.342,0.487],[-0.164,0.37],[-0.367,0.204],[-0.436,0.114],[-0.494,-0.186],[-0.427,-0.357],[-0.345,-0.46],[-0.288,-0.487],[-0.027,-0.491],[0.442,-0.034],[0.488,0.061]],
    "huebowl-paleta-2.webp": [[0.476,0.326],[0.367,0.436],[0.261,0.487],[0.182,0.483],[-0.085,0.393],[-0.479,-0.142],[-0.494,-0.216],[-0.452,-0.333],[-0.303,-0.48],[-0.248,-0.49],[0.252,-0.222],[0.43,-0.018],[0.479,0.065],[0.488,0.152]],
    "huebowl-paleta-3.webp": [[0.482,-0.268],[0.491,-0.002],[0.467,0.055],[0.015,0.429],[-0.212,0.481],[-0.303,0.472],[-0.361,0.424],[-0.479,0.263],[-0.494,0.059],[-0.467,-0.111],[-0.424,-0.197],[-0.215,-0.438],[0.358,-0.486],[0.433,-0.419]],
    "huebowl-salmon-limpio-1.webp": [[0.189,0.469],[-0.226,0.456],[-0.374,0.362],[-0.47,0.248],[-0.47,0.091],[-0.389,-0.236],[-0.137,-0.343],[-0.026,-0.355],[0.322,-0.142],[0.456,0.16],[0.337,0.349]],
    "huebowl-salmon-limpio-2.webp": [[0.355,0.455],[0.02,0.472],[-0.228,0.319],[-0.332,0.223],[-0.419,0.054],[-0.477,-0.121],[-0.477,-0.246],[-0.436,-0.353],[-0.361,-0.449],[-0.28,-0.477],[0.02,-0.477],[0.176,-0.393],[0.408,0.11],[0.471,0.285],[0.471,0.319]],
    "huebowl-salmon-limpio-3.webp": [[0.475,0.353],[0.391,0.471],[0.084,0.471],[-0.381,0.294],[-0.46,0.235],[-0.48,0.147],[-0.48,-0.035],[-0.401,-0.282],[-0.158,-0.476],[-0.005,-0.476],[0.109,-0.453],[0.233,-0.294],[0.391,-0.047],[0.475,0.171]],
    "huebowl-salmon-limpio-4.webp": [[0.289,-0.478],[0.392,-0.249],[0.392,-0.199],[0.325,0.123],[0.229,0.336],[0.199,0.363],[-0.349,0.434],[-0.44,0.396],[-0.476,0.172],[-0.464,-0.074],[-0.44,-0.167],[-0.042,-0.407],[0.09,-0.467]]
  };
  const indoor = ['aguacate','salmon','pavo','paleta'];
  const outdoor = ['pan','mayo','tartara','tomate'];
  const spots = [[-115,-63],[122,-57],[-88,112],[93,101]];
  const options = new Set();
  const assets = new Map();
  const pieces = new Map();
  const contactShadows = new Map();
  const surface = 'huebowl-escena.webp';
  const finish = 'huebowl-interior.webp';
  let egg = 'rev', cost = 380, frame = 0, signature = '', ready = false;
  let blendStart = 0, blendFrom = 0, blendTo = 0;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d',{alpha:false});
  plate.replaceChildren(canvas);
  const backdrop = document.createElement('canvas');
  const backdropCtx = backdrop.getContext('2d',{alpha:false});
  const shadow = document.createElement('canvas');
  shadow.width = shadow.height = 96;
  const brush = shadow.getContext('2d');
  const gradient = brush.createRadialGradient(48,48,3,48,48,48);
  gradient.addColorStop(0,'rgba(24,18,14,.68)');
  gradient.addColorStop(1,'rgba(24,18,14,0)');
  brush.fillStyle = gradient;
  brush.fillRect(0,0,96,96);

  function contactShadow(image) {
    const silhouette = document.createElement('canvas');
    silhouette.width = silhouette.height = 96;
    const mask = silhouette.getContext('2d');
    mask.drawImage(image, 0, 0, 96, 96);
    mask.globalCompositeOperation = 'source-in';
    mask.fillStyle = 'rgba(24,18,14,.67)';
    mask.fillRect(0, 0, 96, 96);
    const soft = document.createElement('canvas');
    soft.width = soft.height = 112;
    const blur = soft.getContext('2d');
    blur.filter = 'blur(3px)';
    blur.drawImage(silhouette,8,8);
    return soft;
  }

  function blend(now) {
    if (reduced.matches) return blendTo;
    const t = Math.max(0,Math.min(1,(now-blendStart)/145));
    return blendFrom + (blendTo-blendFrom)*t;
  }

  function pose(piece, now) {
    const {to, from, remove, start, animate, group, index} = piece;
    if (!animate || reduced.matches) return {...to,z:0,a:remove?0:1,turn:0};
    const age = Math.max(0,now-start);
    if (remove) {
      const t = Math.min(1,age/220);
      return {...from,z:from.z+290*t*t,a:from.a*(1-t),turn:from.turn+.21*t};
    }
    if (from && from.a > 0) {
      const t = 1-Math.pow(1-Math.min(1,age/320),3);
      return {...to,x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t,
        w:from.w+(to.w-from.w)*t,h:from.h+(to.h-from.h)*t,z:from.z*(1-t),
        a:from.a+(1-from.a)*t,turn:from.turn*(1-t)};
    }
    const jar = outdoor.includes(group) && group !== 'pan';
    const duration = jar ? 285 : group === 'pan' ? 350 : 262+(index%3)*16;
    const t = Math.min(1,age/duration);
    const rebound = Math.max(0,Math.min(1,(age-duration)/160));
    const z = (jar?200:group==='pan'?245:330)*(1-t*t)+Math.sin(Math.PI*rebound)*(1-rebound)*(jar?5:group==='pan'?11:21);
    const drift = index%2 ? 1 : -1;
    return {...to,x:to.x+drift*(group==='pan'?0:28)*(1-t),z,a:Math.min(1,age/65),turn:drift*(jar?.09:group==='pan'?.06:.52)*(1-t)};
  }

  function draw(now) {
    frame = 0;
    ctx.setTransform(canvas.width/1080,0,0,canvas.height/900,0,0);
    ctx.drawImage(backdrop,0,0,1080,900);
    let more = !reduced.matches && now < blendStart+145;
    const layers = [[],[],[]];
    for (const [file,piece] of pieces) {
      const o = pose(piece,now);
      if (piece.remove && !o.a) { pieces.delete(file); continue; }
      if (!reduced.matches && piece.animate && now-piece.start<540) more = true;
      if (o.a) layers[o.layer].push([file,o,piece.group]);
    }
    function paint([file,o]) {
      const elevation = o.z/330;
      const sw=o.w*(.95+.5*elevation), sh=o.h*(.77+.5*elevation);
      const contact = o.layer===1 && !blendTo && o.z<30 && contactShadows.get(file);
      if (contact) {
        ctx.globalAlpha=o.a*(1-elevation);
        ctx.drawImage(contact,o.x-o.w*7/12+5,o.y-o.h*7/12+10,o.w*7/6,o.h*7/6);
      } else {
        ctx.globalAlpha=o.a*(.78-.44*elevation);
        ctx.drawImage(shadow,o.x-sw/2+5,o.y-sh/2+8,sw,sh);
      }
      ctx.globalAlpha=o.a;
      if (o.turn || o.z) {
        ctx.save();
        ctx.translate(o.x,o.y-o.z*(o.layer===0?.34:.69));
        ctx.rotate(o.turn);
        const zoom=1+(o.layer===2?.07:.2)*elevation;
        ctx.drawImage(assets.get(file),-o.w*zoom/2,-o.h*zoom/2,o.w*zoom,o.h*zoom);
        ctx.restore();
      } else {
        ctx.drawImage(assets.get(file),o.x-o.w/2,o.y-o.h/2,o.w,o.h);
      }
      ctx.globalAlpha=1;
    }
    if (layers[0].length) {
      layers[0].forEach(paint);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(535,438,272,271,0,0,Math.PI*2);
      ctx.clip();
      ctx.drawImage(backdrop,0,0,1080,900);
      ctx.restore();
    }
    const depth = group => group===egg ? 2 : group==='paleta' || group==='pavo' ? 1 : 0;
    if (blendTo===0) layers[1].sort((a,b) => depth(a[2])-depth(b[2]));
    const opacity=blend(now);
    if (opacity<1) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(535,438,257,256,0,0,Math.PI*2);
      ctx.clip();
      for (const entry of layers[1]) if (entry[1].z<1) paint(entry);
      ctx.restore();
      for (const entry of layers[1]) if (entry[1].z>=1) paint(entry);
    }
    if (opacity) {
      ctx.save();
      if (layers[0].length) {
        ctx.beginPath();
        ctx.ellipse(535,438,275,275,0,0,Math.PI*2);
        ctx.clip();
      }
      ctx.globalAlpha=opacity;
      ctx.drawImage(assets.get(finish),187,90,696,696);
      ctx.restore();
    }
    layers[2].forEach(paint);
    if (more) requestDraw();
  }

  function requestDraw() { if (!frame) frame=requestAnimationFrame(draw); }

  function fitToBowl(file,x,y,w,h) {
    for (let pass=0; pass<3; pass++) {
      let distance=242, vx=0, vy=0;
      for (const [px,py] of contours[file]) {
        const dx=x+px*w-535, dy=y+py*h-438;
        const radius=Math.hypot(dx,dy);
        if (radius>distance) { distance=radius; vx=dx; vy=dy; }
      }
      if (!vx && !vy) break;
      const shift=(distance-242)/distance;
      x-=vx*shift; y-=vy*shift;
    }
    return [x,y];
  }

  function arrange(animate=true) {
    if (!ready) return;
    const active=indoor.filter(k=>options.has(k));
    const groupKeys=[...(combo.checked?['desayuno']:[]),egg,...active,...outdoor.filter(k=>options.has(k))];
    const next=groupKeys.join(',');
    if (next===signature) return;
    signature=next;
    const now=performance.now();
    const pilot=egg==='coc' && active.join(',')==='aguacate,salmon';
    blendFrom=blend(now); blendTo=Number(pilot);
    blendStart=now+(pilot && animate && !reduced.matches?555:0);
    if (!animate) blendFrom=blendTo;
    const living=new Set();
    for (const group of groupKeys) {
      const layer=group==='desayuno'?0:outdoor.includes(group)?2:1;
      const rows=data[pilot && (group==='coc' || group==='salmon') ? group+'-piloto' : group];
      const gx=rows.reduce((n,r)=>n+r[1],0)/rows.length;
      const gy=rows.reduce((n,r)=>n+r[2],0)/rows.length;
      rows.forEach(([file,x,y,w,h],index)=>{
        if (layer===1 && !pilot) {
          const n=active.length;
          const isEgg=group===egg;
          const [sx,sy]=isEgg
            ? active.reduce(([dx,dy],key)=>{
                const [px,py]=spots[indoor.indexOf(key)];
                return [dx-px*.23,dy-py*.23];
              },[0,0])
            : spots[indoor.indexOf(group)];
          const eggScale = egg==='coc' ? 1.47-n*.128
            : egg==='baja' ? 1.15-n*.096
            : egg==='rev' ? 1.20-n*.106 : 1.22-n*.094;
          const size=isEgg ? eggScale : 1.13-n*.043;
          if (isEgg && n>=3 && (egg==='rev' || egg==='coc')) y-=14;
          const reach=isEgg ? 1 : .79;
          x=535+sx*reach+(x-gx)*size; y=438+sy*reach+(y-gy)*size;
          w*=size; h*=size;
          [x,y]=fitToBowl(file,x,y,w,h);
        }
        living.add(file);
        const old=pieces.get(file);
        if (old && !old.remove && old.to.x===x && old.to.y===y && old.to.w===w) return;
        pieces.set(file,{group,index,to:{x,y,w,h,layer},from:old?pose(old,now):null,
          start:now+(old?0:Math.min(index,9)*31),animate});
      });
    }
    for (const [file,piece] of pieces) {
      if (!living.has(file) && !piece.remove) {
        pieces.set(file,{...piece,from:pose(piece,now),start:now,remove:true,animate});
      }
    }
    plate.dataset.selection=next;
    requestDraw();
  }

  function update() {
    const available=typeof Terracotta==='undefined' || Terracotta.estado(new Date(),null).desayuno;
    combo.parentElement.hidden=!available;
    if (!available) combo.checked=false;
    const supplement=typeof Franjas==='undefined'?150:Franjas.suplementoDesayuno;
    cost=380+(combo.checked?supplement:0);
    for (const button of buttons) {
      const active=button.dataset.food===egg || options.has(button.dataset.food);
      button.setAttribute('aria-pressed',String(active));
      if (active) cost+=Number(button.dataset.cents);
    }
    total.textContent=euros.format(cost/100);
    arrange();
  }

  for (const button of buttons) button.onclick=()=>{
    const key=button.dataset.food;
    if (!Number(button.dataset.cents)) egg=key;
    else if (!options.delete(key)) options.add(key);
    update();
  };
  combo.onchange=update;
  root.querySelector('#mostrar').onclick=()=>{
    update();
    const names=[...options].map(k=>buttons.find(b=>b.dataset.food===k).dataset.label);
    const title='Huevos '+buttons.find(b=>b.dataset.food===egg).dataset.label;
    ticket.querySelector('#pedido').textContent=title+
      (names.length?' con '+new Intl.ListFormat('es').format(names):'')+
      (combo.checked?' · Con café y zumo pequeño o fruta':'');
    ticket.querySelector('#importe').textContent=euros.format(cost/100);
    ticket.showModal();
  };
  reduced.addEventListener('change',()=>{if(ready) requestDraw();});
  update();
  if (typeof Terracotta!=='undefined') setInterval(update,30000);

  function resize() {
    const w=Math.min(1080,Math.round(plate.clientWidth*Math.min(devicePixelRatio,plate.clientWidth<480?1.14:2)));
    if (!w || !ready || (backdrop.width===w && backdrop.height===Math.round(w*900/1080))) return;
    canvas.width=backdrop.width=w;
    canvas.height=backdrop.height=Math.round(w*900/1080);
    backdropCtx.drawImage(assets.get(surface),0,0,backdrop.width,backdrop.height);
    requestDraw();
  }
  new ResizeObserver(resize).observe(plate);
  const observer=new IntersectionObserver(async ([entry])=>{
    if(!entry.isIntersecting) return;
    observer.disconnect();
    try {
      const names=[surface,finish,...Object.values(data).flat().map(x=>x[0])];
      await Promise.all(names.map(async name=>{
        const image=new Image();
        image.src=new URL(name,url).href;
        await image.decode();
        assets.set(name,image);
        if (contours[name]) contactShadows.set(name,contactShadow(image));
      }));
      ready=true;
      resize();
      arrange(false);
      plate.dataset.ready='true';
    } catch (error) {
      plate.textContent='La imagen del Huebowl no se ha podido cargar.';
      console.error(error);
    }
  },{rootMargin:'220px'});
  observer.observe(plate);
})();
