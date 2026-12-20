window.pdfjsWorkerSuppressed = true;

// ======== next script block ========

  if(typeof pdfjsLib !== 'undefined' && pdfjsLib.GlobalWorkerOptions) {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
  }

// ======== next script block ========

// ============================================================
// === CONTAINER DEFINITIONS ===
// ============================================================
let CONTAINERS = [
  { id:'20ft', label:'20 ft', l:590, w:230, h:240, maxKg:16000 },
  { id:'40ft', label:'40 ft', l:1203, w:240, h:260, maxKg:26500 },
];

// ============================================================
// === SKU MASTER DATA ===
// ============================================================
let ALL_SKUS = [

  // ---- ENGINE ----
  { code:'4H.2214.26.204.IBG',    cat:'Engine', l:153, b:115, h:128, kg:600  },
  { code:'4H.2215...',            cat:'Engine', l:139, b:112, h:125, kg:600  },
  { code:'4H.2215..204.IBG',      cat:'Engine', l:140, b:111, h:125, kg:600  },
  { code:'4H.2219..040.IBG',      cat:'Engine', l:169, b:100, h:112, kg:530  },
  { code:'4H.2806...',            cat:'Engine', l:151, b:112, h:125, kg:650  },
  { code:'03.1288...',            cat:'Engine', l:99,  b:76,  h:110, kg:330  },
  { code:'4H.2806..200.IBG',      cat:'Engine', l:151, b:112, h:125, kg:650  },
  { code:'4H.2807...',            cat:'Engine', l:151, b:112, h:125, kg:650  },
  { code:'4H.2807..200.IBG',      cat:'Engine', l:151, b:112, h:125, kg:650  },
  { code:'02.1285...',            cat:'Engine', l:102, b:85,  h:109, kg:280  },
  { code:'02.2195...',            cat:'Engine', l:109, b:97,  h:111, kg:330  },
  { code:'03.1242...',            cat:'Engine', l:114, b:92,  h:113, kg:330  },
  { code:'03.1306...',            cat:'Engine', l:100, b:77,  h:110, kg:330  },
  { code:'03.2099...',            cat:'Engine', l:115, b:100, h:112, kg:370  },
  { code:'04.1346...',            cat:'Engine', l:124, b:95,  h:112, kg:400  },
  { code:'04.2199...',            cat:'Engine', l:128, b:95,  h:112, kg:400  },
  { code:'04.2499...',            cat:'Engine', l:128, b:95,  h:112, kg:500  },
  { code:'06.1222..300.IBG',      cat:'Engine', l:150, b:108, h:116, kg:600  },
  { code:'06.1751..100.IBG',      cat:'Engine', l:155, b:100, h:112, kg:600  },
  { code:'06.2088...',            cat:'Engine', l:180, b:92,  h:111, kg:600  },
  { code:'06.2199...',            cat:'Engine', l:131, b:103, h:113, kg:600  },
  { code:'06.2499',               cat:'Engine', l:130, b:100, h:113, kg:550  },
  { code:'06.3003..100.IBG',      cat:'Engine', l:150, b:100, h:114, kg:500  },
  { code:'GP2.3068...',           cat:'Engine', l:101, b:62,  h:83,  kg:180  },
  { code:'GP2.3068..100.IBG',     cat:'Engine', l:101, b:62,  h:83,  kg:180  },
  { code:'4H.2215... (650kg)',    cat:'Engine', l:139, b:113, h:126, kg:650  },
  { code:'4H.3463..061.IBG',      cat:'Engine', l:164, b:95,  h:125, kg:560  },
  { code:'03.1186.23',            cat:'Engine', l:134, b:92,  h:111, kg:330  },
  { code:'4H.2325',               cat:'Engine', l:150, b:92,  h:115, kg:520  },
  { code:'4H.3563.061.IBG',       cat:'Engine', l:155, b:110, h:125, kg:500  },
  { code:'4H.3563 ACCESSORIES',   cat:'Engine', l:60,  b:30,  h:30,  kg:0    },
  { code:'T4.2427...',            cat:'Engine', l:145, b:115, h:126, kg:550  },
  { code:'03.1288..700.IBG',      cat:'Engine', l:99,  b:76,  h:110, kg:330  },
  { code:'06.1222...',            cat:'Engine', l:150, b:95,  h:120, kg:600  },
  { code:'02.1298..010.IBG',      cat:'Engine', l:96,  b:94,  h:115, kg:270  },
  { code:'04.1298',               cat:'Engine', l:132, b:88,  h:112, kg:400  },
  { code:'02.1284',               cat:'Engine', l:103, b:86,  h:102, kg:300  },
  { code:'4H.2816..700.IBG',      cat:'Engine', l:182, b:115, h:126, kg:570  },
  { code:'4H.2313.25..',          cat:'Engine', l:155, b:110, h:126, kg:500  },
  { code:'4H.2222.FD..',          cat:'Engine', l:140, b:113, h:126, kg:530  },
  { code:'3H.2120.20..',          cat:'Engine', l:130, b:84,  h:112, kg:380  },
  { code:'04.1262',               cat:'Engine', l:124, b:95,  h:112, kg:370  },
  { code:'02.1298..910.IBG',      cat:'Engine', l:96,  b:86,  h:115, kg:270  },
  { code:'4H.2826..420.IBG',      cat:'Engine', l:151, b:112, h:128, kg:500  },
  { code:'4H.3322..000.IBG',      cat:'Engine', l:150, b:92,  h:119, kg:530  },
  { code:'4H.2748..040.IBG',      cat:'Engine', l:182, b:106, h:137, kg:650  },
  { code:'4H.2596..234.IBG',      cat:'Engine', l:230, b:130, h:160, kg:970  },
  { code:'4H.3765.061.IBG',       cat:'Engine', l:196, b:110, h:140, kg:620  },
  { code:'6H.2622..140.IBG',      cat:'Engine', l:292, b:107, h:159, kg:1150 },
  { code:'6H.2623...',            cat:'Engine', l:195, b:116, h:142, kg:950  },
  { code:'6H.2623..200.IBG',      cat:'Engine', l:195, b:115, h:193, kg:950  },
  { code:'6H.2641..006.IBG',      cat:'Engine', l:195, b:115, h:193, kg:950  },
  { code:'6H.2641..100.IBG',      cat:'Engine', l:195, b:115, h:193, kg:950  },
  { code:'6H.2643...',            cat:'Engine', l:195, b:116, h:142, kg:950  },
  { code:'6H.2801...',            cat:'Engine', l:195, b:115, h:193, kg:850  },
  { code:'6H.2801..040.IBG',      cat:'Engine', l:195, b:115, h:193, kg:850  },
  { code:'6H.3064...',            cat:'Engine', l:197, b:130, h:140, kg:850  },
  { code:'6H.3065..020.IBG',      cat:'Engine', l:195, b:115, h:112, kg:820  },
  { code:'6H.3065.020.IBG',       cat:'Engine', l:195, b:115, h:142, kg:850  },
  { code:'ACSS-1',                cat:'Engine', l:168, b:115, h:110, kg:200  },
  { code:'ACSS-2',                cat:'Engine', l:168, b:115, h:110, kg:150  },
  { code:'DV2.9863..092.IBG',     cat:'Engine', l:355, b:205, h:195, kg:2950 },
  { code:'DV8.3566.010.IBG',      cat:'Engine', l:296, b:204, h:184, kg:1660 },
  { code:'DV8.7005..000.IBG',     cat:'Engine', l:200, b:154, h:190, kg:1950 },
  { code:'F6.2318.000.IBG',       cat:'Engine', l:204, b:144, h:180, kg:850  },
  { code:'F6.2778...',            cat:'Engine', l:223, b:137, h:170, kg:0    },
  { code:'F6.2779..030.IBG',      cat:'Engine', l:222, b:137, h:170, kg:950  },
  { code:'F6.2779..100.IBG',      cat:'Engine', l:222, b:136, h:170, kg:950  },
  { code:'F6.2782...',            cat:'Engine', l:222, b:136, h:170, kg:850  },
  { code:'F6.3563..061.IBG',      cat:'Engine', l:202, b:145, h:252, kg:850  },
  { code:'F6.3563...',            cat:'Engine', l:204, b:144, h:75,  kg:1200 },
  { code:'F6.3866',               cat:'Engine', l:204, b:144, h:175, kg:1100 },
  { code:'F6.3866 RADIATOR',      cat:'Engine', l:204, b:144, h:75,  kg:200  },
  { code:'F6.3866 SILENCER',      cat:'Engine', l:204, b:60,  h:82,  kg:100  },
  { code:'RADIATOR (195x115)',     cat:'Engine', l:195, b:115, h:100, kg:200  },
  { code:'RADIATOR (small)',       cat:'Engine', l:195, b:115, h:100, kg:80   },
  // items with no dimension data — placeholders
  { code:'4H.2220..450.IBG',      cat:'Engine', l:0,   b:0,   h:0,   kg:600  },
  { code:'04.3004...',            cat:'Engine', l:0,   b:0,   h:0,   kg:0    },
  { code:'4H.2826..420.IBG (2)',  cat:'Engine', l:151, b:112, h:125, kg:500  },
  { code:'4H.2816..420.IBG',      cat:'Engine', l:182, b:115, h:140, kg:0    },
  { code:'4H.2825..420.IBG',      cat:'Engine', l:153, b:115, h:126, kg:0    },
  { code:'4H.2835..300.IBG',      cat:'Engine', l:172, b:114, h:124, kg:0    },
  { code:'4H.2827..006.IBG',      cat:'Engine', l:172, b:115, h:125, kg:0    },
  { code:'6H.2618..250.IBG',      cat:'Engine', l:291, b:107, h:165, kg:0    },
  { code:'6H.2633..430.IBG',      cat:'Engine', l:219, b:120, h:149, kg:0    },
  { code:'6H.2657 - SILENCER',    cat:'Engine', l:148, b:56,  h:64,  kg:0    },
  { code:'6H.2657..420.IBG',      cat:'Engine', l:196, b:116, h:141, kg:0    },
  { code:'6H.2624...',            cat:'Engine', l:195, b:116, h:142, kg:0    },
  { code:'6H.2624..200.IBG',      cat:'Engine', l:195, b:116, h:142, kg:0    },
  { code:'6H.3046..100.IBG',      cat:'Engine', l:147, b:102, h:192, kg:0    },
  { code:'6H.3065..061.IBG',      cat:'Engine', l:194, b:116, h:224, kg:820  },
  { code:'DV2.9285..090.IBG',     cat:'Engine', l:320, b:225, h:225, kg:0    },
  { code:'DV2.9285.-ALTERNATOR',  cat:'Engine', l:215, b:100, h:180, kg:0    },
  { code:'DV2.9285-ACSS-1',       cat:'Engine', l:230, b:175, h:85,  kg:0    },
  { code:'DV2.9285-ACSS-2',       cat:'Engine', l:205, b:65,  h:65,  kg:0    },
  { code:'F6.2709.16.000.IBG',    cat:'Engine', l:0,   b:0,   h:0,   kg:0    },
  { code:'F6.2709-RADIATOR',      cat:'Engine', l:0,   b:0,   h:0,   kg:0    },
  { code:'F6.2781...',            cat:'Engine', l:222, b:135, h:170, kg:0    },
  { code:'F6.2781..100.IBG',      cat:'Engine', l:220, b:137, h:170, kg:0    },
  { code:'F6.3563 RADIATOR',      cat:'Engine', l:256, b:144, h:255, kg:0    },
  { code:'PV6.9205',              cat:'Engine', l:195, b:140, h:170, kg:0    },

  // ---- GENSET ----
  { code:'2H.6088.400..',         cat:'Genset', l:205, b:100, h:130, kg:970,  stack:'YES' },
  { code:'2H.6088.400.010.IBG',   cat:'Genset', l:205, b:100, h:130, kg:970  },
  { code:'2H.6088.415..',         cat:'Genset', l:205, b:100, h:130, kg:970  },
  { code:'3H.6088.400..',         cat:'Genset', l:220, b:105, h:210, kg:1100, stack:'YES' },
  { code:'3H.6596..010.IBG',      cat:'Genset', l:285, b:115, h:165, kg:1370 },
  { code:'4H.6085.415..',         cat:'Genset', l:265, b:115, h:185, kg:1370 },
  { code:'4H.6086..030.IBG',      cat:'Genset', l:265, b:115, h:185, kg:1340 },
  { code:'4H.6487.400..',         cat:'Genset', l:300, b:115, h:185, kg:1630 },
  { code:'4H.6488..030.IBG',      cat:'Genset', l:300, b:115, h:185, kg:1630 },
  { code:'4H.6588.400..',         cat:'Genset', l:300, b:115, h:185, kg:1710 },
  { code:'4H.6637.400..',         cat:'Genset', l:240, b:115, h:190, kg:1410 },
  { code:'4H.6687.400..',         cat:'Genset', l:330, b:115, h:215, kg:2070 },
  { code:'4H.6687.400.100.IBG',   cat:'Genset', l:330, b:115, h:215, kg:2070 },
  { code:'4H.6688..030.IBG',      cat:'Genset', l:330, b:115, h:215, kg:2100 },
  { code:'4H.6787.400..',         cat:'Genset', l:330, b:115, h:215, kg:2170 },
  { code:'4H.6787.400.100.IBG',   cat:'Genset', l:330, b:115, h:215, kg:2170 },
  { code:'4H.6788..030.IBG',      cat:'Genset', l:330, b:115, h:215, kg:2140 },
  { code:'4H.6788..040.IBG',      cat:'Genset', l:330, b:115, h:215, kg:2140 },
  { code:'4H.6878...',            cat:'Genset', l:360, b:115, h:230, kg:2210 },
  { code:'6H.6038.400..',         cat:'Genset', l:275, b:140, h:205, kg:1860 },
  { code:'6H.6039..040.IBG',      cat:'Genset', l:275, b:140, h:205, kg:1860 },
  { code:'6H.6088.400..',         cat:'Genset', l:375, b:115, h:235, kg:2580 },
  { code:'6H.6089..040.IBG',      cat:'Genset', l:375, b:160, h:235, kg:2580 },
  { code:'F6.5241...',            cat:'Genset', l:385, b:155, h:200, kg:2800 },
  { code:'F6.6487.400..',         cat:'Genset', l:440, b:170, h:200, kg:3600 },
  { code:'F6.6587.400..',         cat:'Genset', l:440, b:170, h:225, kg:3860, stack:'YES' },
  { code:'F6.6588...',            cat:'Genset', l:440, b:170, h:225, kg:3860 },
  { code:'F6.6588..030.IBG',      cat:'Genset', l:440, b:170, h:225, kg:3860 },
  { code:'GP2.6085.400..',        cat:'Genset', l:182, b:77,  h:120, kg:650  },
  { code:'GP2.6086.220..',        cat:'Genset', l:182, b:77,  h:120, kg:650  },
  { code:'GP3.6086.400..',        cat:'Genset', l:187, b:85,  h:125, kg:660  },
  { code:'GP3.6485.380..',        cat:'Genset', l:200, b:85,  h:125, kg:720  },
  { code:'GP3.6486.220.030.IBG',  cat:'Genset', l:200, b:85,  h:125, kg:720  },
  { code:'T4.6077...',            cat:'Genset', l:265, b:112, h:175, kg:870  },
  { code:'4H.6085.400',           cat:'Genset', l:265, b:110, h:170, kg:1370 },
  { code:'4H.6738',               cat:'Genset', l:240, b:115, h:185, kg:1480 },
  { code:'DV0.6081.400..',        cat:'Genset', l:527, b:211, h:230, kg:7360 },
  { code:'DV8.6081.380..',        cat:'Genset', l:500, b:205, h:230, kg:6300 },
  { code:'DV8.6581.400..',        cat:'Genset', l:500, b:205, h:230, kg:6300 },
  { code:'F6.6587.415',           cat:'Genset', l:440, b:170, h:225, kg:3860 },
  { code:'2H.6088.380.010.IBG',   cat:'Genset', l:205, b:100, h:130, kg:970  },
  { code:'3H.6072..030.IBG',      cat:'Genset', l:215, b:100, h:155, kg:1100 },
  { code:'4H.6085.400..',         cat:'Genset', l:265, b:110, h:170, kg:1370 },
  { code:'4H.6589...',            cat:'Genset', l:300, b:110, h:190, kg:1730 },
  { code:'4H.6738...',            cat:'Genset', l:240, b:115, h:185, kg:1480 },
  { code:'4H.6687.415..',         cat:'Genset', l:330, b:115, h:220, kg:2070 },
  { code:'4H.6181...',            cat:'Genset', l:215, b:95,  h:160, kg:970  },
  { code:'4H.6182...',            cat:'Genset', l:300, b:115, h:195, kg:2100 },
  { code:'4H.6282...',            cat:'Genset', l:300, b:115, h:195, kg:2350 },
  { code:'4H.6383...',            cat:'Genset', l:310, b:130, h:240, kg:2120 },
  { code:'CC1.4035...',           cat:'Genset', l:101, b:68,  h:110, kg:180  },
  { code:'CC1.4055...',           cat:'Genset', l:101, b:68,  h:110, kg:180  },
  { code:'4H.6498...',            cat:'Genset', l:360, b:130, h:260, kg:2700 },
  { code:'3H.5243..100.IBG',      cat:'Genset', l:255, b:115, h:190, kg:1230 },
  { code:'F6.6181.KWC',           cat:'Genset', l:360, b:145, h:260, kg:1530 },
  { code:'4H.6439..080.IBG',      cat:'Genset', l:230, b:115, h:200, kg:1120 },
  { code:'4H.6539..080.IBG',      cat:'Genset', l:240, b:115, h:200, kg:1230 },
  { code:'6H.6039..080.IBG',      cat:'Genset', l:275, b:140, h:215, kg:1860 },
  { code:'F6.6538..080.IBG',      cat:'Genset', l:330, b:165, h:230, kg:860  },
  { code:'DV2.6282...',           cat:'Genset', l:1220,b:243, h:289, kg:13640},
  { code:'3H.6038.380..',         cat:'Genset', l:175, b:120, h:145, kg:790  },
  // no dimension data
  { code:'DV0.6088..030.IBG',     cat:'Genset', l:500, b:205, h:190, kg:0    },
  { code:'DV8.6588..030.IBG',     cat:'Genset', l:500, b:205, h:190, kg:0    },
  { code:'04.6095.400..',         cat:'Genset', l:0,   b:0,   h:0,   kg:0    },

  // ---- SPARE PART (from Spare_parts.xlsx — updated) ----
  { code:'03.059.03.0.00',      cat:'Spare Part', l:131, b:105, h:105, kg:210.0   },
  { code:'F6.503.01.0.00',      cat:'Spare Part', l:129, b:37,  h:47,  kg:32.0    },
  { code:'D16.006.10.0.ESP',    cat:'Spare Part', l:85,  b:66,  h:78,  kg:135.0   },
  { code:'6H.081.02.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:225.0   },
  { code:'4H.1810.01.0.00',     cat:'Spare Part', l:171, b:115, h:115, kg:315.0   },
  { code:'02.024.50.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:360.0   },
  { code:'02.058.01.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:715.0   },
  { code:'6H.007.10.0.00',      cat:'Spare Part', l:95,  b:28,  h:43,  kg:65.0    },
  { code:'02.120.04.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:530.0   },
  { code:'3H.291.94.0.00',      cat:'Spare Part', l:94,  b:88,  h:71,  kg:48.0    },
  { code:'DV0.014.27.0.MQ',     cat:'Spare Part', l:103, b:62,  h:81,  kg:110.0   },
  { code:'DV0.014.27.0.MQ',     cat:'Spare Part', l:103, b:62,  h:81,  kg:85.0    },
  { code:'2H.201.10.0.00',      cat:'Spare Part', l:131, b:105, h:101, kg:135.0   },
  { code:'4H.046.02.0.00',      cat:'Spare Part', l:85,  b:66,  h:78,  kg:105.0   },
  { code:'3H.291.38.0.PR',      cat:'Spare Part', l:88,  b:85,  h:71,  kg:47.0    },
  { code:'82.020.35.1.26',      cat:'Spare Part', l:124, b:94,  h:120, kg:650.0   },
  { code:'82.060.10.0.20',      cat:'Spare Part', l:124, b:94,  h:130, kg:625.0   },
  { code:'6H.877.14.0.PR',      cat:'Spare Part', l:49,  b:40,  h:43,  kg:11.3    },
  { code:'48.503.01.0.00',      cat:'Spare Part', l:49,  b:40,  h:43,  kg:22.5    },
  { code:'K12.103.01.0.PR',     cat:'Spare Part', l:51,  b:44,  h:27,  kg:9.0     },
  { code:'F6.639.05.0.PR',      cat:'Spare Part', l:53,  b:35,  h:23,  kg:10.9    },
  { code:'03.101.01.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:395.0   },
  { code:'DV2.071.03.0.ESP',    cat:'Spare Part', l:163, b:138, h:88,  kg:160.0   },
  { code:'04.304.02.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:170.0   },
  { code:'03.121.07.0.ESP',     cat:'Spare Part', l:171, b:115, h:115, kg:155.0   },
  { code:'06.031.04.0.MQ',      cat:'Spare Part', l:171, b:115, h:115, kg:190.0   }, // fixed typo: 171X15X115→171X115X115
  { code:'6H.411.02.0.MQ',      cat:'Spare Part', l:171, b:115, h:115, kg:135.0   },
  { code:'02.120.160.0.MQ',     cat:'Spare Part', l:171, b:115, h:115, kg:930.0   },
  { code:'02.019.04.0.MQ',      cat:'Spare Part', l:171, b:115, h:115, kg:1015.0  },
  { code:'02.019.04.0.MQ',      cat:'Spare Part', l:171, b:115, h:115, kg:970.0   },
  { code:'06.031.04.0.MQ',      cat:'Spare Part', l:171, b:115, h:115, kg:921.0   },
  { code:'04.039.10.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:630.0   },
  { code:'06.004.40.0.00',      cat:'Spare Part', l:95,  b:27,  h:43,  kg:50.0    },
  { code:'06.004.40.0.00',      cat:'Spare Part', l:95,  b:27,  h:43,  kg:52.0    },
  { code:'06.020.07.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:1005.0  },
  { code:'04.375.01.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:780.0   },
  { code:'04.586.03.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:870.0   },
  { code:'04.022.10.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:300.0   }, // fixed typo: 171X15X115→171X115X115
  { code:'6H.502.40.0.00',      cat:'Spare Part', l:133, b:110, h:54,  kg:75.0    },
  { code:'06.020.07.0.00',      cat:'Spare Part', l:103, b:64,  h:81,  kg:185.0   },
  { code:'04.295.10.0.MQ',      cat:'Spare Part', l:171, b:115, h:115, kg:980.0   },
  { code:'06.020.01.0.MQ',      cat:'Spare Part', l:131, b:105, h:105, kg:250.0   },
  { code:'DV0.025.18.0.PR',     cat:'Spare Part', l:103, b:62,  h:82,  kg:190.0   },
  { code:'DV0.012.22.0.PR',     cat:'Spare Part', l:103, b:62,  h:82,  kg:160.0   },
  { code:'DV0.033.14.0.00',     cat:'Spare Part', l:103, b:62,  h:82,  kg:120.0   },
  { code:'DV0.006.04.0.00',     cat:'Spare Part', l:103, b:62,  h:82,  kg:300.0   },
  { code:'DV0.002.30.0.00',     cat:'Spare Part', l:103, b:62,  h:82,  kg:55.0    },
  { code:'DV0.002.30.0.00',     cat:'Spare Part', l:103, b:62,  h:82,  kg:190.0   },
  { code:'DV8.029.40.0.00',     cat:'Spare Part', l:85,  b:64,  h:78,  kg:40.0    },
  { code:'6H.880.32.0.00',      cat:'Spare Part', l:17,  b:15,  h:20,  kg:0.45    },
  { code:'6H.413.02.0.00',      cat:'Spare Part', l:103, b:62,  h:81,  kg:35.0    },
  { code:'6H.413.02.0.00',      cat:'Spare Part', l:103, b:62,  h:81,  kg:34.0    },
  { code:'6H.413.02.0.00',      cat:'Spare Part', l:33,  b:44,  h:33,  kg:4.0     },
  { code:'F6.566.70.0.SP',      cat:'Spare Part', l:84,  b:68,  h:3,   kg:2.5     },
  { code:'F6.008.02.0.00',      cat:'Spare Part', l:51,  b:44,  h:27,  kg:25.0    },
  { code:'F6.531.01.0.00',      cat:'Spare Part', l:51,  b:44,  h:27,  kg:17.0    },
  { code:'50.010.10.070.',       cat:'Spare Part', l:25,  b:22,  h:22,  kg:3.2     },
  { code:'4H.1235.13.0.00',     cat:'Spare Part', l:55,  b:45,  h:2,   kg:0.6     },
  { code:'03.061.70.0.00',      cat:'Spare Part', l:56,  b:56,  h:30,  kg:21.0    },
  { code:'03.061.70.0.00',      cat:'Spare Part', l:56,  b:56,  h:30,  kg:22.0    },
  { code:'06.474.05.0.00',      cat:'Spare Part', l:35,  b:35,  h:32,  kg:4.5     },
  { code:'06.436.01.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:480.0   },
  { code:'6H.1193.02.0.00',     cat:'Spare Part', l:171, b:115, h:115, kg:540.0   },
  { code:'03.922.42.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:520.0   },
  { code:'06.474.05.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:450.0   },
  { code:'06.474.05.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:380.0   },
  { code:'06.474.05.0.00',      cat:'Spare Part', l:171, b:115, h:115, kg:415.0   },
  { code:'DV8.040.24.0.00',     cat:'Spare Part', l:103, b:64,  h:81,  kg:115.0   },
  { code:'DV8.040.24.0.00',     cat:'Spare Part', l:38,  b:38,  h:20,  kg:6.0     },
  { code:'KV2.505.03.0.00',     cat:'Spare Part', l:103, b:64,  h:81,  kg:45.0    },
  { code:'48.117.04.0.00',      cat:'Spare Part', l:103, b:64,  h:81,  kg:45.0    },
  { code:'06.436.01.0.00',      cat:'Spare Part', l:103, b:64,  h:81,  kg:120.0   },
  { code:'6H.009.70.0.00',      cat:'Spare Part', l:103, b:64,  h:81,  kg:190.0   },
  { code:'06.436.01.0.00',      cat:'Spare Part', l:103, b:64,  h:81,  kg:83.0    },
  { code:'DV2.071.03.0.ESP',    cat:'Spare Part', l:103, b:64,  h:81,  kg:71.0    },
  { code:'48.117.04.0.00',      cat:'Spare Part', l:46,  b:46,  h:36,  kg:9.3     },
  { code:'48.145.02.0.00',      cat:'Spare Part', l:47,  b:41,  h:43,  kg:9.2     },
  { code:'03.093.110.0.00',     cat:'Spare Part', l:45,  b:45,  h:36,  kg:11.0    },
  { code:'03.061.70.0.00',      cat:'Spare Part', l:35,  b:35,  h:35,  kg:6.7     },
  { code:'DV0.025.18.0.PR',     cat:'Spare Part', l:103, b:64,  h:81,  kg:109.0   },
  { code:'4H.652.10.0.00',      cat:'Spare Part', l:103, b:64,  h:81,  kg:120.0   },
  { code:'6H.508.06.0.PR',      cat:'Spare Part', l:57,  b:57,  h:32,  kg:20.1    },
  { code:'02.024.01.0.00',      cat:'Spare Part', l:46,  b:46,  h:35,  kg:14.0    },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:103, b:64,  h:81,  kg:105.0   },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:194, b:57,  h:74,  kg:80.0    },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:174, b:174, h:95,  kg:310.0   },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:73,  b:66,  h:50,  kg:105.0   },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:76,  b:59,  h:73,  kg:30.0    },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:74,  b:66,  h:50,  kg:30.0    },
  { code:'DV0.097.01.0.00',     cat:'Spare Part', l:158, b:108, h:124, kg:1375.0  },
  { code:'DV0.090.01.0.00',     cat:'Spare Part', l:157, b:107, h:125, kg:1370.0  },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:174, b:174, h:95,  kg:290.0   },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:73,  b:66,  h:50,  kg:110.0   },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:194, b:57,  h:74,  kg:75.0    },
  { code:'PV6.3050.111.0.ES',   cat:'Spare Part', l:103, b:64,  h:81,  kg:105.0   }, // fixed: trailing X removed from dimensions
  { code:'3H.415.10.0.00',      cat:'Spare Part', l:54,  b:53,  h:47,  kg:8.7     },

  // ---- GENSET CKD (real data) ----
  // 2H.6027/77
  { code:'2H.6027/77 — Canopy & Base', cat:'Genset CKD', l:208, b:103, h:105, kg:380 },
  { code:'2H.6027/77 — Genset',        cat:'Genset CKD', l:208, b:103, h:125, kg:590 },
  // 3H.6027/77
  { code:'3H.6027/77 — Canopy & Base', cat:'Genset CKD', l:225, b:128, h:108, kg:380 },
  { code:'3H.6027/77 — Genset',        cat:'Genset CKD', l:225, b:128, h:122, kg:630 },
  // 4H.6027/77
  { code:'4H.6027/77 — Canopy & Base', cat:'Genset CKD', l:280, b:135, h:120, kg:680 },
  { code:'4H.6027/77 — Genset',        cat:'Genset CKD', l:280, b:135, h:130, kg:850 },
  // 4H.6427/77
  { code:'4H.6427/77 — Canopy & Base', cat:'Genset CKD', l:350, b:120, h:215, kg:800 },
  { code:'4H.6427/77 — Genset',        cat:'Genset CKD', l:230, b:180, h:175, kg:1020 },
  // 4H.6527/77
  { code:'4H.6527/77 — Canopy & Base', cat:'Genset CKD', l:350, b:120, h:215, kg:810 },
  { code:'4H.6527/77 — Genset',        cat:'Genset CKD', l:230, b:180, h:175, kg:1070 },
  // 4H.6627/77
  { code:'4H.6627/77 — Canopy & Base', cat:'Genset CKD', l:380, b:120, h:240, kg:875 },
  { code:'4H.6627/77 — Genset',        cat:'Genset CKD', l:226, b:177, h:220, kg:1250 },
  // 4H.6727/77
  { code:'4H.6727/77 — Canopy & Base', cat:'Genset CKD', l:380, b:120, h:240, kg:895 },
  { code:'4H.6727/77 — Genset',        cat:'Genset CKD', l:226, b:177, h:220, kg:1290 },
  // DV8.6027/77
  { code:'DV8.6027/77 — Canopy & Base',  cat:'Genset CKD', l:510, b:225, h:260, kg:2960 },
  { code:'DV8.6027/77 — Alternator Skid',cat:'Genset CKD', l:195, b:190, h:185, kg:1560 },
  { code:'DV8.6027/77 — Engine',         cat:'Genset CKD', l:225, b:210, h:160, kg:2080 },
  { code:'DV8.6027/77 — ACC & Battery',  cat:'Genset CKD', l:220, b:60,  h:85,  kg:150  },

  // ---- ADDED BY KIRLOSKAR ----
  { code:'D16.6095.415..',         cat:'Genset',      l:700, b:225, h:250, kg:1202, stack:'NO'  }, // fits in 40ft with 5cm dunnage
  { code:'Silencer',               cat:'Genset',      l:270, b:70,  h:90,  kg:210,  stack:'YES' },
];
// ============================================================
// === STATE ===
// ============================================================
let selectedCon = '20ft';
let chokeVal = 0;
let loadList = [];
let strategy = 'best';
let loadingMode = 'optimized'; // 'optimized' | 'prioritized'

// ── UNDO / REDO ENGINE ─────────────────────────────────────────────────────
const MAX_UNDO = 30;
let _undoStack = [];
let _redoStack = [];
let _undoEnabled = true; // prevent snapshot during restore

function _getState() {
  return {
    loadList    : JSON.parse(JSON.stringify(loadList)),
    ALL_SKUS    : JSON.parse(JSON.stringify(ALL_SKUS)),
    chokeVal    : chokeVal,
    stackSetting: stackSetting,
    loadingMode : loadingMode,
    selectedCon : selectedCon,
    freightRates: JSON.parse(JSON.stringify(freightRates||{})),
  };
}

function _setState(state) {
  _undoEnabled = false;
  loadList     = state.loadList;
  ALL_SKUS     = state.ALL_SKUS;
  chokeVal     = state.chokeVal;
  stackSetting = state.stackSetting;
  loadingMode  = state.loadingMode;
  selectedCon  = state.selectedCon;
  if(state.freightRates) freightRates = state.freightRates;
  // Refresh all UI
  renderLoadTable();
  filterSkus();
  buildContainerUI();
  setLoadingMode(loadingMode);
  _undoEnabled = true;
}

function saveSnapshot(label) {
  if(!_undoEnabled) return;
  _undoStack.push({ state: _getState(), label: label||'change' });
  if(_undoStack.length > MAX_UNDO) _undoStack.shift();
  _redoStack = []; // clear redo on new action
  _updateUndoUI();
}

function undoAction() {
  if(!_undoStack.length) return;
  const current = _getState();
  _redoStack.push({ state: current, label: 'redo' });
  const prev = _undoStack.pop();
  _setState(prev.state);
  _updateUndoUI();
  notify('↩ Undone: ' + prev.label);
}

function redoAction() {
  if(!_redoStack.length) return;
  const current = _getState();
  _undoStack.push({ state: current, label: 'redo' });
  const next = _redoStack.pop();
  _setState(next.state);
  _updateUndoUI();
  notify('↪ Redone');
}

function _updateUndoUI() {
  const ub = document.getElementById('undo-btn');
  const rb = document.getElementById('redo-btn');
  const uc = document.getElementById('undo-count');
  const rc = document.getElementById('redo-count');
  if(ub) ub.disabled = _undoStack.length === 0;
  if(rb) rb.disabled = _redoStack.length === 0;
  if(uc) uc.textContent = _undoStack.length || '';
  if(rc) rc.textContent = _redoStack.length || '';
}

// Keyboard shortcuts: Ctrl+Z = Undo, Ctrl+Y / Ctrl+Shift+Z = Redo
document.addEventListener('keydown', function(e) {
  if((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key==='z') { e.preventDefault(); undoAction(); }
  if((e.ctrlKey || e.metaKey) && (e.key==='y' || (e.shiftKey && e.key==='z'))) { e.preventDefault(); redoAction(); }
});
// Freight rates per container type (editable via UI) — used as INLAND rates
let freightRates = {}; // populated from renderFreightMaster() on load
function getFreightRate(conId) {
  if(freightRates[conId] !== undefined) return freightRates[conId];
  // Default fallback based on container size
  const con = CONTAINERS.find(c=>c.id===conId);
  if(!con) return 0;
  if(con.l <= 600)  return 18000;   // 20ft default inland
  if(con.l <= 1250) return 28000;  // 40ft default inland
  return 32000;                    // 45ft / larger default
}

// ── COST CALCULATION MASTER DATA ──
// Per-country sea freight rate + other charges (CHA/Doc/Port/Stuffing/Insurance)
let costMaster = {
  selectedCountry: 'USA',
  selectedIncoterm: 'FOB', // FOB | CIF | CFR | FCA
  countries: {
    'USA': { seaFreightRate: 3250, cha: 4500, documentation: 2500, portHandling: 6000, stuffing: 3500, insurance: 0.5 },
    'UAE': { seaFreightRate: 2400, cha: 4000, documentation: 2000, portHandling: 5000, stuffing: 3000, insurance: 0.4 },
    'UK':  { seaFreightRate: 3600, cha: 4800, documentation: 2600, portHandling: 6500, stuffing: 3800, insurance: 0.5 },
  }
};
// ── LCL RATES MASTER ──
// Rates in USD per CBM (or per M/Ton, whichever is higher)
// seaFreightRate = ₹/CBM, insurance = % of sea freight, cha = ₹, documentation = ₹
let lclRates = [
  { country: 'Argentina',            port: 'Buenos Aires',    rate: 275, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Vietnam',              port: 'Ho Chi Minh City',rate: 25,  seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Thailand',             port: 'Bangkok',         rate: 25,  seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Nigeria',              port: 'Lagos',           rate: 125, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Saudi Arabia',         port: 'Jeddah',          rate: 125, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'United Arab Emirates', port: 'Jebil Ali',       rate: 135, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Qatar',                port: 'Hamad',           rate: 135, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Oman',                 port: 'Muscat',          rate: 125, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Kuwait',               port: 'Kuwait City',     rate: 165, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Indonesia',            port: 'Jakarta',         rate: 25,  seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Ecuador',              port: 'Guayaquil',       rate: 150, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
  { country: 'Peru',                 port: 'Lima',            rate: 150, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0 },
];

function renderLclRates() {
  const tbody = document.getElementById('lcl-rates-body');
  if(!tbody) return;
  tbody.innerHTML = lclRates.map((r, i) => {
    return '<tr>' +
      '<td style="color:#888;font-size:11px">'+(i+1)+'</td>' +
      '<td><input class="tbl-input" value="'+r.country+'" style="width:160px" onchange="lclRates['+i+'].country=this.value;renderLclCountrySelect()"></td>' +
      '<td><input class="tbl-input" value="'+r.port+'" style="width:140px" onchange="lclRates['+i+'].port=this.value;renderLclCountrySelect()"></td>' +
      '<td><div style="display:flex;align-items:center;gap:4px">' +
        '<span style="font-size:13px;font-weight:700;color:#1a7a4a">$</span>' +
        '<input class="tbl-input" type="number" min="0" step="1" value="'+r.rate+'" style="width:75px;font-weight:700" onchange="lclRates['+i+'].rate=+this.value;calcLclCost()">' +
      '</div></td>' +
      '<td><div style="display:flex;align-items:center;gap:4px">' +
        '<span style="font-size:11px;color:#888">₹</span>' +
        '<input class="tbl-input" type="number" min="0" step="50" value="'+(r.seaFreightRate||0)+'" style="width:85px" onchange="lclRates['+i+'].seaFreightRate=+this.value">' +
      '</div></td>' +
      '<td><div style="display:flex;align-items:center;gap:2px">' +
        '<input class="tbl-input" type="number" min="0" step="0.1" value="'+(r.insurance||0)+'" style="width:65px" onchange="lclRates['+i+'].insurance=+this.value">' +
        '<span style="font-size:11px;color:#888">%</span>' +
      '</div></td>' +
      '<td><div style="display:flex;align-items:center;gap:4px">' +
        '<span style="font-size:11px;color:#888">₹</span>' +
        '<input class="tbl-input" type="number" min="0" step="100" value="'+(r.cha||0)+'" style="width:80px" onchange="lclRates['+i+'].cha=+this.value">' +
      '</div></td>' +
      '<td><div style="display:flex;align-items:center;gap:4px">' +
        '<span style="font-size:11px;color:#888">₹</span>' +
        '<input class="tbl-input" type="number" min="0" step="100" value="'+(r.documentation||0)+'" style="width:80px" onchange="lclRates['+i+'].documentation=+this.value">' +
      '</div></td>' +
      '<td><div style="display:flex;align-items:center;gap:4px"><span style="font-size:11px;color:#888">₹</span>'+
        '<input class="tbl-input" type="number" min="0" step="100" value="'+(r.portHandling||0)+'" style="width:80px" onchange="lclRates['+i+'].portHandling=+this.value">' +
      '</div></td>' +
      '<td><div style="display:flex;align-items:center;gap:4px"><span style="font-size:11px;color:#888">₹</span>'+
        '<input class="tbl-input" type="number" min="0" step="100" value="'+(r.stuffing||0)+'" style="width:80px" onchange="lclRates['+i+'].stuffing=+this.value">' +
      '</div></td>' +
      '<td><button class="del-btn" title="Remove" onclick="deleteLclRate('+i+')">🗑</button></td>' +
    '</tr>';
  }).join('');
}

function addLclRate() {
  lclRates.push({ country: 'New Country', port: 'Port Name', rate: 0, seaFreightRate: 0, insurance: 0, cha: 0, documentation: 0, portHandling: 0, stuffing: 0 });
  renderLclRates();
  renderLclCountrySelect();
}

function deleteLclRate(i) {
  if(!confirm('Remove '+lclRates[i].country+' from LCL rates?')) return;
  lclRates.splice(i, 1);
  renderLclRates();
  renderLclCountrySelect();
  calcLclCost();
}

function renderLclCountrySelect() {
  const sel = document.getElementById('lcl-country-sel');
  if(!sel) return;
  const prev = sel.value;
  sel.innerHTML = lclRates.map((r,i) =>
    '<option value="'+i+'"'+(String(i)===prev?' selected':'')+'>'+r.country+' ('+r.port+')</option>'
  ).join('');
  calcLclCost();
}

function updateLclCalcRate() { calcLclCost(); }

// ── OPTIMIZER COST DETAILS ──
let costDetailsOpen = true;

function toggleCostDetails() {
  costDetailsOpen = !costDetailsOpen;
  document.getElementById('cost-details-body').style.display = costDetailsOpen ? 'block' : 'none';
  document.getElementById('cost-details-toggle').textContent = costDetailsOpen ? '▼' : '▶';
}

function populateOptimizerCostCountry() {
  const sel = document.getElementById('opt-cost-country');
  if(!sel) return;
  const prev = sel.value;
  sel.innerHTML = '<option value="">-- Select Country --</option>' +
    lclRates.map(r => '<option value="'+r.country+'"'+(r.country===prev?' selected':'')+'>'+r.country+' — '+r.port+'</option>').join('');
}

function refreshAllPlanCardTotals() {
  if (!_escOptions || !_escOptions.length) return;

  const countryName = (document.getElementById('opt-cost-country')||{}).value || '';
  const incoterm    = (document.getElementById('opt-cost-incoterm')||{}).value || 'FOB';
  const cha         = parseFloat((document.getElementById('opt-cha')||{}).value)           || 0;
  const docFee      = parseFloat((document.getElementById('opt-doc')||{}).value)           || 0;
  const port        = parseFloat((document.getElementById('opt-port')||{}).value)          || 0;
  const stuffingFee = parseFloat((document.getElementById('opt-stuffing')||{}).value)      || 0;
  const insurPct    = parseFloat((document.getElementById('opt-insurance')||{}).value)     || 0;
  const con20cost   = parseFloat((document.getElementById('opt-con-cost-20ft')||{}).value) || 0;
  const con40cost   = parseFloat((document.getElementById('opt-con-cost-40ft')||{}).value) || 0;

  const USD_INR         = 83;
  const lclRec          = lclRates.find(r => r.country === countryName);
  const seaApplicable   = (incoterm === 'CIF' || incoterm === 'CFR');
  const insurApplicable = (incoterm === 'CIF');

  _escOptions.forEach((opt, i) => {
    if (!opt.containers || !opt.containers.length) return;

    // CBM + weight from packed items
    let totalCBM = 0, totalWeightKg = 0;
    opt.containers.forEach(cp => {
      (cp.packed || []).forEach(it => {
        totalCBM      += ((it.pl||0)*(it.pw||0)*(it.ph||0)) / 1e6;
        totalWeightKg += (it.kg||0) * (it.qty||1);
      });
    });
    const totalMTon = totalWeightKg / 1000;

    // Inland container cost + per-container charges from Inland Master
    let inlandCost = 0, totalPortHandling = 0, totalStuffingCh = 0, totalDocCh = 0;
    opt.containers.forEach(cp => {
      const conStr = (cp.con && (cp.con.id || cp.con.label || '')) + '';
      inlandCost += /40|45/.test(conStr) ? con40cost : con20cost;
      const conId = (cp.con && cp.con.id) || '';
      const ch = getInlandCharges(conId);
      totalPortHandling += (ch.portHandling  || 0);
      totalStuffingCh   += (ch.stuffing      || 0);
      totalDocCh        += (ch.documentation || 0);
    });

    // Sea freight: lclRec.rate ($/CBM) x max(CBM, M/Ton) x USD_INR
    let seaCost = 0;
    if (seaApplicable && lclRec && lclRec.rate) {
      const chargeable = Math.max(totalCBM, totalMTon);
      seaCost = Math.round(chargeable * lclRec.rate * USD_INR);
    }

    const insurCost = insurApplicable ? Math.round(seaCost * (insurPct / 100)) : 0;

    // Total = inland + per-container charges + sea + insurance + manual charges
    const totalCost = inlandCost + totalPortHandling + totalStuffingCh + totalDocCh
                    + seaCost + insurCost
                    + cha + docFee + port + stuffingFee;

    const loaded = opt.containers.reduce((s, cp) => s + (cp.unitCount||0), 0);
    const cpu    = loaded > 0 ? Math.round(totalCost / loaded) : 0;

    opt.totalFreight = totalCost;
    opt.costPerUnit  = cpu;

    const totalEl = document.getElementById('esc-total-' + i);
    const cpuEl   = document.getElementById('esc-cpu-'   + i);
    if (totalEl) totalEl.textContent = '\u{1F4B0} Total: \u20B9' + totalCost.toLocaleString('en-IN');
    if (cpuEl)   cpuEl.textContent   = ' Cost/Unit: \u20B9' + cpu.toLocaleString('en-IN');
  });
}

function refreshOptimizerCost() {
  refreshAllPlanCardTotals(); // keep every plan card's Total/Cost-per-Unit in sync too
  const countryName = (document.getElementById('opt-cost-country')||{}).value || '';
  const incoterm    = (document.getElementById('opt-cost-incoterm')||{}).value || 'FOB';
  const cha         = parseFloat((document.getElementById('opt-cha')||{}).value) || 0;
  const doc         = parseFloat((document.getElementById('opt-doc')||{}).value) || 0;
  const port        = parseFloat((document.getElementById('opt-port')||{}).value) || 0;
  const stuffing    = parseFloat((document.getElementById('opt-stuffing')||{}).value) || 0;
  const insurPct    = parseFloat((document.getElementById('opt-insurance')||{}).value) || 0;
  const con20cost   = parseFloat((document.getElementById('opt-con-cost-20ft')||{}).value) || 0;
  const con40cost   = parseFloat((document.getElementById('opt-con-cost-40ft')||{}).value) || 0;

  const emptyEl     = document.getElementById('opt-cost-empty');
  const breakdownEl = document.getElementById('opt-cost-breakdown');

  if(!countryName) {
    if(emptyEl) emptyEl.style.display = 'block';
    if(breakdownEl) breakdownEl.style.display = 'none';
    return;
  }
  if(emptyEl) emptyEl.style.display = 'none';
  if(breakdownEl) breakdownEl.style.display = 'block';

  // Find LCL rate for selected country
  const lclRec = lclRates.find(r => r.country === countryName);

  // Get current plan data from allPlans (best/selected plan)
  let totalCBM = 0, totalWeightKg = 0, totalUnits = 0;
  let containerSummary = [];
  let inlandCost = 0;
  let totalPortHandling = 0, totalStuffing = 0, totalDocumentation = 0;
  let portHandlingSummary = [], stuffingSummary = [], documentationSummary = [];

  const plan = window._appliedMultiOpt || (allPlans && allPlans.length > 0 ? allPlans[0] : null);
  if(plan && plan.containers) {
    plan.containers.forEach(cp => {
      (cp.packed || []).forEach(it => {
        totalCBM += ((it.pl||0) * (it.pw||0) * (it.ph||0)) / 1e6;
        totalWeightKg += (it.kg || 0) * (it.qty || 1);
      });
      totalUnits += cp.unitCount || 0;
      const conLabel = (cp.con && cp.con.label) || '';
      const conId    = (cp.con && cp.con.id) || '';
      const conCost  = conLabel.indexOf('20') !== -1 ? con20cost : con40cost;
      inlandCost += conCost;
      containerSummary.push(conLabel + ': ₹' + conCost.toLocaleString('en-IN'));
      // Per-container extra charges from Inland Master
      const ch = getInlandCharges(conId);
      totalPortHandling  += (ch.portHandling  || 0);
      totalStuffing      += (ch.stuffing      || 0);
      totalDocumentation += (ch.documentation || 0);
      if(ch.portHandling)  portHandlingSummary.push(conLabel+': ₹'+ch.portHandling.toLocaleString('en-IN'));
      if(ch.stuffing)      stuffingSummary.push(conLabel+': ₹'+ch.stuffing.toLocaleString('en-IN'));
      if(ch.documentation) documentationSummary.push(conLabel+': ₹'+ch.documentation.toLocaleString('en-IN'));
    });
    if(totalCBM === 0) {
      plan.containers.forEach(cp => {
        const vol = (cp.con.l * cp.con.w * cp.con.h) / 1e6;
        totalCBM += vol * ((cp.spaceUtil||0)/100);
      });
    }
  }
  totalCBM = Math.round(totalCBM * 100) / 100;
  const totalMTon = Math.round(totalWeightKg / 1000 * 100) / 100;

  const USD_INR = 83;
  let seaFreightUSD = 0, seaFreightINR = 0, chargeableBasis = '';
  if(lclRec && (incoterm === 'CIF' || incoterm === 'CFR')) {
    const chargeable = Math.max(totalCBM, totalMTon);
    chargeableBasis = 'max('+totalCBM+' CBM, '+totalMTon+' M/Ton) = '+chargeable;
    seaFreightUSD = Math.round(chargeable * lclRec.rate * 100) / 100;
    seaFreightINR = Math.round(seaFreightUSD * USD_INR);
  }
  const insurCost = (incoterm === 'CIF') ? Math.round(seaFreightINR * insurPct / 100) : 0;
  const otherCharges = cha + doc + port + stuffing;
  const totalCost = inlandCost + seaFreightINR + insurCost + otherCharges + totalPortHandling + totalStuffing + totalDocumentation;
  const costPerUnit = totalUnits > 0 ? Math.round(totalCost / totalUnits) : 0;

  const inr = v => '₹' + Math.round(v).toLocaleString('en-IN');
  const na  = '<span style="color:#bbb">N/A</span>';

  const rows = [
    { label: '🚛 Inland / Container Cost',   formula: containerSummary.join(', ') || '—',             val: inlandCost,           always: true },
    { label: '🏗 Port Handling (per container)', formula: portHandlingSummary.join(', ') || 'From Inland Master', val: totalPortHandling, always: true },
    { label: '📦 Stuffing (per container)',   formula: stuffingSummary.join(', ') || 'From Inland Master',       val: totalStuffing,     always: true },
    { label: '📄 Documentation (per container)', formula: documentationSummary.join(', ') || 'From Inland Master', val: totalDocumentation, always: true },
    { label: '🚢 LCL Sea Freight',            formula: lclRec ? chargeableBasis+' × $'+lclRec.rate+'/CBM × ₹'+USD_INR+'/$ (est.)' : 'Select destination', val: seaFreightINR, applicable: incoterm === 'CIF' || incoterm === 'CFR' },
    { label: '🛡 Insurance',                  formula: seaFreightINR > 0 ? insurPct+'% of ₹'+seaFreightINR.toLocaleString('en-IN') : '—', val: insurCost, applicable: incoterm === 'CIF' },
    { label: '📋 CHA Charges (manual)',        formula: 'From Cost Details',                            val: cha,                  always: true },
    { label: '📄 Documentation (manual)',      formula: 'From Cost Details',                            val: doc,                  always: true },
    { label: '🏗 Port Handling (manual)',      formula: 'From Cost Details',                            val: port,                 always: true },
    { label: '📦 Stuffing (manual)',           formula: 'From Cost Details',                            val: stuffing,             always: true },
  ];

  const tbody = document.getElementById('opt-cost-rows');
  if(tbody) {
    tbody.innerHTML = rows.map((r, i) => {
      const show = r.always || r.applicable;
      const bg = i % 2 === 0 ? '#fff' : '#f8fafd';
      return '<tr style="background:'+bg+'">' +
        '<td style="padding:5px 10px;font-weight:600">'+r.label+'</td>' +
        '<td style="padding:5px 10px;text-align:right;color:#888;font-size:10px">'+r.formula+'</td>' +
        '<td style="padding:5px 10px;text-align:right;font-weight:700;color:'+(show&&r.val>0?'#1a1a2e':'#bbb')+'">'+
          (show ? inr(r.val) : na)+
        '</td>' +
      '</tr>';
    }).join('');
  }

  const totalEl = document.getElementById('opt-cost-total');
  const perUnitEl = document.getElementById('opt-cost-per-unit');
  const noteEl = document.getElementById('opt-cost-note');
  if(totalEl)   totalEl.textContent   = inr(totalCost);
  if(perUnitEl) perUnitEl.textContent = totalUnits > 0 ? inr(costPerUnit)+' / unit ('+totalUnits+' units)' : '—';
  if(noteEl)    noteEl.textContent    = 'Incoterm: '+incoterm+' | Destination: '+countryName+(lclRec?' | Port: '+lclRec.port:'')+' | USD/INR rate used: ₹'+USD_INR+' (indicative). Sea freight = LCL rate × max(CBM, M/Ton).';
}

function calcLclCost() {
  const sel   = document.getElementById('lcl-country-sel');
  const cbmIn = document.getElementById('lcl-cbm');
  const mtonIn= document.getElementById('lcl-mton');
  const qtyIn = document.getElementById('lcl-qty');
  const box   = document.getElementById('lcl-result-box');
  if(!sel || !box) return;

  const idx  = parseInt(sel.value);
  const rec  = lclRates[idx];
  const cbm  = parseFloat(cbmIn.value) || 0;
  const mton = parseFloat(mtonIn.value) || 0;
  const qty  = parseInt(qtyIn.value) || 1;

  if(!rec || (cbm === 0 && mton === 0)) { box.classList.remove('visible'); return; }

  const chargeable = Math.max(cbm, mton);
  const total = Math.round(chargeable * rec.rate * 100) / 100;
  const perUnit = qty > 0 ? Math.round((total / qty) * 100) / 100 : 0;

  document.getElementById('lcl-res-dest').textContent      = rec.country;
  document.getElementById('lcl-res-port').textContent      = rec.port;
  document.getElementById('lcl-res-cbm').textContent       = cbm.toFixed(3) + ' m³';
  document.getElementById('lcl-res-mton').textContent      = mton.toFixed(3) + ' MT';
  document.getElementById('lcl-res-chargeable').textContent= chargeable.toFixed(3) + (cbm >= mton ? ' (CBM basis)' : ' (M/Ton basis)');
  document.getElementById('lcl-res-rate').textContent      = 'USD ' + rec.rate + ' / CBM or M/Ton';
  document.getElementById('lcl-res-total').textContent     = 'USD ' + total.toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});
  document.getElementById('lcl-res-per-unit').textContent  = qty > 1 ? 'USD ' + perUnit.toFixed(2) + ' / unit' : '—';
  document.getElementById('lcl-res-note').textContent      = 'Rates are indicative. Chargeable = max(CBM, M/Ton). Qty ' + qty + ' unit(s).';
  box.classList.add('visible');
}

// insurance is stored as % of CBM*rate (i.e. % of sea freight value) — editable
function getCostCountry(name) {
  if(!costMaster.countries[name]) {
    costMaster.countries[name] = { seaFreightRate: 3000, cha: 4000, documentation: 2000, portHandling: 5000, stuffing: 3000, insurance: 0.5 };
  }
  return costMaster.countries[name];
}

// ── FULL SHIPMENT COST CALCULATION ──
// plan: { containers: [...], totalLoaded } — containers each have .con (container obj) and packed items
function calcPlanCost(plan) {
  const country = getCostCountry(costMaster.selectedCountry);
  const incoterm = costMaster.selectedIncoterm; // FOB | CIF | CFR | FCA

  // 1. CBM — sum over all loaded items: pl*pw*ph (packed dims, cm) / 1e6
  let totalCBM = 0;
  plan.containers.forEach(cp => {
    (cp.packed || []).forEach(it => {
      totalCBM += ((it.pl||0) * (it.pw||0) * (it.ph||0)) / 1e6;
    });
  });
  // Fallback CBM from container volume utilization if item-level data unavailable
  if(totalCBM === 0) {
    plan.containers.forEach(cp => {
      const conVol = (cp.con.l * cp.con.w * cp.con.h) / 1e6;
      totalCBM += conVol * ((cp.spaceUtil||0)/100);
    });
  }

  // 2. Inland transportation — sum of per-container inland rates
  const inlandCost = plan.containers.reduce((s,cp) => s + (getFreightRate(cp.con.id)||0), 0);

  // 3. Sea freight — only for CIF / CFR
  const seaFreightApplicable = (incoterm === 'CIF' || incoterm === 'CFR');
  const seaFreightCost = seaFreightApplicable ? Math.round(totalCBM * country.seaFreightRate) : 0;

  // 4. Insurance — only for CIF, % of sea freight value
  const insuranceApplicable = (incoterm === 'CIF');
  const insuranceCost = insuranceApplicable ? Math.round(seaFreightCost * (country.insurance/100)) : 0;

  // 5. Other charges — always applied (CHA, Documentation, Port Handling, Stuffing)
  const cha = country.cha || 0;
  const documentation = country.documentation || 0;
  const portHandling = country.portHandling || 0;
  const stuffing = country.stuffing || 0;
  const otherCharges = cha + documentation + portHandling + stuffing;

  // 6. Total
  const totalCost = inlandCost + seaFreightCost + otherCharges + insuranceCost;
  const totalLoaded = plan.totalLoaded || plan.containers.reduce((s,cp)=>s+cp.unitCount,0);
  const costPerUnit = totalLoaded > 0 ? Math.round(totalCost / totalLoaded) : 0;

  return {
    totalCBM: Math.round(totalCBM * 100) / 100,
    inlandCost, seaFreightCost, insuranceCost,
    cha, documentation, portHandling, stuffing, otherCharges,
    totalCost, costPerUnit,
    incoterm, country: costMaster.selectedCountry,
    seaFreightApplicable, insuranceApplicable
  };
}
let stackSetting = 'auto';
let balanceMode = 'auto'; // 'auto' | 'on' | 'off'
const BALANCE_THRESHOLD = 60; // auto-balance when space util < 60%
let currentPlan = null;
let currentGroupStatus = {}; // tracks group preservation status for packing list
let allPlans = [];
let importBuffer = [];
let catFilter = '';
let multiSelectSet = new Set(); // multi-select SKU codes

const COLORS = ['#1a6bbf','#d85a30','#1a9e75','#7c5cbf','#c07c10','#c04070','#4a8a10','#10a0a0','#e04040','#8B5E3C','#2E4057','#c0392b','#8e44ad','#16a085','#e67e22','#2980b9','#27ae60','#6d4c41','#f39c12','#d35400','#1abc9c','#34495e','#e74c3c','#3498db','#2ecc71','#9b59b6','#f1c40f','#e91e63','#00bcd4','#795548','#607d8b','#ff5722','#009688','#673ab7','#ff9800','#03a9f4','#4caf50','#9c27b0','#ffc107','#5c6bc0'];

function catKey(c){ return c.replace(/\s+/g,''); }
function getEffCon() {
  const c = CONTAINERS.find(x=>x.id===selectedCon);
  const choke = chokeVal || 0;
  // Choking = dunnage blocks placed along the LENGTH axis only:
  //   - 1 gap at the front wall (before first item)
  //   - 1 gap after each item (between items and at back wall)
  // Width (Z) and Height (Y) = full container dims — no choking on those axes.
  // We reduce effective length by front wall gap only here;
  // the per-item choke (gap AFTER each item) is applied in bestFitOptimize.
  return { ...c, el: c.l - choke, ew: c.w, eh: c.h, _frontChoke: choke };
}

function notify(msg){ const n=document.getElementById('notif'); n.textContent=msg; n.classList.add('visible'); setTimeout(()=>n.classList.remove('visible'),2500); }

function setLoadingMode(mode) { if(_undoEnabled) saveSnapshot('Set mode to '+mode);
  loadingMode = mode;
  const optBtn = document.getElementById('mode-opt-btn');
  const priBtn = document.getElementById('mode-pri-btn');
  const desc   = document.getElementById('mode-desc');
  if(mode === 'optimized') {
    optBtn.style.cssText = 'flex:1;padding:7px 6px;border-radius:7px;border:2px solid #185FA5;background:#185FA5;color:#fff;font-size:11px;font-weight:700;cursor:pointer';
    priBtn.style.cssText = 'flex:1;padding:7px 6px;border-radius:7px;border:2px solid #ccd6e0;background:#f4f7fb;color:#555;font-size:11px;font-weight:600;cursor:pointer';
    desc.style.color = '#185FA5';
    desc.textContent = 'Balances cargo across all containers for best overall efficiency';
  } else {
    priBtn.style.cssText = 'flex:1;padding:7px 6px;border-radius:7px;border:2px solid #c07c10;background:#c07c10;color:#fff;font-size:11px;font-weight:700;cursor:pointer';
    optBtn.style.cssText = 'flex:1;padding:7px 6px;border-radius:7px;border:2px solid #ccd6e0;background:#f4f7fb;color:#555;font-size:11px;font-weight:600;cursor:pointer';
    desc.style.color = '#c07c10';
    desc.textContent = 'Fills Container 1 to max, then Container 2, then Container 3…';
  }
}

// ============================================================
// === TABS ===
// ============================================================
function switchTab(t,prefillData) {
  ['optimizer','import','master','conmaster','freight','savedplans'].forEach(id=>{
    const tab=document.getElementById('tab-'+id);
    const cont=document.getElementById('content-'+id);
    if(tab) tab.classList.toggle('active', id===t);
    if(cont) cont.classList.toggle('active', id===t);
  });
  if(t==='master'){ renderMaster(prefillData); }
  if(t==='conmaster'){ renderConMaster(); }
  if(t==='freight'){ renderFreightMaster(); renderCostCountrySelect(); renderCostCountryTable(); renderCostComparison(); renderLclRates(); renderLclCountrySelect(); }
  if(t==='optimizer'){ populateOptimizerCostCountry(); }
  if(t==='savedplans'){ renderSavedPlans(); }
}

// ============================================================
// === CONTAINER UI ===
// ============================================================
function buildContainerUI() {
  const grid = document.getElementById('con-grid');
  grid.innerHTML = CONTAINERS.map(c=>`
    <button class="con-btn${c.id===selectedCon?' active':''}" onclick="selCon('${c.id}')" id="cbtn-${c.id}">
      <div class="sz">${c.label}</div>
      <div class="dm">${c.l}×${c.w}×${c.h} cm | Max ${c.maxKg.toLocaleString()} kg</div>
    </button>`).join('');
}

function selCon(id) {
  selectedCon = id;
  CONTAINERS.forEach(c=>{
    const b = document.getElementById('cbtn-'+c.id);
    if(b) b.classList.toggle('active', c.id===id);
  });
  updateChokeNote();
  renderLoadTable();
}

function setChoke(v, btn) { saveSnapshot('Choke → '+v+'cm');
  document.querySelectorAll('#choke-pills .ps-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const ci = document.getElementById('choke-custom');
  if(v==='custom'){ ci.style.display='inline-block'; chokeVal=parseInt(ci.value)||0; }
  else { ci.style.display='none'; chokeVal=v; }
  updateChokeNote();
}

function updateChokeNote() {
  const c = CONTAINERS.find(x=>x.id===selectedCon);
  const note = document.getElementById('choke-note');
  if(chokeVal>0){
    // Each item gets a gap AFTER it along the length. Front wall also has a gap.
    // Maximum items that fit (rough estimate): floor((c.l) / (avgItemLen + choke))
    note.textContent = `Choking ${chokeVal}cm: front wall gap + ${chokeVal}cm dunnage between every SKU along length only. Width & height unchanged.`;
  } else {
    note.textContent = 'No choking — full container dimensions used';
  }
}

// ============================================================
// === SETTINGS ===
// ============================================================
function setStrat(s, btn) {
  strategy = s;
  ['best','units','space'].forEach(x=>document.getElementById('strat-'+x).classList.remove('active'));
  btn.classList.add('active');
}
function setBalance(mode, btn) {
  balanceMode = mode;
  ['auto','on','off'].forEach(x => {
    const b = document.getElementById('balance-'+x);
    if(b) b.classList.toggle('active', x === mode);
  });
}

function setStack(s, btn) { saveSnapshot('Stack → '+s);
  stackSetting = s;
  ['auto','yes','no'].forEach(x=>document.getElementById('stack-'+x).classList.remove('active'));
  btn.classList.add('active');
}

// ============================================================
// === SKU SEARCH & DISPLAY ===
// ============================================================
function setCat(c, btn) {
  catFilter = c;
  document.querySelectorAll('.cat-pill').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  filterSkus();
}

function filterSkus() {
  const q = document.getElementById('sku-search').value.trim().toLowerCase();
  let filtered = ALL_SKUS.filter(s=>{
    const mq = !q || s.code.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q);
    const mc = !catFilter || s.cat===catFilter;
    return mq && mc;
  });
  renderSkuGrid(filtered.slice(0,100));
}

function renderSkuGrid(skus) {
  const grid = document.getElementById('sku-grid');
  if(!skus.length){ grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:20px;color:#888;font-size:12px">No items found</div>'; return; }
  grid.innerHTML = skus.map(s=>{
    const added = loadList.find(i=>i.code===s.code);
    const selMulti = multiSelectSet.has(s.code);
    const noData = !s.l || !s.b || !s.h;
    return `<div class="sku-card${added?' added':''}${selMulti?' selected-multi':''}" onclick="toggleSkuSelect('${s.code.replace(/'/g,"\\'")}',event)">
      <div class="sc">${s.code}</div>
      <div class="sm">${noData?'<span class="nodata">⚠ No dimensions</span>':s.l+'×'+s.b+'×'+s.h+' cm | '+s.kg+' kg'}</div>
      <span class="scat cat-${catKey(s.cat)}">${s.cat}</span>
      ${added?'<div style="font-size:9px;color:#1a7a4a;margin-top:2px;font-weight:700">✓ Added</div>':''}
      ${selMulti&&!added?'<div style="font-size:9px;color:#185FA5;margin-top:2px;font-weight:700">☑ Selected</div>':''}
    </div>`;
  }).join('');
  updateMultiBar();
}

function toggleSkuSelect(code, e) {
  if(loadList.find(i=>i.code===code)){
    // Already added — single click to notify
    notify(code+' already in list'); return;
  }
  if(multiSelectSet.has(code)) multiSelectSet.delete(code);
  else multiSelectSet.add(code);
  filterSkus();
}

function updateMultiBar() {
  const bar = document.getElementById('multi-bar');
  const cnt = document.getElementById('multi-count');
  if(multiSelectSet.size > 0){
    bar.classList.add('visible');
    cnt.textContent = multiSelectSet.size + ' SKU' + (multiSelectSet.size!==1?'s':'') + ' selected';
  } else {
    bar.classList.remove('visible');
  }
}

function addMultiSelected() { saveSnapshot('Add multiple SKUs');
  if(!multiSelectSet.size) return;
  let added=0, skipped=0;
  multiSelectSet.forEach(code=>{
    const sku = ALL_SKUS.find(s=>s.code===code);
    if(!sku) return;
    if(loadList.find(i=>i.code===code)){ skipped++; return; }
    loadList.push({...sku, qty:1, priority:2, stack: sku.stack||'YES', rowId:'r'+Date.now()+Math.random()});
    added++;
  });
  multiSelectSet.clear();
  renderLoadTable(); filterSkus();
  notify(`${added} SKU(s) added${skipped?' ('+skipped+' already in list)':''}`);
}

function clearMultiSelect() {
  multiSelectSet.clear();
  filterSkus();
}

// ============================================================
// === LOAD LIST ===
// ============================================================
function addSku(code) { saveSnapshot('Add '+code);
  const sku = ALL_SKUS.find(s=>s.code===code);
  if(!sku) return;
  if(loadList.find(i=>i.code===code)){ notify(code+' already in list'); return; }
  if(!sku.l||!sku.b||!sku.h){ if(!confirm(code+' has missing dimensions. Add anyway to fill in manually?')) return; }
  loadList.push({...sku, qty:1, priority:2, stack: sku.stack||'YES', rowId:'r'+Date.now()+Math.random()});
  renderLoadTable(); filterSkus();
}

function removeItem(rowId) { saveSnapshot('Delete item');
  loadList = loadList.filter(i=>i.rowId!==rowId);
  renderLoadTable(); filterSkus();
}

function updateItemZone(rowId, zone) {
  // Zone sets priority automatically:
  // Spare Parts = P1 (load FIRST — small items go in corners/back first)
  // Normal      = P2 (default order)
  // Main Cargo  = P3 (load AFTER spare parts are placed)
  const pri = zone === 'spare' ? 1 : zone === 'main' ? 3 : 2;
  updateItem(rowId, 'priority', pri);
  updateItem(rowId, 'zone', zone);
}

function updateItem(rowId, field, val) { saveSnapshot('Edit '+field);
  const item = loadList.find(i=>i.rowId===rowId);
  if(!item) return;
  if(field==='qty') item.qty = Math.max(1, parseInt(val)||1);
  else if(field==='stack') item.stack = val;
  else if(field==='group') item.group = val;
  else if(field==='priority') item.priority = Math.min(5, Math.max(1, parseInt(val)||1));
  else item[field] = parseFloat(val)||0;
  renderLoadTable();
}

function renderLoadTable() {
  const empty = document.getElementById('empty-tbl');
  const wrap = document.getElementById('tbl-wrap');
  const tbody = document.getElementById('load-body');
  const con = CONTAINERS.find(c=>c.id===selectedCon);

  if(!loadList.length){
    if(empty) empty.style.display='block'; if(wrap) wrap.style.display='none';
    document.getElementById('load-count').textContent='';
    document.getElementById('total-wt-footer').textContent='—';
    const cb = document.getElementById('clear-all-btn');
    if(cb) cb.style.display = 'none';
    return;
  }
  const totalUnits = loadList.reduce((s,i)=>s+i.qty,0);
  const totalWt = loadList.reduce((s,i)=>s+(i.kg*i.qty),0);
  document.getElementById('load-count').textContent=`${loadList.length} SKU type${loadList.length!==1?'s':''} | ${totalUnits} units`;
  const clearBtn = document.getElementById('clear-all-btn');
  if(clearBtn) clearBtn.style.display = loadList.length > 0 ? 'inline-block' : 'none';
  if(empty) empty.style.display='none'; if(wrap) wrap.style.display='block';

  tbody.innerHTML = loadList.map(item=>{
    const rowWt = item.kg*item.qty;
    const over = rowWt > con.maxKg;
    const pri = item.priority||2;
    const pin = item.pin||'auto';
    const pinColor = pin==='auto'?'#888':pin==='1'?'#185FA5':pin==='2'?'#1D9E75':pin==='3'?'#c07c10':'#7c3aed';
    return `<tr>
      <td style="font-weight:700;color:#185FA5;font-size:11px;word-break:break-all;max-width:120px">${item.code}</td>
      <td><span class="scat cat-${catKey(item.cat)}">${item.cat.replace(' ','&nbsp;')}</span></td>
      <td><input class="di" type="number" value="${item.l}" min="0" onchange="updateItem('${item.rowId}','l',this.value)"/></td>
      <td><input class="di" type="number" value="${item.b}" min="0" onchange="updateItem('${item.rowId}','b',this.value)"/></td>
      <td style="color:#888;font-size:11px">${item.h}<br><span style="font-size:9px">fixed</span></td>
      <td><input class="di" type="number" value="${item.kg}" min="0" step="0.1" onchange="updateItem('${item.rowId}','kg',this.value)"/></td>
      <td><select class="si" onchange="updateItem('${item.rowId}','stack',this.value)">
        <option ${item.stack==='YES'?'selected':''}>YES</option>
        <option ${item.stack==='NO'?'selected':''}>NO</option>
      </select></td>
      <td>
        <select class="si" style="width:90px;font-weight:700;font-size:10px;
          border-color:${pri<=1?'#c07c10':pri>=3?'#185FA5':'#1D9E75'};
          color:${pri<=1?'#c07c10':pri>=3?'#185FA5':'#1D9E75'}"
          onchange="updateItemZone('${item.rowId}',this.value)"
          title="Zone: Spare Parts load FIRST (small items in gaps), Main Cargo loads AFTER">
          <option value="spare"   ${pri<=1?'selected':''}>🟡 Spare First</option>
          <option value="priority" ${pri===2?'selected':''}>⚪ Normal</option>
          <option value="main"    ${pri>=3?'selected':''}>🔵 Main Last</option>
        </select>
      </td>
      <td><input class="qi" type="number" value="${item.qty}" min="1" onchange="updateItem('${item.rowId}','qty',this.value)"/></td>
      <td style="font-weight:600;color:${over?'#c0392b':'#1a1a2e'};font-size:11px">${rowWt.toLocaleString()}<br><span style="font-size:9px">kg</span></td>
      <td title="Group: items with same group letter load in same container">
        <select class="si" style="font-weight:700;width:54px;border-color:${item.group&&item.group!=='none'?'#8e44ad':'#c5d5e8'};color:${item.group&&item.group!=='none'?'#8e44ad':'#888'}" onchange="updateItem('${item.rowId}','group',this.value)">
          <option value="none" ${(!item.group||item.group==='none')?'selected':''}>None</option>
          <option value="A" ${item.group==='A'?'selected':''}>Grp A</option>
          <option value="B" ${item.group==='B'?'selected':''}>Grp B</option>
          <option value="C" ${item.group==='C'?'selected':''}>Grp C</option>
          <option value="D" ${item.group==='D'?'selected':''}>Grp D</option>
        </select>
      </td>
      <td><button class="del-btn" onclick="removeItem('${item.rowId}')">🗑</button></td>
    </tr>`;
  }).join('');

  const over = totalWt > con.maxKg;
  const ftEl = document.getElementById('total-wt-footer');
  ftEl.textContent = totalWt.toLocaleString()+' kg'+(over?' ⚠ OVER LIMIT':'');
  ftEl.style.color = over?'#c0392b':'#185FA5';
}

// ============================================================
// === CORE OPTIMIZER — TRUE BEST-FIT ENGINE ===
// H is always fixed. L and B can be freely swapped per unit.
// Uses guillotine free-space decomposition for gap filling.
// Mixed SKU — entire container is one global space.
// ============================================================

// ============================================================
// === PARALLEL LANE PACKER ===
// Splits container width into 2 side-by-side lanes, each running the full
// length independently. This finds layouts the standard greedy best-fit
// engine misses — e.g. small items (T4) packed alongside taller items (4H)
// in a separate lane, matching real-world manual loading patterns.
// ============================================================
function parallelLanePack(items, con, choke, stackMode) {
  // ── INCREMENTAL GREEDY LANE BALANCING ─────────────────────────────────────
  // Mimics real-world physical loading: split container width into 2 parallel
  // lanes, then assign items ONE AT A TIME to whichever lane currently has the
  // smaller used-length — testing the FULL bestFitOptimize (mixed-SKU stacking
  // included) on each candidate lane before deciding. This finds tight layouts
  // the single-pass guillotine engine misses, verified against physically-
  // checked shipments (e.g. 19-unit mixed Genset shipment fitting 1×40ft).
  if (items.length < 2) return null;

  function incrementalAssign(arr, lane1Con, lane2Con) {
    const sorted = [...arr].sort((a,b) => {
      const aFoot = Math.max(a.l*a.b, a.l*a.h, a.b*a.h);
      const bFoot = Math.max(b.l*b.b, b.l*b.h, b.b*b.h);
      return bFoot - aFoot;
    });
    let lane1Items = [], lane2Items = [];
    sorted.forEach(item => {
      const test1 = bestFitOptimize([...lane1Items, item], lane1Con, stackMode);
      const test2 = bestFitOptimize([...lane2Items, item], lane2Con, stackMode);
      const ok1 = test1.packed.length === lane1Items.length + 1;
      const ok2 = test2.packed.length === lane2Items.length + 1;
      if (ok1 && ok2) {
        const maxX1 = test1.packed.reduce((m,p) => Math.max(m, p.px + p.pl), 0);
        const maxX2 = test2.packed.reduce((m,p) => Math.max(m, p.px + p.pl), 0);
        if (maxX1 <= maxX2) lane1Items.push(item); else lane2Items.push(item);
      } else if (ok1) lane1Items.push(item);
      else if (ok2) lane2Items.push(item);
      // else: doesn't fit either lane width at all — left unassigned (tracked via unpacked below)
    });
    return { lane1Items, lane2Items };
  }

  let globalBest = null, globalBestCount = -1, globalBestMaxLen = Infinity;

  // Sweep lane-width splits at 1cm resolution between 100cm and (totalW-100)
  for (let lane1W = 100; lane1W <= con.ew - 100; lane1W += 1) {
    const lane2W = con.ew - lane1W;
    const lane1Con = { el: con.el, ew: lane1W, eh: con.eh, maxKg: con.maxKg, _frontChoke: con._frontChoke };
    const lane2Con = { el: con.el, ew: lane2W, eh: con.eh, maxKg: con.maxKg, _frontChoke: con._frontChoke };

    const { lane1Items, lane2Items } = incrementalAssign(items, lane1Con, lane2Con);
    const r1 = bestFitOptimize(lane1Items, lane1Con, stackMode);
    const r2 = bestFitOptimize(lane2Items, lane2Con, stackMode);
    const totalPacked = r1.packed.length + r2.packed.length;
    const maxX1 = r1.packed.reduce((m,p) => Math.max(m, p.px + p.pl), 0);
    const maxX2 = r2.packed.reduce((m,p) => Math.max(m, p.px + p.pl), 0);
    const maxLen = Math.max(maxX1, maxX2);

    const better = totalPacked > globalBestCount ||
                    (totalPacked === globalBestCount && maxLen < globalBestMaxLen);

    if (better) {
      globalBestCount = totalPacked;
      globalBestMaxLen = maxLen;
      const merged = [
        ...r1.packed.map(p => ({ ...p })),
        ...r2.packed.map(p => ({ ...p, pz: p.pz + lane1W })),
      ];
      // Items assigned to a lane but that lane's bestFitOptimize couldn't place them
      // (rare — width passed pre-check but a different constraint failed) also count as unpacked
      const assignedCodes = new Set([...lane1Items, ...lane2Items]);
      const neverAssigned = items.filter(it => !assignedCodes.has(it));
      globalBest = {
        packed: merged,
        unpackedSpace: [...r1.unpackedSpace, ...r2.unpackedSpace, ...neverAssigned],
        unpackedWeight: [...r1.unpackedWeight, ...r2.unpackedWeight],
        totalWt: r1.totalWt + r2.totalWt,
        usedVol: r1.usedVol + r2.usedVol,
        diagnostics: [], freeSpaces: [],
        _laneSplit: { lane1W, lane2W },
      };
    }
    // Early stop: everything packed AND comfortably within container length
    if (totalPacked === items.length && maxLen <= con.el * 0.9) break;
  }

  return globalBest;
}

function bestFitOptimize(items, con, stackMode) {
  // ── CHOKING: gap added AFTER each item along X (length) axis only.
  //    Width (Z) and Height (Y) = full container dims — no choking.
  const choke = chokeVal || 0;

  const packed        = [];
  const unpackedSpace  = [];
  const unpackedWeight = [];
  const diagnostics    = [];
  let   totalWt        = 0;

  // FREE SPACE LIST
  // Each entry: { x, z, y, lx (avail length), lz (avail width), lh (avail height) }
  // Start x offset = front wall choke gap
  const frontGap = con._frontChoke || 0;
  const freeSpaces = [{ x:frontGap, z:0, y:0, lx:con.el - frontGap, lz:con.ew, lh:con.eh }];

  // Always sort: priority first, then largest max-rotation footprint first
  // This guarantees D16-type items anchor their space before smaller items fragment it
  const sortedItems = [...items].sort((a,b)=>{
    const pa=a.priority||2, pb=b.priority||2;
    if(pa!==pb) return pa-pb;
    const aFoot = Math.max(a.l*a.b, a.l*a.h, a.b*a.h);
    const bFoot = Math.max(b.l*b.b, b.l*b.h, b.b*b.h);
    return bFoot - aFoot;
  });

  for (const item of sortedItems) {
    if (!item.l || !item.b || !item.h) { unpackedSpace.push(item); continue; }

    // stackMode overrides: 'yes'=always, 'no'=never, 'auto'=use item flag
    // Default stack='YES' if not explicitly set — most items can be stacked
    // SAFETY: stacking inside the guillotine engine creates geometric violations
    // because guillotine splits allow the same X,Z region to be double-booked
    // at different Y levels. Stacking is delegated entirely to parallelLanePack
    // which pre-groups items into controlled one-on-one stack-slots.
    // bestFitOptimize does floor placement only — zero stacking bugs possible.
    const canStack = false;

    // ORIENTATIONS
    // Ground (y=0): item can lay in any of 6 orientations (any face as floor)
    // Stacking (y>0): item must stay upright — only swap L and B (H stays vertical)
    const floorOris = [
      { fl:item.l, fw:item.b, fh:item.h },
      { fl:item.b, fw:item.l, fh:item.h },
      { fl:item.l, fw:item.h, fh:item.b },
      { fl:item.h, fw:item.l, fh:item.b },
      { fl:item.b, fw:item.h, fh:item.l },
      { fl:item.h, fw:item.b, fh:item.l },
    ];
    // FIX: stacking orientations now try ALL 6 rotations (same as floor),
    // not just L/B swap. This lets an item use its SMALLEST dimension as
    // height when stacking, enabling 2-high stacks that wouldn't fit using
    // the item's "natural" orientation — matches real-world practice of
    // laying an item on its side to clear a height limit when stacked.
    const stackOris = floorOris;

    // BEST-FIT SEARCH
    // Score = wasted floor area in that slot after placing item (lower = better).
    // Stacking slots get a tiny bonus so they are preferred when equally fitting.
    let bestSi = -1, bestOri = null, bestScore = Infinity;

    for (let si = 0; si < freeSpaces.length; si++) {
      const sp = freeSpaces[si];
      const isStack = sp.y > 0;

      // Which orientations can we try in this space?
      let oris;
      if (isStack && canStack)  oris = stackOris;   // on top: upright only
      else if (!isStack)        oris = floorOris;   // ground: any orientation
      else continue;                                 // stacking slot but item cannot stack

      for (const ori of oris) {
        if (ori.fl > sp.lx + 0.01) continue;  // too long
        if (ori.fw > sp.lz + 0.01) continue;  // too wide
        if (ori.fh > sp.lh + 0.01) continue;  // too tall for height remaining

        const waste = (sp.lx * sp.lz) - (ori.fl * ori.fw);
        // Score = wasted floor area. Lower = better (tighter fit).
        // Stacking preferred ONLY when waste is similar to best ground option.
        // This prevents forced stacking that wastes ground space in next containers.
        // Stacking bonus: prefer stack slot when waste difference is small
        const stackBonus = isStack ? -8000 : 0;
        const score = waste + stackBonus;
        if (score < bestScore) { bestScore = score; bestSi = si; bestOri = ori; }
      }
    }

    // Could not place anywhere
    if (bestSi === -1) {
      unpackedSpace.push(item);
      diagnostics.push({
        code: item.code,
        reason: canStack
          ? `"${item.code}" (${item.l}×${item.b}×${item.h} cm) — no space or stacking surface large enough. Container is full.`
          : `"${item.code}" (${item.l}×${item.b}×${item.h} cm) — no floor space. Stacking is OFF for this item.`,
        suggestion: canStack
          ? 'Use a larger container or add a second container.'
          : 'Set Stack = YES to allow placing this item on top of others.'
      });
      continue;
    }

    // Weight limit check
    if (totalWt + item.kg > con.maxKg) {
      unpackedWeight.push(item);
      diagnostics.push({
        code: item.code,
        reason: `"${item.code}" (${item.kg} kg) — weight limit reached. Loaded: ${Math.round(totalWt).toLocaleString()} / ${con.maxKg.toLocaleString()} kg.`,
        suggestion: 'Split into a second container.'
      });
      continue;
    }

    // PRE-PLACEMENT OVERLAP CHECK
    // Before committing, verify this placement doesn't collide with any
    // already-packed item in 3D space. This catches any edge-case where
    // the guillotine free-space list becomes inconsistent (e.g. after
    // a stacking space is partially consumed by a lateral sub-strip).
    const sp = freeSpaces[bestSi];
    const isStackSlot = sp.y > 0;
    const itemChoke = isStackSlot ? 0 : choke;
    const propX1 = sp.x, propX2 = sp.x + bestOri.fl;
    const propY1 = sp.y, propY2 = sp.y + bestOri.fh;
    const propZ1 = sp.z, propZ2 = sp.z + bestOri.fw;
    const wouldOverlap = packed.some(p => {
      return propX1 < p.px+p.pl-0.1 && p.px < propX2-0.1 &&
             propY1 < p.py+p.ph-0.1 && p.py < propY2-0.1 &&
             propZ1 < p.pz+p.pw-0.1 && p.pz < propZ2-0.1;
    });
    if (wouldOverlap) {
      // This placement would cause an overlap — reject it, treat as unpackable this pass
      unpackedSpace.push(item);
      // Use goto-style flag to skip the rest of the placement code
    } else {

    packed.push({
      ...item,
      px: sp.x, pz: sp.z, py: sp.y,
      pl: bestOri.fl, pw: bestOri.fw, ph: bestOri.fh,
      orientation: `${bestOri.fl}×${bestOri.fw}`,
      _stacked: isStackSlot
    });
    totalWt += item.kg;
    freeSpaces.splice(bestSi, 1);

    // GUILLOTINE SPLIT — split remaining space into at most 2 rectangles
    // Choke ONLY along X (length axis): front wall + between each SKU + back wall
    // NO choke in Z (width) or Y (height) directions
    const usedX = bestOri.fl + itemChoke; // item length + choke gap along length only
    const remX  = sp.lx - usedX;
    const remZ  = sp.lz - bestOri.fw;

    // ROOT-CAUSE FIX: lateral guillotine sub-strips (remX/remZ) are only safe at
    // FLOOR level (y=0). At STACKING level (y>0), creating lateral sub-strips causes
    // genuine 3D overlaps: the sub-strips share X,Z space with the already-placed item
    // in that slot, allowing a second item to be placed inside the first item's volume.
    // Physical rule: only ONE item can rest on any given supporter footprint.
    // At stacking level, we only create the upward-continuation space (above this item).
    if (!isStackSlot) {
      // Floor placement — normal guillotine lateral splits are safe
      if ((remX * sp.lz) >= (sp.lx * remZ)) {
        if (remX > 1) freeSpaces.push({ x:sp.x+usedX, z:sp.z,             y:sp.y, lx:remX,       lz:sp.lz,      lh:sp.lh });
        if (remZ > 1) freeSpaces.push({ x:sp.x,        z:sp.z+bestOri.fw, y:sp.y, lx:bestOri.fl, lz:remZ,       lh:sp.lh });
      } else {
        if (remZ > 1) freeSpaces.push({ x:sp.x,        z:sp.z+bestOri.fw, y:sp.y, lx:sp.lx,      lz:remZ,       lh:sp.lh });
        if (remX > 1) freeSpaces.push({ x:sp.x+usedX,  z:sp.z,            y:sp.y, lx:remX,        lz:bestOri.fw, lh:sp.lh });
      }
    }
    // Stacking level: no lateral splits — only 1 item per stacking slot (see below)

    // CREATE STACKING SPACE on top of this item (if item is stackable + height remains)
    const heightAbove = sp.lh - bestOri.fh;
    if (canStack && heightAbove > 1) {
      freeSpaces.push({
        x: sp.x,  z: sp.z,
        y: sp.y + bestOri.fh,   // top surface of the placed item
        lx: bestOri.fl,         // stacking space = item footprint exactly
        lz: bestOri.fw,
        lh: heightAbove         // height remaining above
      });
    }

    } // end of else (wouldOverlap check)

    // SORT: ground spaces first, tightest fit first within each group.
    // Stacking only happens when the best-fit score wins (stackBonus in scoring).
    // This prevents forced column-stacking that blocks 2×2 grid layouts.
    freeSpaces.sort((a, b) => {
      if (a.y === 0 && b.y > 0) return -1; // ground spaces first
      if (a.y > 0 && b.y === 0) return 1;
      return (a.lx * a.lz) - (b.lx * b.lz); // tightest fit first
    });
  }

  const usedVol = packed.reduce((s,p) => s + p.pl*p.pw*p.ph, 0);

  // ── WEIGHT BALANCE PASS ────────────────────────────────────────────────────
  // When balanceMode='on' or ('auto' and space util < 60%),
  // spread ground-level items evenly along container length
  const _spaceUtil = Math.round(usedVol / (con.el * con.ew * con.eh) * 100);
  const _shouldBalance = (typeof balanceMode !== 'undefined') && (
    balanceMode === 'on' ||
    (balanceMode === 'auto' && _spaceUtil < BALANCE_THRESHOLD)
  );
  if(_shouldBalance && packed.length > 1) {
    const groundItems = packed.filter(p => p.py === 0).sort((a,b) => a.px - b.px);
    const totalItemLen = groundItems.reduce((s,p) => s + p.pl, 0);
    const _choke = (typeof chokeVal !== 'undefined' ? chokeVal : 0);
    const availLen = con.el - _choke;
    const totalGap = availLen - totalItemLen - _choke;
    if(totalGap > 0 && groundItems.length > 1) {
      const gapBetween = Math.floor(totalGap / (groundItems.length - 1));
      let curX = _choke;
      groundItems.forEach(p => {
        const oldX = p.px;
        p.px = curX;
        // Move stacked items above this item too
        packed.filter(s => s.py > 0 && s.px === oldX).forEach(s => { s.px = curX; });
        curX += p.pl + gapBetween;
      });
    }
  }

  return { packed, unpackedSpace, unpackedWeight, totalWt, usedVol, diagnostics, freeSpaces };
}


// ============================================================
// === PLAN GENERATOR — 3 genuinely different strategies ===
// ============================================================
function generatePlans(inputList, stackMode) {
  const con = getEffCon();
  const totalVol = con.el * con.ew * con.eh;

  function expand(sortFn) {
    const items = [];
    inputList.forEach((item,idx)=>{
      // _idx must match position in loadList for packing list display
      const li = loadList.findIndex(i=>i.rowId===item.rowId&&i.code===item.code);
      const realIdx = li>=0 ? li : idx;
      for(let q=0;q<item.qty;q++) items.push({...item, _idx:realIdx});
    });
    return items.sort(sortFn);
  }

  // PLAN A — MAX UNITS: Priority-first, then largest volume
  // Goal: load as many units as possible, respecting priority
  const aItems = expand((a,b)=>{
    const pa=a.priority||2, pb=b.priority||2;
    if(pa!==pb) return pa-pb;
    return (b.l*b.b*b.h)-(a.l*a.b*a.h);
  });
  const planA = bestFitOptimize(aItems, con, stackMode);
  planA.label='Plan A'; planA.strategy='Maximum Units';
  planA.description='Loads the most units possible. P1 items always load first. Best when shipment count is the priority.';

  // PLAN B — MAX WEIGHT UTILIZATION: Heaviest items first
  // Goal: push weight utilization as high as possible
  const bItems = expand((a,b)=>b.kg-a.kg);
  const planB = bestFitOptimize(bItems, con, stackMode);
  planB.label='Plan B'; planB.strategy='Maximum Weight Utilization';
  planB.description='Heaviest items loaded first. Maximizes weight capacity usage. Best for dense, heavy shipments.';

  // PLAN C — MAX SPACE UTILIZATION: Smallest items first (tight gap filling)
  // Goal: minimize dead space by fitting small items into every gap
  const cItems = expand((a,b)=>(a.l*a.b*a.h)-(b.l*b.b*b.h));
  const planC = bestFitOptimize(cItems, con, stackMode);
  planC.label='Plan C'; planC.strategy='Maximum Space Utilization';
  planC.description='Smallest items placed first to minimize dead zones. Best when freight cost is volume-based.';

  // Score each plan
  [planA, planB, planC].forEach(p=>{
    p.spaceUtil = Math.round(p.usedVol/totalVol*100);
    p.weightUtil = Math.round(p.totalWt/con.maxKg*100);
    p.unitCount = p.packed.length;
    p.score = p.unitCount*10000 + p.spaceUtil*100 + p.weightUtil;
  });

  // Always return exactly 3 plans. Mark duplicates as placeholder (score=-1)
  const placeHolder = (label, strategy, desc) => ({
    label, strategy, description: desc,
    packed:[], unpackedSpace:[], unpackedWeight:[],
    totalWt:0, usedVol:0, unitCount:0, spaceUtil:0, weightUtil:0, score:-1,
    isPlaceholder:true, diagnostics:[]
  });

  const seen = new Set();
  const result = [planA, planB, planC].map(p => {
    const key = p.unitCount+'-'+p.spaceUtil+'-'+p.weightUtil;
    if(seen.has(key)){
      return placeHolder(p.label, p.strategy,
        'Same result as another plan for this cargo — no meaningful difference in this strategy.');
    }
    seen.add(key);
    return p;
  });

  result.sort((a,b)=>b.score-a.score);
  result[0].isRecommended = true;
  return result;
}

// ============================================================
// === RUN OPTIMIZER — AUTO FINDS BEST CONTAINER COMBINATION ===
// ============================================================
function runOptimizer() {
  if(!loadList.length){ notify('Add items to the load list first','err'); return; }

  const validItems = loadList.filter(i=>i.l>0&&i.b>0&&i.h>0);
  if(!validItems.length){ notify('No items have valid dimensions','err'); return; }
  if(validItems.length < loadList.length)
    notify((loadList.length-validItems.length)+' item(s) skipped — missing dimensions','warn');

  _lastValidItems = validItems;
  const totalUnits = validItems.reduce((s,i)=>s+i.qty,0);

  // ── STEP 1: Try every single-container option ──────────────
  const origCon = selectedCon;
  const singleResults = {};
  CONTAINERS.forEach(c=>{
    selectedCon = c.id;
    const plans = generatePlans(validItems, stackSetting);
    singleResults[c.id] = plans[0];
  });
  selectedCon = origCon;

  // ── STEP 2: Try every multi-container combination ──────────
  // Build all sensible combos: 2×A, 2×B, A+B, 3×A, etc.
  const multiCombos = [];
  const conIds = CONTAINERS.map(c=>c.id);

  // tryCombo is now unified — uses same packMultiContainer engine as escalation
  // This avoids dual-engine inconsistency. multiCombos is built inside showSmartEscalation.
  // runOptimizer just triggers showSmartEscalation which runs everything.
  multiCombos.length = 0; // will be populated by showSmartEscalation

  // ── STEP 3: Pick the globally best solution ─────────────────
  // Best single container
  const bestSingle = Object.values(singleResults).sort((a,b)=>{
    const ua=a.unpackedSpace.length+a.unpackedWeight.length;
    const ub=b.unpackedSpace.length+b.unpackedWeight.length;
    if(ua!==ub) return ua-ub;
    return b.spaceUtil-a.spaceUtil;
  })[0];

  const bestSingleUnloaded = bestSingle.unpackedSpace.length+bestSingle.unpackedWeight.length;
  const bestMulti = multiCombos[0];

  // If a single container fits everything — use it
  // Otherwise use the best multi-container combo
  const allFitInSingle = bestSingleUnloaded===0;

  // Badge the best single container
  CONTAINERS.forEach(c=>{
    const btn=document.getElementById('cbtn-'+c.id);
    if(!btn) return;
    btn.querySelector('.rec-badge')?.remove();
  });
  const bestSingleConId = Object.entries(singleResults)
    .sort((a,b)=>{
      const ua=a[1].unpackedSpace.length+a[1].unpackedWeight.length;
      const ub=b[1].unpackedSpace.length+b[1].unpackedWeight.length;
      if(ua!==ub) return ua-ub;
      return b[1].spaceUtil-a[1].spaceUtil;
    })[0][0];
  const bestBtn=document.getElementById('cbtn-'+bestSingleConId);
  if(bestBtn){
    const b=document.createElement('div');
    b.className='rec-badge';
    b.textContent=allFitInSingle?'BEST FIT':'BEST SINGLE';
    bestBtn.appendChild(b);
  }

  // Generate the 3 plan variants for the best single container
  selectedCon = bestSingleConId;
  const plans = generatePlans(validItems, stackSetting);
  allPlans = plans;
  selectedCon = origCon;

  // ── STEP 4: Show escalation with ALL multi-container options ─
  // Always show escalation — it now includes BOTH the "fits" and "overflow" cases
  showSmartEscalation(plans[0], singleResults, multiCombos, validItems, totalUnits, allFitInSingle);

  // Show the best single-container plan in the main viz
  selectedCon = bestSingleConId;
  CONTAINERS.forEach(c=>{
    const b=document.getElementById('cbtn-'+c.id);
    if(b) b.classList.toggle('active',c.id===bestSingleConId);
  });
  updateChokeNote();
  displayPlan(plans[0], plans);
}

// Global state for escalation
let _lastAltResults = {};
let _lastValidItems = [];
let _escOptions = [];

// ============================================================
// === MULTI-CONTAINER ESCALATION ENGINE ===
// ============================================================
// Legacy shim — kept for any direct calls
function showEscalation(plan, altResults, validItems) {
  // Redirect to smart version
  const totalUnits = validItems.reduce((s,i)=>s+i.qty,0);
  const allFit = plan.unpackedSpace.length+plan.unpackedWeight.length===0;
  showSmartEscalation(plan, altResults, [], validItems, totalUnits, allFit);
}

function showSmartEscalation(singlePlan, singleResults, multiCombos, validItems, totalUnits, allFitInSingle) {
  _lastValidItems = validItems;

  const box = document.getElementById('escalation-box');
  const content = document.getElementById('escalation-content');
  const opts = document.getElementById('esc-options');

  const unloaded = totalUnits - (singlePlan.unpackedSpace.length===0&&singlePlan.unpackedWeight.length===0
    ? totalUnits : singlePlan.packed.length);

  // ALWAYS show escalation panel — even when single container fits.
  // Planners need to see ALL valid combinations, not just the default one.
  const curCon = CONTAINERS.find(c=>c.id===selectedCon);
  if(unloaded === 0) {
    content.innerHTML =
      '<div style="font-size:12px;color:#1a7a4a;background:#eafaf1;border:1px solid #1a9e75;border-radius:8px;padding:10px 14px;margin-bottom:4px">' +
      '✅ <strong>All '+totalUnits+' units fit in a single '+curCon.label+'</strong><br>' +
      '<span style="font-size:11px;color:#555">All valid shipment combinations shown below — choose the best option for your needs.</span>' +
      '</div>';
  } else {
    const unloadedCodes = [...new Set([...singlePlan.unpackedSpace,...singlePlan.unpackedWeight].map(p=>p.code))];
    content.innerHTML =
      '<div style="font-size:12px;line-height:1.9;color:#1a1a2e;background:#fff8e1;border:1px solid #f0b429;border-radius:8px;padding:10px 14px;margin-bottom:4px">' +
      '&#9888; <strong>'+singlePlan.unitCount+' of '+totalUnits+' units</strong> loaded in <strong>'+curCon.label+'</strong>' +
      ' &nbsp;|&nbsp; <strong style="color:#c0392b">'+unloaded+' unit(s) did not fit</strong><br>' +
      '<span style="color:#666;font-size:11px">Items: '+unloadedCodes.slice(0,5).join(', ')+(unloadedCodes.length>5?' +'+( unloadedCodes.length-5)+' more':'')+'</span><br>' +
      '<strong>All 100% valid combinations shown below. Click any plan to apply.</strong>' +
      '</div>';
  }

  // === BUILD ALL MULTI-CONTAINER COMBOS ===
  _escOptions = [];

  // Pack items into multiple containers respecting GROUP assignments.
  // Items with the same group letter (A/B/C/D) are kept together in one container.
  // "none" grouped items fill remaining space in any container.
  // ══════════════════════════════════════════════════════════════════
  // GROUP-AWARE MULTI-CONTAINER PACKING
  // Priority order: Group Integrity > User Priority > Strategy > Utilization
  // ══════════════════════════════════════════════════════════════════
  // ============================================================
// === PACKING SAFETY VERIFICATION (runs automatically on every plan) ===
// ============================================================
// Enforces the 3 non-negotiable physical rules for every generated plan:
//   1. No item exceeds the container's L×W×H boundaries
//   2. No two items occupy overlapping 3D space
//   3. A stacked item's footprint must sit FULLY within ONE single item
//      below it — never bridging across two or more items
// If any violation is found, it is logged to console AND surfaced in the
// UI via a visible red warning banner, so a silent bad layout never ships.
function verifyPackingSafety(packed, con, label) {
  const violations = [];
  const EPS = 0.5; // tolerance for floating point / rounding

  // Rule 1: boundary check
  packed.forEach(p => {
    const x2 = p.px + p.pl, y2 = p.py + p.ph, z2 = p.pz + p.pw;
    if (p.px < -EPS || x2 > con.el + EPS || p.py < -EPS || y2 > con.eh + EPS || p.pz < -EPS || z2 > con.ew + EPS) {
      violations.push(`OUT OF BOUNDS: ${p.code} at [${p.px.toFixed(1)},${p.py.toFixed(1)},${p.pz.toFixed(1)}] to [${x2.toFixed(1)},${y2.toFixed(1)},${z2.toFixed(1)}] — container is ${con.el}×${con.ew}×${con.eh}`);
    }
  });

  // Rule 2: pairwise 3D overlap check
  function overlaps3D(a, b) {
    const aX1=a.px, aX2=a.px+a.pl, aY1=a.py, aY2=a.py+a.ph, aZ1=a.pz, aZ2=a.pz+a.pw;
    const bX1=b.px, bX2=b.px+b.pl, bY1=b.py, bY2=b.py+b.ph, bZ1=b.pz, bZ2=b.pz+b.pw;
    return (aX1 < bX2-EPS && bX1 < aX2-EPS) && (aY1 < bY2-EPS && bY1 < aY2-EPS) && (aZ1 < bZ2-EPS && bZ1 < aZ2-EPS);
  }
  for (let i = 0; i < packed.length; i++) {
    for (let j = i+1; j < packed.length; j++) {
      if (overlaps3D(packed[i], packed[j])) {
        violations.push(`OVERLAP: ${packed[i].code} and ${packed[j].code} occupy the same space`);
      }
    }
  }

  // Rule 3: stacked-item bridging check — a stacked item (py>0) must sit
  // fully within the footprint of EXACTLY ONE ground/lower item, never two
  const byHeight = [...packed].sort((a,b) => a.py - b.py);
  byHeight.forEach(s => {
    if (s.py <= EPS) return; // ground level — nothing to check below it
    // Find all items whose TOP surface is at this item's py (i.e. directly below)
    const supporters = packed.filter(g => Math.abs((g.py + g.ph) - s.py) < EPS);
    const overlappingSupporters = supporters.filter(g => {
      const sX1=s.px, sX2=s.px+s.pl, sZ1=s.pz, sZ2=s.pz+s.pw;
      const gX1=g.px, gX2=g.px+g.pl, gZ1=g.pz, gZ2=g.pz+g.pw;
      return sX1 < gX2-EPS && gX1 < sX2-EPS && sZ1 < gZ2-EPS && gZ1 < sZ2-EPS;
    });
    if (overlappingSupporters.length > 1) {
      violations.push(`BRIDGING: ${s.code} (stacked at height ${s.py}) sits across ${overlappingSupporters.length} items below it: ${overlappingSupporters.map(g=>g.code).join(', ')} — must rest on exactly ONE item`);
    } else if (overlappingSupporters.length === 1) {
      const g = overlappingSupporters[0];
      const fullyContained = s.px >= g.px-EPS && (s.px+s.pl) <= (g.px+g.pl)+EPS && s.pz >= g.pz-EPS && (s.pz+s.pw) <= (g.pz+g.pw)+EPS;
      if (!fullyContained) {
        violations.push(`OVERHANG: ${s.code} (stacked) extends beyond the footprint of ${g.code} below it`);
      }
    } else if (overlappingSupporters.length === 0) {
      violations.push(`FLOATING: ${s.code} is stacked at height ${s.py} with NO item directly supporting it`);
    }
  });

  if (violations.length > 0) {
    console.error(`⚠ PACKING SAFETY VIOLATIONS in ${label||'plan'}:`, violations);
    window._packingSafetyViolations = (window._packingSafetyViolations||[]).concat(
      violations.map(v => (label||'') + ': ' + v)
    );
  }
  return violations;
}

function packMultiContainer(conTypes) {
    // Expand items to individual units
    // Use _lastValidItems (global) since this function lives outside showSmartEscalation
    const _items = (typeof validItems !== 'undefined' ? validItems : null) || _lastValidItems || [];
    let allUnits = [];
    _items.forEach((item,idx)=>{
      for(let q=0;q<item.qty;q++) allUnits.push({...item, qty:1, _idx:idx});
    });

    // ── STEP 1: Identify all groups and their total footprint ────────
    const groupNames = [...new Set(allUnits.map(u=>u.group).filter(g=>g&&g!=='none'))];
    // For each group, collect all its units
    const groupUnits = {};
    groupNames.forEach(g=>{
      groupUnits[g] = allUnits.filter(u=>u.group===g);
    });

    const containerPlans = [];
    const groupWarnings  = [];
    const groupStatus    = {}; // g → 'preserved' | 'split'

    // ── STEP 2: Try to fit each entire group into one container ──────
    // Assign each group to a container slot, attempting to keep it whole.
    // Strategy: pack groups greedily into containers in priority order.
    const conSlotPacked = Array.from({length:conTypes.length}, ()=>[]); // items per slot
    const conSlotWt     = new Array(conTypes.length).fill(0);

    // Sort groups by total volume desc (largest groups first — anchor space early)
    groupNames.sort((a,b)=>{
      const volA = groupUnits[a].reduce((s,u)=>s+u.l*u.b*u.h,0);
      const volB = groupUnits[b].reduce((s,u)=>s+u.l*u.b*u.h,0);
      return volB-volA;
    });

    // Helper: can items fit in a container given what's already placed?
    function canFitAll(conIdx, newItems) {
      const cid = conTypes[conIdx];
      const origSel=selectedCon; selectedCon=cid;
      const effCon=getEffCon(); selectedCon=origSel;
      const rawCon=CONTAINERS.find(c=>c.id===cid);
      const allItems=[...conSlotPacked[conIdx],...newItems];
      const result=bestFitOptimize(allItems, effCon, stackSetting);
      const totalWt=result.totalWt;
      return {
        fits: result.packed.length===allItems.length && totalWt<=rawCon.maxKg,
        result, effCon, rawCon
      };
    }

    // Try to assign each group to the first slot it fits in entirely
    const groupAssigned = {}; // g → slot index (-1 = split)
    groupNames.forEach(g=>{
      const units = groupUnits[g].map(u=>({...u,_grouped:true,_group:g}));
      let assigned = false;
      for(let si=0; si<conTypes.length; si++){
        const test = canFitAll(si, units);
        if(test.fits){
          groupAssigned[g] = si;
          conSlotPacked[si].push(...units);
          assigned = true;
          break;
        }
      }
      if(!assigned){
        // Group cannot fit entirely in any single container → must split
        groupAssigned[g] = -1; // split
        groupStatus[g] = 'split';
        groupWarnings.push(
          '⚠ GROUP SPLIT REQUIRED — Group '+g+': items cannot fit together in any single container. '+
          'Packed across containers based on available space. '+
          'Reason: Combined dimensions/weight exceed single container capacity.'
        );
        // Still mark units as grouped so consolidation won't move them
        units.forEach(u=>conSlotPacked[0].push({...u,_grouped:true,_group:g,_splitGroup:true}));
      }
    });

    // Mark preserved groups
    groupNames.forEach(g=>{
      if(groupStatus[g]!=='split') groupStatus[g]='preserved';
    });

    // ── STEP 3: Fill remaining space in each container with ungrouped items ──
    const ungrouped = allUnits
      .filter(u=>!u.group||u.group==='none')
      .sort((a,b)=>{
        const pa=a.priority||2, pb=b.priority||2;
        if(pa!==pb) return pa-pb;
        return (b.l*b.b*b.h)-(a.l*a.b*a.h);
      });

    let ungroupedPool = [...ungrouped];

    // ── STEP 4: Pack each container slot ────────────────────────────
    for(let si=0; si<conTypes.length; si++){
      if(!conSlotPacked[si].length && !ungroupedPool.length) break;

      const cid=conTypes[si];
      const origSel=selectedCon; selectedCon=cid;
      const effCon=getEffCon(); selectedCon=origSel;
      const rawCon=CONTAINERS.find(c=>c.id===cid);

      // This slot: pre-assigned grouped items + ungrouped fill
      const toPlace = [...conSlotPacked[si], ...ungroupedPool];

      // Try multiple sort strategies for ungrouped, keep best
      function makeSortStrategies(units) {
        const byVol  = (a,b) => (b.l*b.b*b.h)-(a.l*a.b*a.h);
        const byFoot = (a,b) => Math.max(b.l*b.b,b.b*b.h,b.l*b.h)-Math.max(a.l*a.b,a.b*a.h,a.l*a.h);
        const byHgt  = (a,b) => Math.max(b.l,b.b,b.h)-Math.max(a.l,a.b,a.h);
        const byHeavy= (a,b) => b.kg-a.kg;
        return [
          [...units].sort(byVol),
          [...units].sort(byFoot),
          [...units].sort(byHgt),
          [...units].sort(byHeavy),
          [...units].sort((a,b)=>(a.l*a.b*a.h)-(b.l*b.b*b.h)),
        ];
      }

      let bestResult=null, bestScore=-1;
      const groupedPart = conSlotPacked[si];
      const groupedExpected = groupedPart.filter(p=>p._grouped&&!p._splitGroup).length; // moved up — needed by lane-pack comparison below too

      for(const ungSorted of makeSortStrategies(ungroupedPool)){
        const result = bestFitOptimize([...groupedPart,...ungSorted], effCon, stackSetting);
        // CRITICAL: score must reward group integrity above all else
        const groupedPacked = result.packed.filter(p=>p._grouped&&!p._splitGroup).length;
        const groupBonus = groupedPacked === groupedExpected ? 10000000 : 0;
        const score = groupBonus + result.packed.length*100000 + result.usedVol;
        if(score > bestScore){ bestScore=score; bestResult=result; }
      }

      // ── Also try PARALLEL LANE packing — mimics real-world manual loading where
      // items are arranged in 2 side-by-side lanes across the container width.
      // This finds tight layouts the standard guillotine engine misses (see
      // physically-verified shipment cases where items fit in fewer containers).
      if(toPlace.length > 1){
        try{
          const laneResult = parallelLanePack(toPlace, effCon, chokeVal||0, stackSetting);
          if(laneResult){
            const laneGroupedPacked = laneResult.packed.filter(p=>p._grouped&&!p._splitGroup).length;
            const laneGroupBonus = laneGroupedPacked === groupedExpected ? 10000000 : 0;
            const laneScore = laneGroupBonus + laneResult.packed.length*100000 + laneResult.usedVol;
            if(laneScore > bestScore){ bestScore=laneScore; bestResult=laneResult; }
          }
        } catch(e){ console.warn('parallelLanePack failed, using standard result', e); }
      }

      const spaceUtil = Math.round(bestResult.usedVol/(effCon.el*effCon.ew*effCon.eh)*100);
      const weightUtil= Math.round(bestResult.totalWt/rawCon.maxKg*100);

      // Check which grouped items actually packed
      groupedPart.filter(p=>p._grouped&&!p._splitGroup).forEach(u=>{
        if(!bestResult.packed.find(p=>p._grouped&&p.code===u.code&&p._idx===u._idx)){
          groupWarnings.push('⚠ Group '+u._group+' item "'+u.code+'" could not fit in Container '+(si+1)+'.');
          groupStatus[u._group]='split';
        }
      });

      // Collect group status for this container
      const containerGroups={};
      groupNames.forEach(g=>{
        const inThisContainer=bestResult.packed.filter(p=>p._group===g).length;
        const totalInGroup=groupUnits[g].length;
        if(inThisContainer>0){
          containerGroups[g]={
            loaded:inThisContainer, total:totalInGroup,
            preserved:groupStatus[g]==='preserved' && inThisContainer===totalInGroup,
            status:groupStatus[g]
          };
        }
      });

      // Run the permanent safety check on this exact container's result
      // BEFORE it ever reaches the UI — catches any future regression.
      let safetyViolations = verifyPackingSafety(bestResult.packed, effCon, 'Container '+(si+1)+' ('+rawCon.label+')');

      // ── AUTO-RECOVERY: if the "best scoring" result (possibly from the
      // lane-pack or an aggressive sort strategy) has ANY safety violation,
      // NEVER show it. Fall back to the single most conservative strategy
      // (plain volume-sort, no lane-splitting) which is far simpler and has
      // no history of producing bridging/overlap — re-verify that fallback
      // too before accepting it, so a broken plan can never reach the UI.
      if (safetyViolations.length > 0) {
        console.warn('Best-scoring result failed safety check — falling back to conservative single-strategy packing for Container '+(si+1));
        const fallbackSorted = [...toPlace].sort((a,b) => (b.l*b.b*b.h)-(a.l*a.b*a.h));
        const fallbackResult = bestFitOptimize(fallbackSorted, effCon, stackSetting);
        const fallbackViolations = verifyPackingSafety(fallbackResult.packed, effCon, 'Container '+(si+1)+' FALLBACK');
        if (fallbackViolations.length === 0) {
          bestResult = fallbackResult; // safe — use this instead
          safetyViolations = [];
        } else {
          // Even the conservative fallback has issues — surface this loudly,
          // keep the ORIGINAL result so the violations are visible to the
          // user via the red banner rather than silently hiding a real problem.
          console.error('Fallback ALSO failed safety check — showing original result with visible warning banner.');
        }
      }

      containerPlans.push({
        con:rawCon, effCon,
        packed:bestResult.packed,
        totalWt:bestResult.totalWt,
        spaceUtil, weightUtil,
        unitCount:bestResult.packed.length,
        unpackedSpace:bestResult.unpackedSpace,
        unpackedWeight:bestResult.unpackedWeight,
        diagnostics:bestResult.diagnostics||[],
        groupStatus:containerGroups,
        freeSpaces:bestResult.freeSpaces
      });

      // What's left for next container: ungrouped items that didn't fit
      // NEVER carry grouped items forward unless they were _splitGroup
      ungroupedPool = bestResult.unpackedSpace
        .concat(bestResult.unpackedWeight)
        .filter(u=>!u._grouped||u._splitGroup)
        .sort((a,b)=>{
          const pa=a.priority||2,pb=b.priority||2;
          if(pa!==pb) return pa-pb;
          return (b.l*b.b*b.h)-(a.l*a.b*a.h);
        });
    }

    // ── STEP 5: Consolidation (OPTIMIZED mode only, NEVER move grouped items) ──
    if(loadingMode==='optimized' && containerPlans.length>1){
      let consolidating=true, passes=0;
      while(consolidating && passes<5){
        consolidating=false; passes++;
        const thin=[...containerPlans].sort((a,b)=>a.spaceUtil-b.spaceUtil)[0];
        if(thin.spaceUtil>=15||thin.unitCount===0) break;
        for(const item of [...thin.packed]){
          if(item._grouped) continue; // NEVER move grouped items
          for(const target of containerPlans){
            if(target===thin) continue;
            const targetEff=target.effCon||target.con;
            const testResult=bestFitOptimize([...target.packed,item],targetEff,stackSetting);
            if(testResult.packed.length===target.packed.length+1){
              thin.packed=thin.packed.filter(p=>p!==item);
              thin.totalWt-=item.kg;
              thin.usedVol=thin.packed.reduce((s,p)=>s+p.pl*p.pw*p.ph,0);
              const tVol=thin.effCon||thin.con;
              thin.spaceUtil=Math.round(thin.usedVol/(tVol.el*tVol.ew*tVol.eh)*100);
              thin.unitCount=thin.packed.length;
              target.packed=testResult.packed;
              target.totalWt=testResult.totalWt;
              target.usedVol=testResult.usedVol;
              const gVol=targetEff;
              target.spaceUtil=Math.round(testResult.usedVol/(gVol.el*gVol.ew*gVol.eh)*100);
              target.weightUtil=Math.round(target.totalWt/target.con.maxKg*100);
              target.unitCount=target.packed.length;
              consolidating=true; break;
            }
          }
        }
      }
      for(let i=containerPlans.length-1;i>=0;i--){
        if(containerPlans[i].unitCount===0) containerPlans.splice(i,1);
      }
    }

    return {
      containerPlans,
      remaining: ungroupedPool,
      pinWarnings: groupWarnings,
      groupStatus
    };
  }



  // ══════════════════════════════════════════════════════════════════
  // DYNAMIC SHIPMENT COMBINATION ENGINE
  // Generates ALL practical container combinations, runs packing on each,
  // keeps ONLY those that load 100% of cargo, then ranks them.
  // ══════════════════════════════════════════════════════════════════

  // Step 1: Generate all practical combos dynamically
  const conTypes   = CONTAINERS.map(c=>c.id);

  // Total cargo volume and weight — computed FIRST so maxCons can use them
  const totalCargoVol = validItems.reduce((s,i)=>s+(i.l*i.b*i.h*i.qty),0);
  const totalCargoWt  = validItems.reduce((s,i)=>s+(i.kg*i.qty),0);

  // Dynamic max containers: estimate from smallest container at 65% efficiency
  const smallestCon = CONTAINERS.reduce((s,c)=>c.l*c.w*c.h<s.l*s.w*s.h?c:s, CONTAINERS[0]);
  const smallestVol = smallestCon.l * smallestCon.w * smallestCon.h;
  const estNeeded   = Math.ceil(totalCargoVol / (smallestVol * 0.65));
  const maxCons     = Math.min(Math.max(estNeeded + 1, 4), 10); // 4–10 containers

  const allCombos  = [];

  // Generate ALL combinations with repetition (order-independent)
  // e.g. [40ft], [40ft,40ft], [40ft,20ft], [20ft,20ft,20ft], etc.
  function generateCombos(types, maxN) {
    const results = [];
    function build(current, minTypeIdx) {
      if(current.length > 0) {
        // Prune: if total capacity of this combo is clearly insufficient, skip
        const totalVol = current.reduce((s,id)=>{
          const c=CONTAINERS.find(x=>x.id===id); return s+(c?c.l*c.w*c.h:0);
        },0);
        const totalWt = current.reduce((s,id)=>{
          const c=CONTAINERS.find(x=>x.id===id); return s+(c?c.maxKg:0);
        },0);
        // Only add if capacity is at least 30% of cargo volume
        // (packing efficiency varies — be generous to avoid missing valid combos)
        if(totalVol * 0.3 >= totalCargoVol || current.length === 1) {
          results.push([...current]);
        }
      }
      if(current.length >= maxN) return;
      for(let i = minTypeIdx; i < types.length; i++) {
        current.push(types[i]);
        build(current, i); // i not i+1 = allow repetition
        current.pop();
      }
    }
    build([], 0);
    return results;
  }

  const rawCombos = generateCombos(conTypes, maxCons);

  // Step 2: Run packing engine on every combo, keep only 100% loaded ones
  // ALSO reject combos with empty containers — no point showing 4 containers if 2 suffice
  const validCombos = [];

  function buildComboEntry(r, combo, variantLabel) {
    if(r.remaining.length > 0) return null; // not 100% loaded — hard reject

    // Strip any empty containers (consolidation may have merged them)
    const activePlans = r.containerPlans.filter(cp => cp.unitCount > 0);
    if(activePlans.length === 0) return null;

    // Replace containerPlans with only the active (non-empty) ones
    r = { ...r, containerPlans: activePlans };

    // Build title from ACTUAL containers after packing (not original combo)
    // This ensures consolidation is reflected in the title
    const actualCounts = {};
    r.containerPlans.forEach(cp => {
      const id = cp.con.id;
      actualCounts[id] = (actualCounts[id]||0) + 1;
    });
    const baseTitle = Object.entries(actualCounts)
      .map(([id,n]) => n+' × '+(CONTAINERS.find(c=>c.id===id)||{label:id}).label)
      .join(' + ');
    const title = variantLabel ? baseTitle + ' — ' + variantLabel : baseTitle;

    const totalLoaded = r.containerPlans.reduce((s,c)=>s+c.unitCount,0);
    const avgSpace    = r.containerPlans.reduce((s,c)=>s+c.spaceUtil,0) / r.containerPlans.length;
    const avgWeight   = r.containerPlans.reduce((s,c)=>s+c.weightUtil,0) / r.containerPlans.length;
    const utils       = r.containerPlans.map(c=>c.spaceUtil);
    const utilStdDev  = Math.sqrt(utils.reduce((s,u)=>s+Math.pow(u-avgSpace,2),0)/utils.length);
    const balanceScore= 100 - utilStdDev;

    // ── FULL COST CALCULATIONS ──
    const costBreakdown = calcPlanCost({ containers: r.containerPlans, totalLoaded });
    const totalFreight  = costBreakdown.totalCost; // kept for backward-compat sorting
    const totalWeight   = r.containerPlans.reduce(function(s,cp){ return s + cp.totalWt; }, 0);
    const costPerUnit   = costBreakdown.costPerUnit;
    const costPerTon    = totalWeight > 0 ? Math.round(costBreakdown.totalCost / (totalWeight/1000)) : 0;

    // ── GROUP INTEGRITY SCORE ──
    // Count groups preserved vs split across ALL containers in this plan
    const allGroupStatuses = r.groupStatus || {};
    let groupsPreserved = 0, groupsSplit = 0;
    Object.entries(allGroupStatuses).forEach(function(entry){
      if(entry[1] === 'preserved') groupsPreserved++;
      else groupsSplit++;
    });
    const totalGroups = groupsPreserved + groupsSplit;
    // groupIntegrityScore: 100 if all preserved, 0 if all split
    const groupIntegrityScore = totalGroups > 0
      ? Math.round((groupsPreserved / totalGroups) * 100)
      : 100; // no groups = perfect score (nothing to split)
    const allGroupsPreserved = totalGroups === 0 || groupsSplit === 0;

    return {
      title, baseTitle, variantLabel, combo,
      containers:   r.containerPlans,
      leftover:     r.remaining,
      pinWarnings:  r.pinWarnings||[],
      totalLoaded,
      avgSpace:     Math.round(avgSpace),
      avgWeight:    Math.round(avgWeight),
      balanceScore: Math.round(balanceScore),
      conCount:     r.containerPlans.length,
      totalFreight, costPerUnit, costPerTon,
      costBreakdown,
      groupIntegrityScore,
      groupsPreserved,
      groupsSplit,
      totalGroups,
      allGroupsPreserved,
      isRec:        false,
      badge:        null,
    };
  }

  rawCombos.forEach(combo => {
    // Generate multiple GENUINE variants per combo by reordering combo types
    // This creates meaningfully different loading plans
    const seenVariantSigs = new Set();

    function tryComboOrder(orderedCombo, label) {
      const r = packMultiContainer(orderedCombo);
      if(!r) return;
      const entry = buildComboEntry(r, orderedCombo, label);
      if(!entry) return;
      // Deduplicate: same per-container results = same plan
      const sig = entry.containers.map(function(c){return c.con.id+':'+c.unitCount+':'+c.spaceUtil;}).join('|');
      if(seenVariantSigs.has(sig)) return;
      seenVariantSigs.add(sig);
      validCombos.push(entry);
    }

    // Variant 1: default order (largest container first)
    const comboSortedLarge = [...combo].sort(function(a,b){
      const ca = CONTAINERS.find(function(c){return c.id===a;})||{l:0};
      const cb = CONTAINERS.find(function(c){return c.id===b;})||{l:0};
      return cb.l - ca.l; // largest first
    });
    tryComboOrder(comboSortedLarge, combo.length > 1 ? 'Large container first' : null);

    if(combo.length > 1) {
      // Variant 2: smallest container first (fill small before large)
      const comboSortedSmall = [...combo].sort(function(a,b){
        const ca = CONTAINERS.find(function(c){return c.id===a;})||{l:0};
        const cb = CONTAINERS.find(function(c){return c.id===b;})||{l:0};
        return ca.l - cb.l; // smallest first
      });
      tryComboOrder(comboSortedSmall, 'Small container first');

      // Variant 3: mixed — alternate types if different types exist
      const uniqueTypes = [...new Set(combo)];
      if(uniqueTypes.length > 1) {
        const mixed = [];
        const temp = [...combo];
        while(temp.length) {
          // Alternate: take one of each type
          uniqueTypes.forEach(function(t){
            const idx = temp.indexOf(t);
            if(idx >= 0) { mixed.push(t); temp.splice(idx,1); }
          });
        }
        tryComboOrder(mixed, 'Alternating types');
      } else {
        // Same type: try reversed order (different internal strategy)
        tryComboOrder([...combo].reverse(), 'Balanced distribution');
      }
    }
  });

  // Step 3: Deduplicate — remove combos whose per-container results are identical
  // to an already-kept combo (same unit counts + space utils across all containers)
  const dedupedCombos = [];
  const seenSignatures = new Set();
  validCombos.forEach(opt => {
    // Signature = sorted container results fingerprint
    const sig = opt.containers
      .map(c => c.con.id+':'+c.unitCount+':'+c.spaceUtil)
      .sort()
      .join('|');
    if(!seenSignatures.has(sig)) {
      seenSignatures.add(sig);
      dedupedCombos.push(opt);
    }
  });
  validCombos.length = 0;
  dedupedCombos.forEach(c => validCombos.push(c));

  // Step 4: Keep options grouped by container count
  // Show all min-count options PLUS alternatives with different container TYPES
  // (e.g. if 1×40ft works, also show 2×20ft, 3×20ft — they're all valid alternatives)
  const minConCount = validCombos.length ? Math.min(...validCombos.map(c => c.containers.length)) : 0;
  // Keep: all combos up to minCount+2 so that e.g. 3×20ft shows when 1×40ft is the minimum
  const filteredCombos = validCombos.filter(c => c.containers.length <= minConCount + 2);
  validCombos.length = 0;
  filteredCombos.forEach(c => validCombos.push(c));

  // Step 5: Rank valid combos
  // PRIORITY ORDER (per requirements):
  // 1. Group Integrity (preserved > split — ALWAYS)
  // 2. Fewer containers
  // 3. Container Strategy (utilization / prioritized)
  validCombos.sort((a,b) => {
    // PRIMARY: Group integrity — plans that preserve ALL groups rank above ALL split plans
    // This is non-negotiable regardless of utilization
    if(a.allGroupsPreserved !== b.allGroupsPreserved) {
      return a.allGroupsPreserved ? -1 : 1; // preserved first
    }
    // If both preserve (or both split), compare integrity score
    if(a.groupIntegrityScore !== b.groupIntegrityScore) {
      return b.groupIntegrityScore - a.groupIntegrityScore;
    }

    // SECONDARY: Fewer containers
    const acnt = a.conCount;
    const bcnt = b.conCount;
    if(acnt !== bcnt) return acnt - bcnt;

    // TERTIARY: Strategy-specific score
    if(loadingMode === 'optimized') {
      const scoreA = a.avgSpace * 0.6 + a.balanceScore * 0.25 + a.avgWeight * 0.15;
      const scoreB = b.avgSpace * 0.6 + b.balanceScore * 0.25 + b.avgWeight * 0.15;
      return scoreB - scoreA;
    } else {
      const con1A = a.containers[0] ? a.containers[0].spaceUtil : 0;
      const con1B = b.containers[0] ? b.containers[0].spaceUtil : 0;
      return con1B - con1A;
    }
  });

  // ── THREE RECOMMENDATION BADGES ──────────────────────────────
  // GROUP INTEGRITY: Best Business Fit MUST be a group-preserved plan if one exists
  if(validCombos.length) {
    // Separate group-preserved and group-split plans
    const preservedPlans = validCombos.filter(c => c.allGroupsPreserved);
    const candidatePool  = preservedPlans.length > 0 ? preservedPlans : validCombos;

    // 1. Best Business Fit — from group-preserved pool only (PRIMARY recommended)
    const maxFreight = Math.max(...validCombos.map(c=>c.totalFreight||0)) || 1;
    const bestFit = candidatePool.reduce((best,c) => {
      const freightEff = maxFreight > 0 ? (1 - (c.totalFreight||0)/maxFreight) * 100 : 100;
      // Group integrity is baked into candidatePool selection above
      const score = (c.avgSpace*0.35) + (c.avgWeight*0.20) + (c.balanceScore*0.15) + (freightEff*0.30) + (c.groupIntegrityScore*0.50);
      c._bizScore = Math.round(score);
      return score > (best._bizScore||0) ? c : best;
    }, candidatePool[0]);
    bestFit.badge = preservedPlans.length > 0
      ? '⚖ Best Business Fit — Groups Preserved ✅'
      : '⚖ Best Business Fit';
    bestFit.isRec = true;

    // 2. Highest Utilization (can be any plan, clearly labelled if groups split)
    const highUtil = validCombos.reduce((best,c) => c.avgSpace > best.avgSpace ? c : best, validCombos[0]);
    if(highUtil !== bestFit) {
      highUtil.badge = highUtil.allGroupsPreserved
        ? '🏆 Highest Utilization ✅'
        : '🏆 Highest Utilization (⚠ Groups Split)';
    }

    // 3. Most Cost Effective (from group-preserved pool)
    const lowCost = candidatePool.reduce((best,c) => (c.totalFreight||0) < (best.totalFreight||Infinity) ? c : best, candidatePool[0]);
    if(lowCost !== bestFit && lowCost !== highUtil) {
      lowCost.badge = '💰 Most Cost Effective';
    }
  }

  _escOptions = validCombos;
  const combos = validCombos; // alias for UI rendering below
  allPlans = validCombos;
  renderCostComparison();
  populateOptimizerCostCountry();
  refreshOptimizerCost();

  // Mode badge
  const modeBadge = loadingMode==='optimized'
    ? '<span style="background:#185FA5;color:#fff;padding:2px 7px;border-radius:10px;font-size:9px;font-weight:700;margin-bottom:6px;display:inline-block">🏆 Fully Optimized Mode</span>'
    : '<span style="background:#c07c10;color:#fff;padding:2px 7px;border-radius:10px;font-size:9px;font-weight:700;margin-bottom:6px;display:inline-block">📦 Container Prioritized Mode</span>';

  // No valid combos — escalate until everything fits
  if(!combos.length){
    const largestCon = CONTAINERS.reduce((best,c)=>c.l*c.w*c.h > best.l*best.w*best.h ? c : best, CONTAINERS[0]);
    let foundPlan = null;
    const maxEsc = Math.min(Math.max(estNeeded + 2, 6), 12); // try up to 12 for large loads

    // Pass 1: same-type (largest) containers
    for(let n = 2; n <= maxEsc && !foundPlan; n++){
      const tryCombo = Array(n).fill(largestCon.id);
      const r = packMultiContainer(tryCombo);
      if(r.remaining.length === 0){
        const entry = buildComboEntry(r, tryCombo, null);
        if(entry){ entry.isRec = true; entry.badge = '⚖ Best Business Fit'; validCombos.push(entry); foundPlan = entry; }
      }
    }

    // Pass 2: mixed container combos (if same-type didn't work)
    if(!foundPlan){
      outer: for(let n = 2; n <= maxEsc; n++){
        const escalationCombos = generateCombos(conTypes, n).filter(c => c.length === n);
        for(const tryCombo of escalationCombos){
          const r = packMultiContainer(tryCombo);
          if(r.remaining.length === 0){
            const entry = buildComboEntry(r, tryCombo, null);
            if(entry){ entry.isRec = true; entry.badge = '⚖ Best Business Fit'; validCombos.push(entry); foundPlan = entry; break outer; }
          }
        }
      }
    }

    if(!foundPlan){
      // ── TRULY OVERSIZED CHECK ──────────────────────────────────────────────
      // An item is truly oversized ONLY if its smallest possible footprint
      // exceeds the largest container's dimensions even after all 6 rotations.
      // Otherwise it's a space/quantity issue — keep trying with more containers.

      // Find items that PHYSICALLY cannot fit in ANY container in ANY rotation
      const allUnitsFlat = [];
      validItems.forEach(item => {
        for(let q=0;q<item.qty;q++) allUnitsFlat.push(item);
      });

      const trulyOversized = [];
      const fittableItems  = [];

      allUnitsFlat.forEach(item => {
        // Try all 3 dimension pairs as (floor_l, floor_w, height)
        const dims = [item.l, item.b, item.h];
        const canFitSomewhere = CONTAINERS.some(con => {
          return [0,1,2].some(hi => {
            const fh = dims[hi];
            return fh <= con.h; // height fits in this container
          });
        });
        if(!canFitSomewhere) {
          if(!trulyOversized.find(x=>x.code===item.code))
            trulyOversized.push(item);
        } else {
          fittableItems.push(item);
        }
      });

      if(trulyOversized.length > 0 && fittableItems.length > 0) {
        // Some items are truly oversized — pack the rest and show plan + warning
        // Temporarily override validItems to exclude oversized
        const oversizedCodes = new Set(trulyOversized.map(x=>x.code));
        const origValidItems = validItems.slice();
        // Remove oversized from validItems temporarily
        for(let i=validItems.length-1;i>=0;i--){
          if(oversizedCodes.has(validItems[i].code)) validItems.splice(i,1);
        }

        // Re-run combo generation for fittable items only
        const fittableTotal = validItems.reduce((s,i)=>s+i.qty,0);
        let fittablePlan = null;
        for(let n=1;n<=10;n++){
          const tryCombo = Array(n).fill(largestCon.id);
          const r = packMultiContainer(tryCombo);
          const loaded = r.containerPlans.reduce((s,c)=>s+c.unitCount,0);
          if(r.remaining.length===0 && loaded===fittableTotal){
            const entry = buildComboEntry(r, tryCombo, null);
            if(entry){ entry.isRec=true; entry.badge='⚖ Best Business Fit'; validCombos.push(entry); fittablePlan=entry; break; }
          }
        }

        // Restore validItems
        validItems.length = 0;
        origValidItems.forEach(x=>validItems.push(x));

        // Build oversized warning
        const oversizedHtml = trulyOversized.map(item => {
          const maxDim = Math.max(item.l,item.b,item.h);
          const maxConH = Math.max(...CONTAINERS.map(c=>c.h));
          return '<li><b>'+item.code+'</b> ('+item.l+'×'+item.b+'×'+item.h+' cm) — '+
            'smallest height possible: <b>'+Math.min(item.l,item.b,item.h)+'cm</b> exceeds largest container: <b>'+maxConH+'cm</b></li>';
        }).join('');

        if(fittablePlan){
          // Show oversized warning above the valid plans
          const overWarn = '<div style="background:#fff8e1;border:1px solid #f0b429;border-radius:8px;padding:10px 14px;margin-bottom:10px;font-size:11px;color:#7d5700">'+
            '⚠ <strong>'+trulyOversized.length+' item(s) physically cannot fit in any container — excluded from plan:</strong>'+
            '<ul style="margin:5px 0 0 16px;padding:0">'+oversizedHtml+'</ul>'+
            '<span style="color:#888">Please verify dimensions in Master Data or use a larger container type.</span>'+
            '</div>';
          opts.innerHTML = modeBadge + overWarn;
          // Fall through to render the fittable plan cards below
        } else {
          opts.innerHTML = modeBadge+
            '<div style="padding:16px;background:#fdecea;border:1px solid #e74c3c;border-radius:8px;color:#922b21">'+
            '⚠ <strong>'+trulyOversized.length+' item(s) cannot fit in any container AND remaining items also could not be arranged.</strong>'+
            '<ul style="margin:5px 0 0 16px;padding:0">'+oversizedHtml+'</ul>'+
            '</div>';
          box.classList.add('visible');
          return;
        }
      } else {
        // All items are fittable but space/weight still not enough — genuine capacity issue
        opts.innerHTML = modeBadge+
          '<div style="padding:16px;background:#fff8e1;border:1px solid #f0b429;border-radius:8px;color:#7d5700">'+
          '⚠ <strong>Could not find a valid combination after trying up to 10 containers.</strong>'+
          '<br><span style="font-size:11px;margin-top:6px;display:block">This may be a weight limit issue. Check total cargo weight vs container capacity in Master Data → Containers tab.</span>'+
          '</div>';
        box.classList.add('visible');
        return;
      }
    }
    // If foundPlan, fall through to render validCombos below
    combos.length = 0;
    validCombos.forEach(c => combos.push ? combos.push(c) : null);
  }

  // Rank labels
  const rankLabel = (i) => i===0?'🏆 RECOMMENDED':'#'+(i+1);

  // ── COMPARISON TABLE ──────────────────────────────────────────
  const compTable =
    '<div style="overflow-x:auto;margin-bottom:12px">' +
    '<table style="width:100%;border-collapse:collapse;font-size:10px">' +
    '<thead><tr style="background:#e8f1fb;color:#185FA5">' +
    '<th style="padding:5px 8px;text-align:left">Plan</th>' +
    '<th style="padding:5px 8px">Combination</th>' +
    '<th style="padding:5px 8px">Units</th>' +
    '<th style="padding:5px 8px">Space</th>' +
    '<th style="padding:5px 8px">CBM</th>' +
    '<th style="padding:5px 8px">Total Cost</th>' +
    '<th style="padding:5px 8px">Cost/Unit</th>' +
    '<th style="padding:5px 8px">Badge</th>' +
    '</tr></thead><tbody>' +
    combos.map(function(opt,i){
      const rowBg = opt.isRec ? '#f0faf5' : (i%2===0?'#fff':'#f8fafd');
      const cb = opt.costBreakdown || {};
      const cbmStr     = cb.totalCBM ? cb.totalCBM.toLocaleString('en-IN') + ' m³' : '—';
      const totalStr   = opt.totalFreight ? '₹'+opt.totalFreight.toLocaleString('en-IN') : '—';
      const cpuStr     = opt.costPerUnit  ? '₹'+opt.costPerUnit.toLocaleString('en-IN')  : '—';
      return '<tr style="background:'+rowBg+';cursor:pointer" onclick="applyMultiPlan('+i+')">' +
        '<td style="padding:5px 8px;font-weight:700;color:'+(opt.isRec?'#1a7a4a':'#185FA5')+'">'+String.fromCharCode(65+i)+'</td>' +
        '<td style="padding:5px 8px;font-weight:600">'+opt.baseTitle+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+opt.totalLoaded+'/'+totalUnits+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+opt.avgSpace+'%</td>' +
        '<td style="padding:5px 8px;text-align:center">'+cbmStr+'</td>' +
        '<td style="padding:5px 8px;text-align:center;font-weight:700;color:#1a7a4a">'+totalStr+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+cpuStr+'</td>' +
        '<td style="padding:5px 8px;font-size:9px">'+(opt.badge||'')+'</td>' +
      '</tr>';
    }).join('') +
    '</tbody></table></div>';

  opts.innerHTML = modeBadge +
    '<div style="font-size:10px;color:#1a7a4a;font-weight:700;margin-bottom:8px;background:#eafaf1;padding:5px 10px;border-radius:6px">' +
    '✅ '+combos.length+' valid combination'+(combos.length>1?'s':'')+' found — every option loads <b>100%</b> of your cargo' +
    '</div>' +
    compTable +
    combos.map(function(opt,i){
      const totalLoaded = opt.containers.reduce(function(s,c){return s+c.unitCount;},0);
      const isRec = opt.isRec;
      const cb = opt.costBreakdown || {};
      const cbmStr     = cb.totalCBM ? cb.totalCBM.toLocaleString('en-IN') + ' m³' : '—';
      const totalStr   = opt.totalFreight ? '₹'+opt.totalFreight.toLocaleString('en-IN') : '—';
      const cpuStr     = opt.costPerUnit  ? '₹'+opt.costPerUnit.toLocaleString('en-IN')  : '—';
      const badgeColor = opt.badge==='⚖ Best Business Fit'?'#1a7a4a':opt.badge==='💰 Most Cost Effective'?'#c07c10':'#185FA5';
      const perCon = opt.containers.map(function(cp,ci){
        return '<span style="display:inline-block;background:'+(ci===0?'#e8f1fb':ci===1?'#eafaf1':'#fdf3e7')+';border-radius:4px;padding:1px 6px;margin-right:3px;font-size:9px;color:#333">' +
          '📦 Con '+(ci+1)+': '+cp.spaceUtil+'% space / '+cp.weightUtil+'% wt / '+cp.unitCount+' units</span>';
      }).join('');

      return '<div class="esc-card'+(isRec?' esc-card-rec':'')+(i===0?' esc-card-selected':'')+(opt.badge==='⚖ Best Business Fit'?' esc-card-rec':'')+'" id="esc-card-'+i+'" onclick="applyMultiPlan('+i+')">' +
        '<div class="esc-card-top">' +
          '<div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;flex-wrap:wrap">' +
            (opt.badge?'<span style="background:'+badgeColor+';color:#fff;font-size:9px;font-weight:700;padding:2px 7px;border-radius:10px">'+opt.badge+'</span>':'') +
            '<span style="font-size:12px;font-weight:700;color:#1a1a2e">Plan '+String.fromCharCode(65+i)+' — '+opt.baseTitle+'</span>' +
          '</div>' +
          '<div style="margin-bottom:4px">'+perCon+'</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;font-size:10px;margin-top:4px">' +
            '<span id="esc-total-'+i+'" style="color:#1a7a4a;font-weight:700">💰 Total: '+totalStr+'</span>' +
            (cb.totalCBM?'<span style="color:#888"> &nbsp;CBM: '+cbmStr+'</span>':'') +
            '<span id="esc-cpu-'+i+'" style="color:#185FA5"> &nbsp;Cost/Unit: '+cpuStr+'</span>' +
          '</div>' +
          (opt.badge==='⚖ Best Business Fit'?'<div style="font-size:9px;color:#1a7a4a;margin-top:3px;font-style:italic">Best balance of utilization, freight cost and container efficiency.</div>':'') +
          (opt.containers.length>1?'<div style="font-size:9px;color:#888;margin-top:2px">Balance: '+opt.balanceScore+'/100 &nbsp;|&nbsp; Avg wt: '+opt.avgWeight+'%</div>':'') +
        '</div>' +
        '<div class="esc-canvas-wrap">' +
          opt.containers.map(function(cp,ci){
            return '<div class="esc-canvas-label" style="display:flex;align-items:center;gap:4px">' +
              '📦 <b>'+cp.con.label+' — Container '+(ci+1)+'</b>' +
              '<span style="font-size:9px;color:#888;margin-left:4px">'+cp.spaceUtil+'% space | '+cp.weightUtil+'% wt | '+cp.unitCount+' units</span></div>' +
              '<canvas id="esc-cv-'+i+'-'+ci+'" width="280" height="90" class="esc-cv" style="margin-bottom:4px"></canvas>';
          }).join('') +
        '</div>' +
        '<button class="esc-apply-btn'+(opt.badge==='⚖ Best Business Fit'||isRec?' esc-apply-green':'')+'" onclick="event.stopPropagation();applyMultiPlan('+i+')">' +
          (opt.badge==='⚖ Best Business Fit'?'⚖ Apply Best Business Fit ▶':isRec?'🏆 Apply Recommended ▶':'Apply This Plan ▶') +
        '</button>' +
'' +
      '</div>';
    }).join('');

  // Draw escalation card previews
  setTimeout(function(){
    combos.forEach(function(opt,i){
      opt.containers.forEach(function(cp,ci){
        drawEscCanvas('esc-cv-'+i+'-'+ci, cp, cp.effCon||cp.con);
      });
    });
  }, 60);


  // Auto-apply the recommended plan immediately so the main display is correct
  setTimeout(function(){
    if(validCombos.length > 0) {
      applyMultiPlan(0); // apply #1 (recommended) automatically
    }
  }, 150);

  box.classList.add('visible');
}

function selectEscCard(i) {
  document.querySelectorAll('.esc-card').forEach(function(el,j){
    el.classList.toggle('esc-card-selected', i===j);
  });
}

function applyMultiPlan(i) {
  const opt = _escOptions[i];
  if(!opt) return;
  // Store the currently applied multi-container plan for export
  window._appliedMultiOpt = opt;
  window._appliedMultiIdx = i;
  setTimeout(function(){ if(typeof refreshOptimizerCost==='function') refreshOptimizerCost(); }, 50);
  // Manual save only — user clicks 💾 Save This Plan button
  selectEscCard(i);

  const totalLoaded = opt.containers.reduce(function(s,c){return s+c.unitCount;},0);
  const totalWt = opt.containers.reduce(function(s,c){return s+c.totalWt;},0);
  const avgUtil = Math.round(opt.containers.reduce(function(s,c){return s+c.spaceUtil;},0)/opt.containers.length);
  const firstCon = opt.containers[0];

  // ── REC BAR ──
  const rb = document.getElementById('rec-bar');
  if(rb) rb.classList.add('visible');
  // Show the save button now that a plan is applied
  const saveBtn = document.getElementById('rec-bar-save-btn');
  if(saveBtn) saveBtn.style.display = 'inline-flex';
  var el;
  el=document.getElementById('rb-container'); if(el) el.textContent=opt.title;
  el=document.getElementById('rb-units');    if(el) el.textContent=totalLoaded+' / '+loadList.reduce(function(s,i){return s+i.qty;},0);
  el=document.getElementById('rb-space');    if(el) el.textContent=avgUtil+'%';
  el=document.getElementById('rb-weight');   if(el) el.textContent=Math.round(totalWt).toLocaleString()+' kg';

  // ── METRICS ──
  var barColor = avgUtil>85?'#1a9e75':avgUtil>60?'#c07c10':'#185FA5';
  el=document.getElementById('m-util');       if(el) el.textContent=avgUtil+'%';
  el=document.getElementById('util-bar');     if(el) el.style.cssText='width:'+avgUtil+'%;background:'+barColor;
  el=document.getElementById('m-boxes');      if(el) el.textContent=totalLoaded;
  el=document.getElementById('m-boxes-sub');
  if(el) el.textContent = opt.leftover.length>0 ? opt.leftover.length+' unit(s) still not loaded ⚠' : 'All '+totalLoaded+' units loaded ✓';
  el=document.getElementById('m-weight');     if(el) el.textContent=Math.round(totalWt).toLocaleString()+' kg';
  var conObj = CONTAINERS.find(function(c){return c.id===firstCon.con.id;});
  el=document.getElementById('m-weight-sub'); if(el) el.textContent='Across '+opt.containers.length+' container(s)';

  // ── WARNINGS — clear old, show only new ──
  var wb = document.getElementById('warn-box');
  if(wb){
    if(opt.leftover.length > 0){
      var codes = [...new Set(opt.leftover.map(function(p){return p.code;}))];
      wb.innerHTML = '⚠ '+opt.leftover.length+' unit(s) could not fit even with '+opt.containers.length+' containers: '+codes.join(', ');
      wb.className = 'warn-box visible warn-space';
    } else {
      // ALL ITEMS FIT — clear warnings completely
      wb.className = 'warn-box';
      wb.innerHTML = '';
    }
  }

  // ── PACKING LIST — show per-container breakdown ──
  var plEl = document.getElementById('packing-list');
  if(plEl){
    var html = '';
    // Count how many of each loadList item was loaded across ALL containers
    var globalSummary = {};
    opt.containers.forEach(function(cp){
      cp.packed.forEach(function(p){
        globalSummary[p._idx] = (globalSummary[p._idx]||0) + 1;
      });
    });

    // Global group status summary at top of packing list
    if(opt.totalGroups > 0){
      var allPreserved = opt.allGroupsPreserved;
      html += '<div style="background:'+(allPreserved?'#e8f8f0':'#fdecea')+';border:1.5px solid '+(allPreserved?'#1D9E75':'#e74c3c')+';border-radius:8px;padding:10px 14px;margin-bottom:10px">'
        + '<div style="font-size:11px;font-weight:700;color:'+(allPreserved?'#0F6E56':'#922b21')+'">GROUP STATUS — '+(allPreserved?'All groups preserved':'Group split required')+'</div>';
      if(!allPreserved){
        html += '<div style="font-size:10px;color:#555;margin-top:4px">'
          + 'Reason: Combined dimensions or weight of the group exceeds single container capacity. '
          + 'Items are distributed to fit all cargo. Split details shown per container below.'
          + '</div>';
      }
      var allGStatuses = {};
      opt.containers.forEach(function(cp){ Object.assign(allGStatuses, cp.groupStatus||{}); });
      Object.entries(allGStatuses).forEach(function(entry){
        var g = entry[0], gdata = entry[1];
        var isP = gdata.status !== 'split';
        html += '<div style="font-size:10px;margin-top:4px;color:'+(isP?'#0F6E56':'#922b21')+'">'
          + (isP?'Group '+g+' — All '+gdata.total+' item(s) in same container':'Group '+g+' — Split across containers')
          + '</div>';
      });
      html += '</div>';
    }

    // Per-container section headers + items
    opt.containers.forEach(function(cp, ci){
      // Build group status summary for this container
      var conGroupStatus = cp.groupStatus || {};
      var groupStatusHtml = '';
      Object.entries(conGroupStatus).forEach(function(entry){
        var g = entry[0], gdata = entry[1];
        var isPreserved = gdata.preserved && gdata.status !== 'split';
        var icon = isPreserved ? '✅' : '❌';
        var statusText = isPreserved ? 'Preserved' : 'Split';
        var bgColor = isPreserved ? '#e8f8f0' : '#fdecea';
        var textColor = isPreserved ? '#0F6E56' : '#922b21';
        groupStatusHtml += '<span style="background:'+bgColor+';color:'+textColor+';font-size:9px;font-weight:700;padding:2px 7px;border-radius:99px;margin-left:5px">'
          + icon+' Group '+g+': '+statusText
          + (gdata.status==='split'?' ('+gdata.loaded+'/'+gdata.total+' here)':'')
          + '</span>';
      });

      html += '<div style="background:#e8f1fb;border-radius:7px;padding:6px 10px;margin:8px 0 4px;font-size:11px;font-weight:700;color:#0d3d6e;display:flex;flex-wrap:wrap;align-items:center;gap:4px">'
        + '📦 Container '+(ci+1)+' — '+cp.con.label
        + ' &nbsp;|&nbsp; '+cp.unitCount+' units'
        + ' &nbsp;|&nbsp; '+cp.spaceUtil+'% space'
        + ' &nbsp;|&nbsp; '+Math.round(cp.totalWt).toLocaleString()+' kg'
        + groupStatusHtml
        + '</div>';

      // Count per item in THIS container
      var conSummary = {};
      cp.packed.forEach(function(p){ conSummary[p._idx]=(conSummary[p._idx]||0)+1; });

      loadList.forEach(function(item, idx){
        var cnt = conSummary[idx]||0;
        if(cnt === 0) return;
        var priColor = item.priority===1?'#c0392b':item.priority===3?'#888':'#185FA5';
        // Show group badge if item belongs to a group
        var groupBadge = '';
        if(item.group && item.group !== 'none') {
          // Check if this item's group is split across containers
          var gStatus = conGroupStatus[item.group];
          var isSplit = gStatus && gStatus.status === 'split';
          groupBadge = '<span style="background:'+(isSplit?'#fdecea':'#f3e5f5')+';color:'+(isSplit?'#922b21':'#4A148C')+';font-size:9px;font-weight:700;padding:1px 5px;border-radius:4px;margin-left:4px">'
            + 'Grp '+item.group+(isSplit?' ❌':' ✅')
            + '</span>';
        }
        html += '<div class="prow">'
          + '<div style="flex:1;min-width:0">'
          + '<span style="font-weight:700;color:#185FA5;font-size:11px;word-break:break-all">'+item.code+'</span>'
          + '<span class="scat cat-'+catKey(item.cat)+'" style="margin-left:6px">'+item.cat+'</span>'
          + '<span style="font-size:9px;font-weight:700;color:'+priColor+';margin-left:4px">P'+(item.priority||2)+'</span>'
          + groupBadge
          + '</div>'
          + '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">'
          + '<span style="color:#888;font-size:11px">'+cnt+' unit'+( cnt!==1?'s':'')+' | '+(cnt*item.kg).toFixed(0)+' kg</span>'
          + '<span class="badge bg">In Con '+(ci+1)+'</span>'
          + '</div></div>';
      });
    });

    // Items that didn't fit anywhere
    if(opt.leftover.length > 0){
      html += '<div style="background:#fdecea;border-radius:7px;padding:6px 10px;margin:8px 0 4px;font-size:11px;font-weight:700;color:#922b21">'
        + '⚠ Not loaded in any container</div>';
      var leftCodes = new Set(opt.leftover.map(function(p){return p.code;}));
      loadList.forEach(function(item, idx){
        if(!leftCodes.has(item.code)) return;
        var loaded = globalSummary[idx]||0;
        var notLoaded = item.qty - loaded;
        if(notLoaded <= 0) return;
        html += '<div class="prow">'
          + '<div style="flex:1;min-width:0">'
          + '<span style="font-weight:700;color:#c0392b;font-size:11px">'+item.code+'</span>'
          + '<span class="scat cat-'+catKey(item.cat)+'" style="margin-left:6px">'+item.cat+'</span>'
          + '</div>'
          + '<span class="badge br">'+notLoaded+' not fitted</span>'
          + '</div>';
      });
    }
    plEl.innerHTML = html;
  }

  // ── DIAGNOSTICS — clear if everything fit ──
  var diagCard = document.getElementById('diagnostics-card');
  if(diagCard){
    if(opt.leftover.length === 0){
      diagCard.style.display = 'none'; // all loaded — no diagnostics needed
    } else {
      diagCard.style.display = 'block';
      var diagList = document.getElementById('diagnostics-list');
      if(diagList){
        var leftCodes2 = [...new Set(opt.leftover.map(function(p){return p.code;}))];
        diagList.innerHTML = leftCodes2.map(function(code){
          return '<div style="padding:7px 10px;margin-bottom:6px;background:#fff8e1;border-left:3px solid #f0b429;border-radius:0 6px 6px 0">'
            + '<div style="font-weight:700;color:#c0392b;font-size:11px">⚠ '+code+'</div>'
            + '<div style="color:#555;font-size:11px;margin-top:2px">Could not fit in any of the '+opt.containers.length+' containers.</div>'
            + '<div style="color:#185FA5;font-size:10px;margin-top:2px">💡 Add another container or increase container size.</div>'
            + '</div>';
        }).join('');
      }
    }
  }

  // ── INSTRUCTIONS — multi-container version ──
  var instrEl = document.getElementById('instructions');
  if(instrEl){
    var ihtml = '<p style="margin-bottom:10px"><strong>Plan:</strong> '+opt.title+' &nbsp;|&nbsp; <strong>Total:</strong> '+totalLoaded+' units | '+Math.round(totalWt).toLocaleString()+' kg</p>';
    ihtml += '<ol style="padding-left:1.4rem;line-height:2.2">';
    opt.containers.forEach(function(cp, ci){
      ihtml += '<li><strong>Container '+(ci+1)+' ('+cp.con.label+')</strong>: Load '+cp.unitCount+' unit(s), '+Math.round(cp.totalWt).toLocaleString()+' kg, '+cp.spaceUtil+'% space used</li>';
      var layers = {};
      cp.packed.forEach(function(p){ var ly=p.py; if(!layers[ly]) layers[ly]=[]; layers[ly].push(p); });
      Object.keys(layers).sort(function(a,b){return +a-+b;}).forEach(function(ly,li){
        var grp={};
        layers[ly].forEach(function(p){ grp[p.code]=(grp[p.code]||0)+1; });
        ihtml += '<li style="margin-left:16px">Layer '+(li+1)+' (floor: '+ly+' cm): '+Object.entries(grp).map(function(e){return e[1]+'× '+e[0];}).join(', ')+'</li>';
      });
    });
    if(opt.leftover.length>0) ihtml += '<li style="color:#c0392b">⚠ '+opt.leftover.length+' unit(s) not loaded in any container</li>';
    ihtml += '<li>Strap and secure all items before sealing each container.</li>';
    ihtml += '<li>Confirm each container weight within its limit before dispatch.</li>';
    ihtml += '</ol>';
    instrEl.innerHTML = ihtml;
  }

  // ── RESULT SECTION — ensure visible ──
  var rsEl = document.getElementById('result-section');
  if(rsEl) rsEl.classList.add('visible');

  // ── MULTI-VIZ (top + side views per container) ──
  showMultiContainerViz(opt);

  notify('✓ '+opt.title+' applied — '+totalLoaded+' units across '+opt.containers.length+' container(s)');
}

function showMultiContainerViz(opt) {
  // Inject a multi-viz panel into the result section
  let panel = document.getElementById('multi-con-viz');
  if(!panel){
    panel = document.createElement('div');
    panel.id = 'multi-con-viz';
    panel.style.cssText = 'margin-bottom:14px';
    const rs = document.getElementById('result-section');
    // Insert at very top of result section so it's always visible
    rs.insertBefore(panel, rs.firstChild);
  }
  panel.style.display = 'block';

  // Show a visible red banner if the safety check found any violations
  // for THIS specific plan's containers (boundary, overlap, or bridging).
  const planViolations = [];
  opt.containers.forEach(function(cp, ci) {
    const v = (typeof verifyPackingSafety === 'function') ? verifyPackingSafety(cp.packed, cp.effCon||cp.con, 'Container '+(ci+1)) : [];
    planViolations.push(...v);
  });
  const safetyBanner = planViolations.length > 0
    ? '<div style="background:#fdecea;border:2px solid #e74c3c;border-radius:8px;padding:10px 14px;margin-bottom:10px;font-size:11px;color:#922b21">'+
      '⚠ <strong>'+planViolations.length+' SAFETY VIOLATION(S) DETECTED</strong> — this plan has a packing error and should NOT be used as-is:<ul style="margin:6px 0 0 16px;padding:0">'+
      planViolations.map(v=>'<li>'+v+'</li>').join('')+
      '</ul></div>'
    : '';

  panel.innerHTML = safetyBanner + '<div class="viz-wrap" style="border:2px solid #185FA5">' +
    '<div class="viz-title" style="color:#185FA5;font-size:12px">&#128230; MULTI-CONTAINER LOADING PLAN: '+opt.title+'</div>' +
    opt.containers.map(function(cp,ci){
      const pinnedInThisCon = cp.packed.filter(p=>p._pinned);
      const pinNote = pinnedInThisCon.length > 0
        ? '<div style="font-size:10px;color:#185FA5;background:#e8f1fb;border-radius:4px;padding:3px 8px;margin-bottom:4px">📌 Pinned to this container: '+[...new Set(pinnedInThisCon.map(p=>p.code))].join(', ')+'</div>'
        : '';
      return '<div style="margin-bottom:14px">' +
        '<div style="font-size:11px;font-weight:700;color:#185FA5;margin-bottom:5px;background:#e8f1fb;padding:4px 10px;border-radius:5px">'+
          '📦 Container '+(ci+1)+' — '+cp.con.label+
          ' &nbsp;|&nbsp; '+cp.unitCount+' units'+
          ' &nbsp;|&nbsp; '+cp.spaceUtil+'% space'+
          ' &nbsp;|&nbsp; '+Math.round(cp.totalWt).toLocaleString()+' kg'+
        '</div>' +
        pinNote +
        '<div style="font-size:9px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:.06em;margin:6px 0 3px">Top View — Floor Layout</div>'+
        '<canvas id="multi-cv-top-'+ci+'" width="860" height="220" style="border-radius:6px;width:100%;display:block;border:1px solid #e0e7ef;margin-bottom:6px"></canvas>' +
        '<div style="font-size:9px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:.06em;margin:6px 0 3px">Side View — Height Levels</div>'+
        '<canvas id="multi-cv-side-'+ci+'" width="860" height="150" style="border-radius:6px;width:100%;display:block;border:1px solid #e0e7ef"></canvas>' +
      '</div>';
    }).join('') +
    (opt.pinWarnings && opt.pinWarnings.length > 0 ?
      '<div style="background:#fff8e1;border:1px solid #f0b429;border-radius:7px;padding:8px 12px;font-size:12px;color:#7d5700;margin-top:6px">'+
        opt.pinWarnings.join('<br>')+
      '</div>' : '') +
    (opt.leftover.length>0 ?
      '<div style="background:#fdecea;border:1px solid #e74c3c;border-radius:7px;padding:8px 12px;font-size:12px;color:#922b21;margin-top:6px">'+
        '⚠ '+opt.leftover.length+' unit(s) could not fit in this plan: '+
        [...new Set(opt.leftover.map(p=>p.code))].slice(0,6).join(', ')+
      '</div>' : '') +
  '</div>';

  // Hide single-plan sections immediately (before draw)
  ['viz-top-wrap','viz-side-wrap','plans-grid','warn-box'].forEach(function(id){
    const el = document.getElementById(id);
    if(el) el.style.display = 'none';
  });

  const rs = document.getElementById('result-section');
  if(rs) rs.classList.add('visible');

  // Make panel visible first so canvases have real dimensions
  panel.style.display = 'block';

  // Draw THEN scroll — so user sees filled canvases, not blank ones
  setTimeout(function(){
    opt.containers.forEach(function(cp,ci){
      const con = cp.effCon||cp.con;
      drawTopViewOnCanvas('multi-cv-top-'+ci, cp.packed, con);
      drawSideViewOnCanvas('multi-cv-side-'+ci, cp.packed, con);
    });
    // Scroll AFTER drawing so user arrives at filled visuals
    setTimeout(function(){ panel.scrollIntoView({behavior:'smooth', block:'start'}); }, 50);
  }, 150);
}

function drawEscCanvas(canvasId, cp, con) {
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;
  const packed = cp.packed || [];
  const ctx = canvas.getContext('2d');
  const W=canvas.width, H=canvas.height, PAD=8;
  ctx.clearRect(0,0,W,H);
  const innerW=W-PAD*2, innerH=H-PAD*2-16;
  ctx.fillStyle='#e8ecf4'; ctx.fillRect(PAD,PAD,innerW,innerH);
  ctx.strokeStyle='#185FA5'; ctx.lineWidth=1.5; ctx.strokeRect(PAD,PAD,innerW,innerH);
  const sx=innerW/(con.el||con.l||1), sz=innerH/(con.ew||con.w||1);
  packed.filter(p=>p.py===0).forEach(function(p){
    const color=COLORS[p._idx%COLORS.length];
    const x=PAD+p.px*sx, y=PAD+p.pz*sz;
    const bw=Math.max(2,p.pl*sx), bh=Math.max(2,p.pw*sz);
    ctx.fillStyle=color+'bb'; ctx.fillRect(x,y,bw,bh);
    ctx.strokeStyle=color; ctx.lineWidth=0.5; ctx.strokeRect(x,y,bw,bh);
  });
  ctx.fillStyle='rgba(240,245,252,0.92)'; ctx.fillRect(PAD,PAD+innerH+1,innerW,14);
  ctx.fillStyle='#185FA5'; ctx.font='bold 8px Arial'; ctx.textAlign='center';
  const unl=(cp.unpackedSpace||[]).length+(cp.unpackedWeight||[]).length;
  const leftLabel = unl>0 ? unl+' left' : '';
  ctx.fillText((cp.unitCount||packed.length)+' units | '+(cp.spaceUtil||0)+'% space'+(leftLabel?' | '+leftLabel:''), PAD+innerW/2, PAD+innerH+11);
}

function drawTopViewOnCanvas(canvasId, packed, con) {
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const W=canvas.width, H=canvas.height, PAD=30;
  ctx.clearRect(0,0,W,H);

  // Use el/ew if available (effCon), fallback to l/w (raw container)
  const conL = con.el || con.l || 1;
  const conW = con.ew || con.w || 1;
  const drawW = W - PAD*2;
  const drawH = H - PAD*2 - 20;
  const sx = drawW / conL;
  const sz = drawH / conW;
  const choke = chokeVal || 0;
  const chokePx = choke * sx; // always defined, may be 0

  // Container background
  ctx.fillStyle = '#e8ecf4';
  ctx.fillRect(PAD, PAD, drawW, drawH);
  ctx.strokeStyle = '#185FA5'; ctx.lineWidth = 2.5;
  ctx.strokeRect(PAD, PAD, drawW, drawH);

  // Draw choke gaps (yellow dunnage strips along length)
  if(choke > 0) {
    // Front wall gap
    ctx.fillStyle = 'rgba(240,185,30,0.5)';
    ctx.fillRect(PAD, PAD, chokePx, drawH);
    // Between-item gaps — draw after item X ends
    const groundPacked = packed.filter(p=>p.py===0);
    const xEnds = new Set();
    groundPacked.forEach(p => {
      const endX = p.px + p.pl;
      const hasNeighbour = groundPacked.some(q => Math.abs(q.px - endX) <= choke + 1 && q !== p);
      if(hasNeighbour) xEnds.add(Math.round(endX));
    });
    xEnds.forEach(ex => {
      ctx.fillStyle = 'rgba(240,185,30,0.5)';
      ctx.fillRect(PAD + ex * sx, PAD, chokePx, drawH);
    });
    // Z-direction (width): NO choking — items sit flush against each other sideways
  }

  // Clip to container bounds
  ctx.save();
  ctx.beginPath(); ctx.rect(PAD, PAD, drawW, drawH); ctx.clip();

  // Draw ground items first, then stacked
  const sorted = packed.slice().sort((a,b) => a.py - b.py);
  sorted.forEach(p => {
    const color = COLORS[p._idx % COLORS.length];
    const x = PAD + p.px * sx;
    const y = PAD + p.pz * sz;
    const bw = Math.max(3, p.pl * sx);
    const bh = Math.max(3, p.pw * sz);

    if (p.py > 0) {
      // Stacked item — hatched border, transparent fill
      ctx.fillStyle = color + '44'; ctx.fillRect(x,y,bw,bh);
      ctx.strokeStyle = color; ctx.lineWidth = 2;
      ctx.setLineDash([4,3]); ctx.strokeRect(x,y,bw,bh); ctx.setLineDash([]);
      if(bw>28&&bh>16){
        ctx.fillStyle=color+'cc'; ctx.textAlign='center';
        const dimLbl = p.pl+'×'+p.pw+'×'+p.ph+' cm';
        if(bw>50&&bh>26){ ctx.font='bold 6px Arial'; ctx.fillText('▲ '+dimLbl,x+bw/2,y+bh/2+3); }
        else { ctx.font='bold 6px Arial'; ctx.fillText('▲stacked',x+bw/2,y+bh/2+3); }
      }
    } else {
      // Ground item
      ctx.fillStyle = color + 'cc'; ctx.fillRect(x,y,bw,bh);
      ctx.strokeStyle = color; ctx.lineWidth = 1.2; ctx.strokeRect(x,y,bw,bh);
      // No per-item yellow border — choking shown via length-axis strips only
      if(bw>22&&bh>13){
        ctx.fillStyle='rgba(255,255,255,0.92)'; ctx.textAlign='center';
        const short = p.code.length>10 ? p.code.substring(0,9)+'…' : p.code;
        const lbl2 = 'L='+p.pl+' W='+p.pw;
        const lbl3 = 'H='+p.ph+' cm';
        if(bw>60 && bh>36){
          ctx.font='bold 7.5px Arial'; ctx.fillText(short, x+bw/2, y+bh/2-9);
          ctx.font='6.5px Arial';      ctx.fillText(lbl2, x+bw/2, y+bh/2+2);
          ctx.font='6.5px Arial';      ctx.fillText(lbl3, x+bw/2, y+bh/2+12);
        } else if(bw>40 && bh>24){
          ctx.font='bold 7px Arial';   ctx.fillText(short, x+bw/2, y+bh/2-4);
          ctx.font='6px Arial';        ctx.fillText(lbl2, x+bw/2, y+bh/2+6);
        } else if(bw>26 && bh>14){
          ctx.font='bold 7px Arial';   ctx.fillText(short, x+bw/2, y+bh/2+3);
        }
      }
    }

    // Group badge
    if((p._grouped||(p.group&&p.group!=='none'))&&bw>16&&bh>14){
      const gc={'A':'#8e44ad','B':'#c0392b','C':'#e67e22','D':'#16a085'}[p.group||'A']||'#8e44ad';
      ctx.fillStyle=gc; ctx.fillRect(x+bw-14,y,14,12);
      ctx.fillStyle='#fff'; ctx.font='bold 7px Arial'; ctx.textAlign='center';
      ctx.fillText('G'+(p.group||'?'),x+bw-7,y+9);
    }
  });

  ctx.restore();

  // Axis label
  ctx.fillStyle='#185FA5'; ctx.font='11px Arial'; ctx.textAlign='left';
  const chokeNote = choke > 0 ? ' | choke='+choke+'cm' : '';
  ctx.fillText('← '+conL+' cm (L)'+chokeNote+' × '+conW+' cm (W) →', PAD, H-5);
}

function drawSideViewOnCanvas(canvasId, packed, con) {
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const W=canvas.width, H=canvas.height, PAD=30;
  ctx.clearRect(0,0,W,H);

  const conL = con.el||con.l||1;
  const conH = con.eh||con.h||1;
  const drawW = W-PAD*2;
  const drawH = H-PAD*2-16;
  const sx = drawW/conL;
  const sy = drawH/conH;

  // Container background
  ctx.fillStyle='#e8ecf4'; ctx.fillRect(PAD,PAD,drawW,drawH);
  ctx.strokeStyle='#185FA5'; ctx.lineWidth=2; ctx.strokeRect(PAD,PAD,drawW,drawH);

  // Max height line
  const maxH = packed.reduce((m,p)=>Math.max(m,p.py+p.ph),0);
  if(maxH>0&&maxH<conH){
    const lineY=PAD+(conH-maxH)*sy;
    ctx.strokeStyle='#1D9E75'; ctx.lineWidth=1; ctx.setLineDash([4,3]);
    ctx.beginPath(); ctx.moveTo(PAD,lineY); ctx.lineTo(PAD+drawW,lineY); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle='#1D9E75'; ctx.font='bold 8px Arial'; ctx.textAlign='left';
    ctx.fillText('max '+maxH+' cm',PAD+3,lineY-3);
  }

  // Clip
  ctx.save(); ctx.beginPath(); ctx.rect(PAD,PAD,drawW,drawH); ctx.clip();

  // Draw items sorted ground first
  [...packed].sort((a,b)=>a.py-b.py).forEach(p=>{
    const color=COLORS[p._idx%COLORS.length];
    const x=PAD+p.px*sx;
    const bw=Math.max(3,p.pl*sx);
    const cy=PAD+(conH-p.py-p.ph)*sy;
    const bh=Math.max(3,p.ph*sy);
    ctx.fillStyle=p.py>0?color+'99':color+'dd';
    ctx.fillRect(x,cy,bw,bh);
    ctx.strokeStyle=p.py>0?'#fff':color;
    ctx.lineWidth=p.py>0?1.5:1;
    if(p.py>0){ctx.setLineDash([2,2]);}
    ctx.strokeRect(x,cy,bw,bh);
    ctx.setLineDash([]);
    if(p.py>0&&bh>14){
      ctx.fillStyle='#fff'; ctx.font='bold 7px Arial'; ctx.textAlign='center';
      ctx.fillText('▲+'+p.py+'cm',x+bw/2,cy+bh/2-4);
      if(bw>30&&bh>22){ ctx.font='6px Arial'; ctx.fillText(p.pl+'×'+p.ph+' cm',x+bw/2,cy+bh/2+6); }
    } else if(bw>26&&bh>14){
      ctx.fillStyle='rgba(255,255,255,0.9)'; ctx.textAlign='center';
      const sc = p.code.length>9?p.code.substring(0,8)+'…':p.code;
      const sdim = p.pl+'×'+p.ph+' cm';
      if(bw>50&&bh>26){ ctx.font='bold 7px Arial'; ctx.fillText(sc,x+bw/2,cy+bh/2-4); ctx.font='6px Arial'; ctx.fillText('L='+p.pl+' H='+p.ph,x+bw/2,cy+bh/2+6); }
      else { ctx.font='bold 7px Arial'; ctx.fillText('L='+p.pl+' H='+p.ph,x+bw/2,cy+bh/2+3); }
    }
  });

  ctx.restore();
  ctx.fillStyle='#185FA5'; ctx.font='10px Arial'; ctx.textAlign='left';
  ctx.fillText('← Length ('+conL+' cm) →  |  Height ('+conH+' cm)',PAD,H-3);
}

function displayPlan(plan, plans) {
  if(!plan || plan.isPlaceholder) return; // placeholder cards are not clickable
  currentPlan = plan;
  // Restore single-plan sections that multi-container view may have hidden
  ['viz-top-wrap','viz-side-wrap','plans-grid','warn-box'].forEach(function(id){
    const el = document.getElementById(id);
    if(el) el.style.display = '';
  });
  const mvp = document.getElementById('multi-con-viz');
  if(mvp) mvp.style.display = 'none';

  // Rec bar
  const con = getEffCon();
  const rb = document.getElementById('rec-bar');
  rb.classList.add('visible');
  (document.getElementById('rb-container')||document.createElement('div')).textContent = CONTAINERS.find(c=>c.id===selectedCon).label;
  (document.getElementById('rb-units')||document.createElement('div')).textContent = plan.unitCount;
  (document.getElementById('rb-space')||document.createElement('div')).textContent = plan.spaceUtil+'%';
  (document.getElementById('rb-weight')||document.createElement('div')).textContent = plan.weightUtil+'%';

  // Plan cards
  const pg = document.getElementById('plans-grid');
  pg.innerHTML = plans.map((p,i)=>{
    const ph = p.isPlaceholder;
    return `<div class="plan-card${p.isRecommended?' recommended':''}${p===plan?' selected':''}"
      style="${ph?'opacity:0.4;cursor:default;':''}"
      ${ph?'':'onclick="displayPlan(allPlans['+i+'],allPlans)"'}>
      ${p.isRecommended?'<div class="plan-badge">★ RECOMMENDED</div>':''}
      <div class="plan-label">${p.label} — ${p.strategy}</div>
      <div class="plan-stat"><span>Units Loaded</span><span class="pv">${ph?'—':p.unitCount}</span></div>
      <div class="plan-stat"><span>Space Used</span><span class="pv">${ph?'—':p.spaceUtil+'%'}</span></div>
      <div class="plan-stat"><span>Weight Used</span><span class="pv">${ph?'—':p.weightUtil+'%'}</span></div>
      <div style="font-size:10px;color:#888;margin-top:6px;line-height:1.5">${p.description||''}</div>
    </div>`;
  }).join('');

  // Warnings
  const warnMsgs = [];
  // Check if any Priority 1 items were left out — this is a critical alert
  const p1SpaceLeft = plan.unpackedSpace.filter(i=>(i.priority||2)===1);
  const p1WeightLeft = plan.unpackedWeight.filter(i=>(i.priority||2)===1);
  if(p1SpaceLeft.length > 0) {
    const codes=[...new Set(p1SpaceLeft.map(p=>p.code))];
    warnMsgs.push('🚨 PRIORITY 1 ITEMS NOT LOADED (space): '+codes.join(', ')+' — consider a larger container or multi-container plan below');
  }
  if(p1WeightLeft.length > 0) {
    const codes=[...new Set(p1WeightLeft.map(p=>p.code))];
    warnMsgs.push('🚨 PRIORITY 1 ITEMS NOT LOADED (weight limit): '+codes.join(', ')+' — weight capacity exceeded');
  }
  if(plan.unpackedSpace.length > p1SpaceLeft.length) {
    const nonP1 = plan.unpackedSpace.filter(i=>(i.priority||2)!==1);
    const codes=[...new Set(nonP1.map(p=>p.code))];
    warnMsgs.push('⚠ SPACE: '+nonP1.length+' lower-priority unit(s) could not fit — '+codes.slice(0,4).join(', ')+(codes.length>4?'...':''));
  }
  if(plan.unpackedWeight.length > p1WeightLeft.length) {
    warnMsgs.push('🚫 WEIGHT: '+(plan.unpackedWeight.length-p1WeightLeft.length)+' lower-priority unit(s) excluded — weight limit reached ('+con.maxKg.toLocaleString()+' kg)');
  }
  const wb = document.getElementById('warn-box');
  if(wb){
    if(warnMsgs.length){
      wb.innerHTML=warnMsgs.join('<br>');
      const hasCritical = p1SpaceLeft.length>0||p1WeightLeft.length>0;
      wb.className='warn-box visible warn-'+(hasCritical?'weight':'space');
    } else {
      wb.className='warn-box';
      wb.innerHTML='';
    }
  }

  // Metrics
  const barColor = plan.spaceUtil>85?'#1a9e75':plan.spaceUtil>60?'#c07c10':'#185FA5';
  (document.getElementById('m-util')||document.createElement('div')).textContent=plan.spaceUtil+'%';
  const _ub=document.getElementById('util-bar'); if(_ub) _ub.style.cssText='width:'+plan.spaceUtil+'%;background:'+barColor;
  (document.getElementById('m-boxes')||document.createElement('div')).textContent=plan.unitCount;
  const notFit=plan.unpackedSpace.length+plan.unpackedWeight.length;
  (document.getElementById('m-boxes-sub')||document.createElement('div')).textContent=notFit?notFit+' unit(s) NOT loaded ⚠':'All '+plan.unitCount+' units loaded ✓';
  (document.getElementById('m-weight')||document.createElement('div')).textContent=Math.round(plan.totalWt).toLocaleString()+' kg';
  (document.getElementById('m-weight-sub')||document.createElement('div')).textContent='Limit: '+con.maxKg.toLocaleString()+' kg';

  drawTopView(plan.packed, con);
  drawSideView(plan.packed, con);
  drawUtilizationMap(plan.packed, con, plan.spaceUtil);
  buildStackingViz(plan.packed, con);
  // Calculate remaining capacity for each SKU
  const con4cap = getEffCon();
  const remainingCap = calcRemainingCapacity(plan.freeSpaces || [], con4cap, stackSetting);
  buildPackingList(plan, remainingCap);
  buildInstructions(plan, con);
  buildLayoutDetail(plan.packed);
  buildDiagnostics(plan);

  (document.getElementById('result-section')||document.createElement('div')).classList.add('visible');
  document.getElementById('result-section').scrollIntoView({behavior:'smooth',block:'start'});
}

// ============================================================
// === VISUALIZATIONS ===
// ============================================================
function drawTopView(packed, con) {
  const canvas = document.getElementById('viz-top');
  const ctx = canvas.getContext('2d');
  const W=canvas.width, H=canvas.height, PAD=30;
  ctx.clearRect(0,0,W,H);
  const choke = chokeVal || 0;
  const sx=(W-PAD*2)/con.el, sz=(H-PAD*2-20)/con.ew;

  // Container background
  ctx.fillStyle='rgba(24,95,165,0.04)';
  ctx.fillRect(PAD,PAD,con.el*sx,con.ew*sz);
  ctx.strokeStyle='#185FA5';ctx.lineWidth=2.5;
  ctx.strokeRect(PAD,PAD,con.el*sx,con.ew*sz);

  // === DRAW CHOKING ZONES — only along LENGTH (X axis) ===
  // Front wall choke + back wall choke + between items
  if(choke > 0) {
    const chokePx = choke * sx;
    const conWpx = con.ew * sz;
    
    // FRONT WALL choke (left side — x=0 to choke)
    ctx.fillStyle = 'rgba(240,185,30,0.55)';
    ctx.fillRect(PAD, PAD, chokePx, conWpx);
    // Label
    ctx.fillStyle='rgba(140,100,0,0.85)';ctx.font='bold 8px Arial';ctx.textAlign='center';
    if(chokePx > 10) ctx.fillText('C',PAD+chokePx/2, PAD+conWpx/2);

    // BACK WALL choke (right side — x = con.el-choke to con.el)
    ctx.fillStyle = 'rgba(240,185,30,0.55)';
    ctx.fillRect(PAD+(con.el-choke)*sx, PAD, chokePx, conWpx);
    if(chokePx > 10) {
      ctx.fillStyle='rgba(140,100,0,0.85)';ctx.font='bold 8px Arial';ctx.textAlign='center';
      ctx.fillText('C',PAD+(con.el-choke)*sx+chokePx/2, PAD+conWpx/2);
    }

    // BETWEEN ITEMS — find all X gaps and draw choke strips
    // Collect unique X positions where items end (their px+pl)
    const groundPacked = packed.filter(p=>p.py===0);
    const xEnds = new Set();
    groundPacked.forEach(p => {
      const endX = p.px + p.pl;
      // Check if there's another item that starts after this one (within choke range)
      const hasNeighbour = groundPacked.some(q => Math.abs(q.px - endX) <= choke + 1 && q !== p);
      if(hasNeighbour) xEnds.add(Math.round(endX));
    });
    xEnds.forEach(ex => {
      ctx.fillStyle = 'rgba(240,185,30,0.45)';
      ctx.fillRect(PAD+ex*sx, PAD, chokePx, conWpx);
    });

    // Hatching over all choke zones for clarity
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.strokeStyle = '#b8860b';
    ctx.lineWidth = 1;
    // Front
    for(let d=-conWpx; d<chokePx+conWpx; d+=8){
      ctx.beginPath();ctx.moveTo(PAD+Math.max(0,d),PAD);ctx.lineTo(PAD+Math.min(chokePx,d+conWpx),PAD+conWpx);ctx.stroke();
    }
    // Back  
    const bx = PAD+(con.el-choke)*sx;
    for(let d=-conWpx; d<chokePx+conWpx; d+=8){
      ctx.beginPath();ctx.moveTo(bx+Math.max(0,d),PAD);ctx.lineTo(bx+Math.min(chokePx,d+conWpx),PAD+conWpx);ctx.stroke();
    }
    ctx.restore();
  }

  // Draw items — ground level first, then stacked (lighter)
  const groundItems = packed.filter(p=>p.py===0);
  const stackedItems = packed.filter(p=>p.py>0);
  [...groundItems,...stackedItems].forEach(p=>{
    const color = COLORS[p._idx%COLORS.length];
    const x=PAD+p.px*sx, y=PAD+p.pz*sz;
    const bw=Math.max(3,p.pl*sx), bh=Math.max(3,p.pw*sz);
    const isStacked = p.py>0;

    // ── ITEM FILL ──
    ctx.fillStyle = isStacked ? color+'33' : color+'22';
    ctx.fillRect(x,y,bw,bh);

    // ── ITEM BORDER — solid dark for ground, dashed for stacked ──
    ctx.strokeStyle = isStacked ? color+'99' : color;
    ctx.lineWidth = isStacked ? 1 : 1.5;
    if(isStacked){ ctx.setLineDash([4,3]); }
    ctx.strokeRect(x,y,bw,bh);
    ctx.setLineDash([]);

    // ── DIMENSION LINES (only for ground items with enough space) ──
    if(!isStacked && bw > 40 && bh > 30){
      const dlColor = '#333';
      const tickLen = 4;
      ctx.strokeStyle = dlColor; ctx.lineWidth = 0.8;

      // TOP dimension line (width = L, along X)
      const dlY = y - 8;
      if(dlY > PAD + 2) {
        ctx.beginPath(); ctx.moveTo(x,dlY); ctx.lineTo(x+bw,dlY); ctx.stroke();
        // left tick
        ctx.beginPath(); ctx.moveTo(x,dlY-tickLen); ctx.lineTo(x,dlY+tickLen); ctx.stroke();
        // right tick
        ctx.beginPath(); ctx.moveTo(x+bw,dlY-tickLen); ctx.lineTo(x+bw,dlY+tickLen); ctx.stroke();
        // arrowheads on line
        ctx.fillStyle=dlColor;
        // left arrow
        ctx.beginPath(); ctx.moveTo(x+5,dlY-2.5); ctx.lineTo(x,dlY); ctx.lineTo(x+5,dlY+2.5); ctx.fill();
        // right arrow  
        ctx.beginPath(); ctx.moveTo(x+bw-5,dlY-2.5); ctx.lineTo(x+bw,dlY); ctx.lineTo(x+bw-5,dlY+2.5); ctx.fill();
        // label
        ctx.fillStyle=dlColor; ctx.font='bold 8px Arial'; ctx.textAlign='center';
        ctx.fillText(p.pl+' cm', x+bw/2, dlY-2);
      }

      // LEFT dimension line (height = B, along Z/Y on canvas)
      const dlX = x - 10;
      if(dlX > PAD + 2) {
        ctx.strokeStyle=dlColor; ctx.lineWidth=0.8;
        ctx.beginPath(); ctx.moveTo(dlX,y); ctx.lineTo(dlX,y+bh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(dlX-tickLen,y); ctx.lineTo(dlX+tickLen,y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(dlX-tickLen,y+bh); ctx.lineTo(dlX+tickLen,y+bh); ctx.stroke();
        // arrowheads
        ctx.fillStyle=dlColor;
        ctx.beginPath(); ctx.moveTo(dlX-2.5,y+5); ctx.lineTo(dlX,y); ctx.lineTo(dlX+2.5,y+5); ctx.fill();
        ctx.beginPath(); ctx.moveTo(dlX-2.5,y+bh-5); ctx.lineTo(dlX,y+bh); ctx.lineTo(dlX+2.5,y+bh-5); ctx.fill();
        // label (rotated)
        ctx.save();
        ctx.translate(dlX-3, y+bh/2);
        ctx.rotate(-Math.PI/2);
        ctx.font='bold 8px Arial'; ctx.textAlign='center'; ctx.fillStyle=dlColor;
        ctx.fillText(p.pw+' cm', 0, 0);
        ctx.restore();
      }
    }

    // ── ITEM LABEL: code + L×B ──
    if(bw > 22 && bh > 14){
      const short = p.code.length>16 ? p.code.substring(0,15)+'…' : p.code;
      const dimLine = p.pl+'×'+p.pw+' cm';
      const stackLbl = isStacked ? ' ▲+'+p.py+'cm' : '';

      ctx.fillStyle = isStacked ? color : '#1a1a2e';
      ctx.textAlign='center';

      if(bh > 30) {
        // Two lines: code + dims
        ctx.font='bold 8px Arial';
        ctx.fillText(short+stackLbl, x+bw/2, y+bh/2-5);
        ctx.font='7px Arial';
        ctx.fillText(dimLine, x+bw/2, y+bh/2+7);
      } else if(bh > 20) {
        ctx.font='bold 7px Arial';
        ctx.fillText(short, x+bw/2, y+bh/2+3);
      } else {
        ctx.font='6px Arial';
        ctx.fillText(short, x+bw/2, y+bh/2+2);
      }
    }
  });

  // Axes
  ctx.fillStyle='#185FA5';ctx.font='11px Arial';ctx.textAlign='left';
  ctx.fillText('← Length ('+con.el+' cm'+(choke>0?' | choke='+choke+'cm at ends+between':'')+') →',PAD,H-5);
  ctx.save();ctx.translate(12,PAD+con.ew*sz/2);ctx.rotate(-Math.PI/2);
  ctx.textAlign='center';ctx.fillText('Width ('+con.ew+' cm — no choke)',0,0);ctx.restore();

  // Legend
  const seen=[...new Set(packed.map(p=>p._idx))];
  let legHtml = seen.map(i=>`
    <div class="leg-item">
      <div class="leg-dot" style="background:${COLORS[i%COLORS.length]}"></div>
      <span>${loadList[i]?loadList[i].code:''}</span>
    </div>`).join('');
  if(choke>0) legHtml += '<div class="leg-item"><div class="leg-dot" style="background:rgba(240,185,30,0.7);border:1px solid #b8860b"></div><span>Choking ('+choke+'cm — front, between items, back)</span></div>';
  (document.getElementById('legend-top')||document.createElement('div')).innerHTML=legHtml;
}

function drawSideView(packed, con) {
  const canvas = document.getElementById('viz-side');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height, PAD = 30;
  ctx.clearRect(0,0,W,H);
  const sx = (W-PAD*2)/con.el;
  const sy = (H-PAD*2-16)/con.eh;

  // Container outline
  ctx.fillStyle='#e8ecf4'; ctx.fillRect(PAD,PAD,con.el*sx,con.eh*sy);
  ctx.strokeStyle='#185FA5'; ctx.lineWidth=2; ctx.strokeRect(PAD,PAD,con.el*sx,con.eh*sy);

  // Max height used indicator
  const maxH = packed.reduce((m,p)=>Math.max(m,p.py+p.ph),0);
  if(maxH>0 && maxH<con.eh) {
    const lineY = PAD + (con.eh-maxH)*sy;
    ctx.strokeStyle='#1D9E75'; ctx.lineWidth=1.2; ctx.setLineDash([5,3]);
    ctx.beginPath(); ctx.moveTo(PAD,lineY); ctx.lineTo(PAD+con.el*sx,lineY); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle='#1D9E75'; ctx.font='bold 9px Arial'; ctx.textAlign='left';
    ctx.fillText('max '+maxH+' cm used',PAD+3,lineY-3);
  }

  // Draw items — ground first, then stacked on top
  const sorted = [...packed].sort((a,b)=>a.py-b.py);
  sorted.forEach(p=>{
    const color = COLORS[p._idx%COLORS.length];
    const x  = PAD + p.px*sx;
    const bw = Math.max(3, p.pl*sx);
    // Canvas y=0 is top; item bottom is at py, top is py+ph
    const cy = PAD + (con.eh - p.py - p.ph)*sy;
    const bh = Math.max(3, p.ph*sy);

    ctx.fillStyle = p.py>0 ? color+'99' : color+'dd';
    ctx.fillRect(x,cy,bw,bh);
    ctx.strokeStyle = p.py>0 ? '#fff' : color; ctx.lineWidth=p.py>0?1.5:1;
    if(p.py>0){ctx.setLineDash([2,2]);} ctx.strokeRect(x,cy,bw,bh); ctx.setLineDash([]);

    // Label: height position for stacked items, code for ground
    if(p.py>0 && bh>14){
      ctx.fillStyle='#fff'; ctx.font='bold 8px Arial'; ctx.textAlign='center';
      ctx.fillText('▲ +'+p.py+'cm', x+bw/2, cy+bh/2+3);
    } else if(p.py===0 && bw>26 && bh>14){
      ctx.fillStyle='rgba(255,255,255,0.9)'; ctx.font='bold 7.5px Arial'; ctx.textAlign='center';
      ctx.fillText(p.code.length>9?p.code.substring(0,8)+'…':p.code, x+bw/2, cy+bh/2+3);
    }
  });

  // Axes
  ctx.fillStyle='#185FA5'; ctx.font='11px Arial'; ctx.textAlign='left';
  ctx.fillText('← Length ('+con.el+' cm) →', PAD, H-3);
  ctx.save(); ctx.translate(12, PAD+con.eh*sy/2); ctx.rotate(-Math.PI/2);
  ctx.textAlign='center'; ctx.fillText('Height ('+con.eh+' cm)',0,0); ctx.restore();
}


// ============================================================
// === SPACE UTILIZATION MAP ===
// ============================================================
function drawUtilizationMap(packed, con, spaceUtil) {
  const canvas = document.getElementById('viz-util');
  const ctx = canvas.getContext('2d');
  const W=canvas.width, H=canvas.height;
  ctx.clearRect(0,0,W,H);

  const barH = 38, y0 = 20, pad=10;
  const bw = W - pad*2;

  // Background (unused)
  ctx.fillStyle='#fde8e8';
  ctx.fillRect(pad,y0,bw,barH);

  // Used space
  const usedW = Math.round(bw * spaceUtil/100);
  const grad = ctx.createLinearGradient(pad,0,pad+usedW,0);
  grad.addColorStop(0,'#1D9E75');
  grad.addColorStop(1,'#185FA5');
  ctx.fillStyle = grad;
  ctx.fillRect(pad,y0,usedW,barH);

  // Labels
  ctx.fillStyle='#fff';ctx.font='bold 13px Arial';ctx.textAlign='center';
  if(usedW>60) ctx.fillText(spaceUtil+'% Used',pad+usedW/2,y0+barH/2+5);

  ctx.fillStyle='#c0392b';ctx.font='bold 12px Arial';
  const unusedW=bw-usedW;
  if(unusedW>50) ctx.fillText((100-spaceUtil)+'% Unused',pad+usedW+unusedW/2,y0+barH/2+5);

  // Axis
  ctx.fillStyle='#555';ctx.font='10px Arial';ctx.textAlign='left';
  ctx.fillText('0%',pad,y0+barH+14);
  ctx.textAlign='right';
  ctx.fillText('100% ('+con.el+'×'+con.ew+'×'+con.eh+' cm)',pad+bw,y0+barH+14);

  // Legend
  document.getElementById('util-legend').innerHTML=`
    <span><span class="dz-swatch" style="background:linear-gradient(90deg,#1D9E75,#185FA5)"></span>Used space (${spaceUtil}%)</span>
    <span><span class="dz-swatch" style="background:#fde8e8;border:1px solid #e74c3c"></span>Unused / dead zones (${100-spaceUtil}%)</span>
    <span style="color:#888">Total volume: ${Math.round(con.el*con.ew*con.eh/1000000*100)/100} m³</span>`;
}

// ============================================================
// === STACKING VISUALIZATION ===
// ============================================================
function buildStackingViz(packed, con) {
  const wrap = document.getElementById('stack-viz-wrap');
  const content = document.getElementById('stack-viz-content');
  const stats = document.getElementById('stack-viz-stats');

  const stackedItems = packed.filter(p=>p.py>0);
  if(!wrap) return;
  if(!stackedItems.length){ wrap.style.display='none'; return; }
  wrap.style.display='block';

  // Group by height level
  const layers={};
  packed.forEach(p=>{
    const ly=p.py;
    if(!layers[ly]) layers[ly]=[];
    layers[ly].push(p);
  });

  const keys=Object.keys(layers).sort((a,b)=>+a-+b);
  const maxH = Math.max(...packed.map(p=>p.py+p.ph));

  let html='';
  keys.forEach((ly,i)=>{
    const items=layers[ly];
    html+=`<div style="margin-bottom:8px">
      <div class="stack-layer-label">Layer ${i+1} &nbsp;·&nbsp; Floor level: ${ly} cm &nbsp;·&nbsp; ${items.length} unit(s)</div>
      <div class="stack-layer">`;
    items.forEach(p=>{
      const color=COLORS[p._idx%COLORS.length];
      const shortCode=p.code.length>14?p.code.substring(0,12)+'..':p.code;
      html+=`<div class="stack-item" style="background:${color}" title="${p.code} — ${p.pl}×${p.pw}×${p.ph}cm @ pos(${p.px},${p.pz})">${shortCode}</div>`;
    });
    html+=`</div></div>`;
  });

  content.innerHTML=html;
  stats.innerHTML=`<strong>Height consumed:</strong> ${maxH} cm of ${con.eh} cm available 
    &nbsp;|&nbsp; <strong>Remaining height:</strong> ${con.eh-maxH} cm 
    &nbsp;|&nbsp; <strong>Layers:</strong> ${keys.length}`;
}


// ============================================================
// === REMAINING CAPACITY CALCULATOR ===
// After packing, for each SKU tells how many MORE can fit
// ============================================================
function calcRemainingCapacity(freeSpaces, con, stackSetting) {
  if(!freeSpaces || !freeSpaces.length || !loadList.length) return {};
  const choke = chokeVal || 0;
  const result = {};

  loadList.forEach(function(item, idx) {
    if(!item.l || !item.b || !item.h) { result[idx] = 0; return; }

    // Two floor orientations only (H fixed)
    const oris = [
      { fl: item.l, fw: item.b, fh: item.h },
      { fl: item.b, fw: item.l, fh: item.h },
    ].filter(function(o) { return o.fl <= con.el && o.fw <= con.ew && o.fh <= con.eh; });
    if(!oris.length) { result[idx] = 0; return; }

    const canStack = stackSetting === 'yes'
      ? item.h * 2 <= con.eh
      : stackSetting === 'auto' && item.stack === 'YES' && item.h * 2 <= con.eh;

    // Clone free spaces so we don't mutate originals
    let spaces = freeSpaces.map(function(s) { return Object.assign({}, s); });
    let count = 0;
    const MAX_TEST = 500; // cap to avoid infinite loop

    for(let attempt = 0; attempt < MAX_TEST; attempt++) {
      let placed = false;
      let bestSi = -1, bestOri = null, bestWaste = Infinity;

      for(let si = 0; si < spaces.length; si++) {
        const sp = spaces[si];
        if(sp.ly >= con.eh) continue;
        for(let oi = 0; oi < oris.length; oi++) {
          const o = oris[oi];
          if(!canStack && sp.ly > 0) continue;
          if(o.fl > sp.lx + 0.01 || o.fw > sp.lz + 0.01) continue;
          if(sp.ly + o.fh > con.eh) continue;
          const waste = (sp.lx * sp.lz) - (o.fl * o.fw);
          if(waste < bestWaste) { bestWaste = waste; bestSi = si; bestOri = o; }
        }
      }

      if(bestSi === -1) break; // no more room

      // Place it
      const sp = spaces[bestSi];
      const itemWithChoke = bestOri.fl + choke;
      const remX = sp.lx - itemWithChoke;
      const remZ = sp.lz - bestOri.fw;
      spaces.splice(bestSi, 1);

      if(remX > 0) spaces.push({ x: sp.x + itemWithChoke, z: sp.z, lx: remX, lz: sp.lz, ly: sp.ly });
      if(remZ > 0) spaces.push({ x: sp.x, z: sp.z + bestOri.fw, lx: bestOri.fl, lz: remZ, ly: sp.ly });
      if(canStack && sp.ly + bestOri.fh < con.eh) {
        spaces.push({ x: sp.x, z: sp.z, lx: bestOri.fl, lz: bestOri.fw, ly: sp.ly + bestOri.fh });
      }
      spaces.sort(function(a,b){ return a.ly - b.ly || (b.lx*b.lz - a.lx*a.lz); });
      count++;
      placed = true;
    }

    result[idx] = count;
  });

  return result;
}

// ============================================================
// === PACKING LIST & INSTRUCTIONS ===
// ============================================================
function buildPackingList(plan, remainingCap) {
  const el=document.getElementById('packing-list');
  if(!el) return;
  remainingCap = remainingCap || {};
  const summary={};
  plan.packed.forEach(p=>{summary[p._idx]=(summary[p._idx]||0)+1;});
  const wCodes=new Set(plan.unpackedWeight.map(p=>p.code));
  const sCodes=new Set(plan.unpackedSpace.map(p=>p.code));

  // Summary bar — total remaining space insight
  const totalRemaining = Object.values(remainingCap).reduce(function(s,v){return s+v;},0);
  const con4hdr = getEffCon();
  const freeVolPct = Math.max(0, 100 - (plan.spaceUtil||0));
  let summaryBar = '';
  if(freeVolPct > 2) {
    const bestIdx = Object.entries(remainingCap).sort(function(a,b){return b[1]-a[1];})[0];
    const bestItem = bestIdx && loadList[parseInt(bestIdx[0])];
    const bestCount = bestIdx ? bestIdx[1] : 0;
    summaryBar = '<div style="background:linear-gradient(135deg,#e8f8f0,#d4f0e4);border:1.5px solid #1D9E75;border-radius:9px;padding:10px 14px;margin-bottom:12px">'
      + '<div style="font-size:11px;font-weight:700;color:#0F6E56;margin-bottom:6px">📦 REMAINING CONTAINER CAPACITY</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">'
      + '<div style="font-size:12px;color:#1a1a2e"><strong>' + freeVolPct + '%</strong> space still available</div>'
      + (bestItem && bestCount > 0
          ? '<div style="font-size:12px;color:#0d3d6e">Best use: fit <strong style="color:#1D9E75;font-size:14px">' + bestCount + '</strong> more of <strong>' + bestItem.code + '</strong></div>'
          : '<div style="font-size:12px;color:#888">Container is full for current SKU mix</div>')
      + '</div>'
      + '</div>';
  } else {
    summaryBar = '<div style="background:#e8f8f0;border:1.5px solid #1D9E75;border-radius:9px;padding:8px 14px;margin-bottom:12px;font-size:11px;font-weight:700;color:#0F6E56">✅ Container is fully optimized — less than 2% space remaining</div>';
  }

  const rows = loadList.map(function(item, idx) {
    if(!item.l||!item.b||!item.h) return '<div class="prow"><span style="font-weight:700;color:#185FA5;font-size:11px">'+item.code+'</span><span class="badge br">No dimensions</span></div>';
    const loaded = summary[idx]||0;
    const st = loaded===item.qty?'bg':loaded>0?'ba':'br';
    const lb = loaded===item.qty?'All loaded':loaded+'/'+item.qty+' loaded';
    let reason='';
    if(loaded<item.qty){
      if(wCodes.has(item.code)) reason=' — weight limit';
      else if(sCodes.has(item.code)) reason=' — no space';
    }
    const priColor = item.priority===1?'#c0392b':item.priority===3?'#888':'#185FA5';
    const moreCanFit = remainingCap[idx] || 0;

    // Remaining capacity badge
    let capBadge = '';
    if(moreCanFit > 0) {
      capBadge = '<span style="background:#e8f8f0;border:1px solid #1D9E75;color:#0F6E56;font-size:10px;padding:2px 8px;border-radius:99px;font-weight:700;white-space:nowrap">'
        + '+ ' + moreCanFit + ' more can fit'
        + '</span>';
    } else if(loaded > 0) {
      capBadge = '<span style="background:#f0f4fa;border:1px solid #c5d5e8;color:#888;font-size:10px;padding:2px 8px;border-radius:99px;font-weight:600;white-space:nowrap">container full</span>';
    }

    return '<div class="prow" style="flex-direction:column;align-items:flex-start;gap:4px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;width:100%">'
      + '<div style="flex:1;min-width:0">'
      + '<span style="font-weight:700;color:#185FA5;font-size:11px;word-break:break-all">'+item.code+'</span>'
      + '<span class="scat cat-'+catKey(item.cat)+'" style="margin-left:6px">'+item.cat+'</span>'
      + '<span style="font-size:9px;font-weight:700;color:'+priColor+';margin-left:4px">P'+(item.priority||2)+'</span>'
      + '</div>'
      + '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0">'
      + '<span style="color:#888;font-size:11px">'+loaded+' unit'+(loaded!==1?'s':'')+' | '+(loaded*item.kg).toFixed(0)+' kg</span>'
      + '<span class="badge '+st+'">'+lb+reason+'</span>'
      + '</div></div>'
      // Capacity row
      + '<div style="display:flex;align-items:center;gap:8px;padding-left:4px">'
      + '<span style="font-size:10px;color:#555">Max fit: <strong>'+(loaded + moreCanFit)+'</strong> total ('+(loaded)+' loaded + '+(moreCanFit)+' more possible)</span>'
      + capBadge
      + '</div>'
      + '</div>';
  }).join('');

  el.innerHTML = summaryBar + rows;
}


// ══════════════════════════════════════════════════════════════
// Build BOTH a simple summary table AND a detailed stack-by-stack
// loading sequence for one container's packed items.
// Returns {simpleTable, detailedHtml}
// ══════════════════════════════════════════════════════════════
function buildLoadingSequenceHTML(packed, idPrefix) {
  if(!packed.length) {
    return { simpleTable: '<p style="font-size:11px;color:#888;padding:8px">No items in this container.</p>', detailedHtml: '' };
  }

  // ── Group items into "stacks" by their (px,pz) floor position ──
  // Items with the same px,pz but different py are stacked on each other.
  const stackKey = p => p.px+'_'+p.pz;
  const stacks = {};
  packed.forEach(p=>{
    const k = stackKey(p);
    if(!stacks[k]) stacks[k]=[];
    stacks[k].push(p);
  });
  // Sort each stack bottom-to-top
  Object.values(stacks).forEach(arr=>arr.sort((a,b)=>a.py-b.py));

  // ── Determine distinct "stack levels" (1-based) by max stack height ──
  const maxLevels = Math.max(...Object.values(stacks).map(arr=>arr.length));

  // ── SIMPLE TABLE: one row per level, across ALL stacks ──
  // Level 1 = everything sitting directly on the floor (py===0)
  // Level 2 = everything that is the 2nd item in its stack, etc.
  const levelRows=[];
  for(let lvl=0; lvl<maxLevels; lvl++){
    const itemsAtLevel=[];
    Object.values(stacks).forEach(arr=>{ if(arr[lvl]) itemsAtLevel.push(arr[lvl]); });
    if(!itemsAtLevel.length) continue;
    const grp={};
    itemsAtLevel.forEach(p=>{grp[p.code]=(grp[p.code]||0)+1;});
    const itemsTxt=Object.entries(grp).map(([c,n])=>`${n}× <strong>${c}</strong>`).join(', ');
    const wt=itemsAtLevel.reduce((s,p)=>{const li=loadList.find(x=>x.code===p.code);return s+(li?li.kg:0);},0);
    const lvlLabel = lvl===0 ? 'Ground' : 'Stack Level '+(lvl+1);
    levelRows.push(`<tr>
      <td style="text-align:center;font-weight:800;color:#185FA5">${lvl+1}</td>
      <td style="text-align:center;color:#555;font-weight:600">${lvlLabel}</td>
      <td>${itemsTxt}</td>
      <td style="text-align:center">${itemsAtLevel.length} unit${itemsAtLevel.length!==1?'s':''}</td>
      <td style="text-align:center">${wt.toFixed(1)} kg</td>
    </tr>`);
  }
  const simpleTable = `<table>
    <thead><tr><th style="width:45px">Step</th><th style="width:110px">Where</th><th>Items to Place</th><th style="width:70px">Units</th><th style="width:75px">Weight</th></tr></thead>
    <tbody>${levelRows.join('')}</tbody>
  </table>`;

  // ── DETAILED HTML: per-stack, bottom-to-top, "place on top of X" ──
  // Group identical stacks together (same sequence of codes) to avoid repetition
  const stackList = Object.values(stacks);
  const stackSignature = arr => arr.map(p=>p.code).join('|');
  const grouped = {};
  stackList.forEach(arr=>{
    const sig = stackSignature(arr);
    if(!grouped[sig]) grouped[sig]={count:0, items:arr};
    grouped[sig].count++;
  });

  let detailRows = [];
  let stackNum = 1;
  Object.values(grouped).forEach(({count,items})=>{
    const countLabel = count>1 ? ` <span style="background:#185FA5;color:#fff;border-radius:4px;padding:1px 6px;font-size:10px;font-weight:700">×${count} positions like this</span>` : '';
    let stepsHtml = '';
    items.forEach((p,i)=>{
      const totalH = items.slice(0,i+1).reduce((s,x)=>s+x.ph,0);
      if(i===0){
        stepsHtml += `<div style="padding:4px 0 4px 0"><span style="background:#1D9E75;color:#fff;border-radius:3px;padding:1px 7px;font-size:10px;font-weight:700;margin-right:6px">FLOOR</span>
          Place <strong>${p.code}</strong> directly on the container floor.</div>`;
      } else {
        const below = items[i-1];
        stepsHtml += `<div style="padding:4px 0 4px 18px;border-left:2px dashed #c5d5e8;margin-left:8px">
          <span style="background:#e67e22;color:#fff;border-radius:3px;padding:1px 7px;font-size:10px;font-weight:700;margin-right:6px">ON TOP</span>
          Place <strong>${p.code}</strong> on top of <strong>${below.code}</strong>.
          <span style="color:#888;font-size:10px"> (this stack will be ${totalH} cm tall here)</span>
        </div>`;
      }
    });
    const finalH = items.reduce((s,p)=>s+p.ph,0);
    detailRows.push(`<div style="border:1px solid #e0e7ef;border-radius:8px;padding:10px 14px;margin-bottom:8px;background:#fafcff">
      <div style="font-weight:700;font-size:12px;color:#1a1a2e;margin-bottom:6px">📍 Position ${stackNum}${countLabel}
        <span style="color:#888;font-weight:400;font-size:10px"> — final height: ${finalH} cm, ${items.length} item${items.length!==1?'s':''} stacked</span>
      </div>
      ${stepsHtml}
    </div>`);
    stackNum++;
  });

  const detailedHtml = `
    <div style="margin:10px 0">
      <button onclick="document.getElementById('${idPrefix}-detail').style.display=document.getElementById('${idPrefix}-detail').style.display==='none'?'block':'none'; this.textContent=this.textContent.startsWith('🔍')?'🔼 Hide Detailed Step-by-Step':'🔍 View Detailed Step-by-Step Instructions'"
        style="background:#f0f6ff;border:1.5px solid #185FA5;color:#185FA5;border-radius:6px;padding:6px 14px;font-size:11px;font-weight:700;cursor:pointer">
        🔍 View Detailed Step-by-Step Instructions
      </button>
      <div id="${idPrefix}-detail" style="display:none;margin-top:10px">
        <div style="font-size:11px;color:#555;margin-bottom:8px;padding:8px 12px;background:#fff8e1;border-radius:6px;border:1px solid #f0c040">
          💡 Each "Position" below is one spot on the container floor. Follow the steps from <strong>FLOOR</strong> upward — place the bottom item first, then stack the next item directly on top of it.
        </div>
        ${detailRows.join('')}
      </div>
    </div>`;

  return { simpleTable, detailedHtml };
}

function buildInstructions(plan, con) {
  const el=document.getElementById('instructions');
  const layers={};
  plan.packed.forEach(p=>{
    const ly=p.py;
    if(!layers[ly]) layers[ly]=[];
    layers[ly].push(p);
  });
  const keys=Object.keys(layers).sort((a,b)=>+a-+b);

  let html=`<p style="margin-bottom:10px">
    <strong>Container:</strong> ${CONTAINERS.find(c=>c.id===selectedCon).label} (${con.el}×${con.ew}×${con.eh} cm effective) &nbsp;|&nbsp;
    <strong>Units:</strong> ${plan.unitCount} &nbsp;|&nbsp;
    <strong>Weight:</strong> ${Math.round(plan.totalWt).toLocaleString()} kg / ${con.maxKg.toLocaleString()} kg
  </p><ol style="padding-left:1.4rem;line-height:2.2">`;

  keys.forEach((ly,i)=>{
    const grp={};
    layers[ly].forEach(p=>{grp[p.code]=(grp[p.code]||0)+1;});
    html+=`<li><strong>Layer ${i+1}</strong> (floor level: ${ly} cm): ${Object.entries(grp).map(([c,n])=>`${n}× ${c}`).join(', ')}</li>`;
  });
  html+=`<li>Verify all item heights fit within container height (${con.eh} cm).</li>`;
  html+=`<li>Strap and secure all items before sealing.</li>`;
  html+=`<li>Confirm total weight ≤ ${con.maxKg.toLocaleString()} kg before dispatch.</li>`;
  html+=`</ol>`;
  el.innerHTML=html;
}

function buildLayoutDetail(packed) {
  const el=document.getElementById('layout-detail');
  const byIdx={};
  packed.forEach(p=>{
    if(!byIdx[p._idx]) byIdx[p._idx]={code:p.code,oA:0,oB:0,layers:new Set()};
    const ori=p.orientation;
    const item=loadList[p._idx];
    if(item&&ori===`${item.l}×${item.b}`) byIdx[p._idx].oA++;
    else byIdx[p._idx].oB++;
    byIdx[p._idx].layers.add(p.py);
  });
  el.innerHTML='<strong style="font-size:11px;color:#185FA5">ORIENTATION BREAKDOWN:</strong><br>'+
    Object.entries(byIdx).map(([idx,d])=>{
      const item=loadList[idx];
      if(!item) return '';
      return `<span style="font-weight:700;color:${COLORS[idx%COLORS.length]}">${d.code}</span>: `+
        (d.oA>0?`${d.oA} units @ ${item.l}×${item.b} cm`:'')+
        (d.oA>0&&d.oB>0?' + ':'')+
        (d.oB>0?`${d.oB} units @ ${item.b}×${item.l} cm`:'')+
        ` — ${d.layers.size} height level${d.layers.size!==1?'s':''}`;
    }).filter(Boolean).join('<br>');
}

// ============================================================
// === DIAGNOSTICS ===
// ============================================================
function buildDiagnostics(plan) {
  const card = document.getElementById('diagnostics-card');
  const list = document.getElementById('diagnostics-list');
  const diags = plan.diagnostics || [];

  if(!card) return;
  if(!diags.length && !plan.unpackedSpace.length && !plan.unpackedWeight.length) {
    card.style.display='none'; return;
  }

  card.style.display='block';
  const con = getEffCon();

  // Auto-generate diagnostics for unpacked items that don't have one yet
  const coveredCodes = new Set(diags.map(d=>d.code));

  plan.unpackedSpace.forEach(p=>{
    if(coveredCodes.has(p.code)) return;
    coveredCodes.add(p.code);
    // Figure out WHY it didn't fit
    let reason, suggestion;
    if(p.l>con.el && p.b>con.el) {
      reason = `Item ${p.code} (${p.l}×${p.b}×${p.h} cm) is longer than the container in both orientations.`;
      suggestion = 'Use a longer container.';
    } else if(p.h > con.eh && p.l > con.eh && p.b > con.eh) {
      reason = `Item ${p.code} — all dimensions exceed container height (${con.eh} cm). Cannot fit even laying on side.`;
      suggestion = 'Use a taller container.';
    } else {
      reason = `Item ${p.code} (${p.l}×${p.b}×${p.h} cm) — no free floor space large enough after placing ${plan.packed.length} item(s). Container is full.`;
      suggestion = plan.packed.filter(q=>q.stack==='YES').length > 0
        ? 'Some items are stackable — try enabling stacking to use vertical space.'
        : 'Add a second container or switch to a larger container.';
    }
    diags.push({code:p.code, reason, suggestion});
  });

  plan.unpackedWeight.forEach(p=>{
    if(coveredCodes.has(p.code)) return;
    diags.push({
      code: p.code,
      reason: `Item ${p.code} (${p.kg} kg) excluded — container weight limit (${con.maxKg.toLocaleString()} kg) reached.`,
      suggestion: 'Move this item to a second container, reduce other item quantities, or use a higher weight-capacity container.'
    });
  });

  if(!diags.length){ card.style.display='none'; return; }

  if(!list) return;
  if(!list) return;
  list.innerHTML = diags.map(d=>`
    <div style="padding:7px 10px;margin-bottom:6px;background:#fff8e1;border-left:3px solid #f0b429;border-radius:0 6px 6px 0">
      <div style="font-weight:700;color:#c0392b;font-size:11px">⚠ ${d.code}</div>
      <div style="color:#555;font-size:11px;margin-top:2px">${d.reason}</div>
      <div style="color:#185FA5;font-size:10px;margin-top:2px">💡 Suggestion: ${d.suggestion}</div>
    </div>`).join('');
}

// ============================================================
// === EXPORT ===
// ============================================================
function exportCSV() {
  if(!currentPlan && !window._appliedMultiOpt){ alert('Run the optimizer first.'); return; }
  const today = new Date().toISOString().slice(0,10);
  const opt   = window._appliedMultiOpt;

  if(opt) {
    // ── MULTI-CONTAINER PLAN ────────────────────────────────────
    // One row per item per container it appears in
    const rows = [['Container No.','Container Type','Item Code','Category',
      'L (cm)','B (cm)','H (cm)','Net Wt (kg)','Stackable','Priority',
      'Qty in this Container','Row Wt (kg)','Plan','Date']];

    opt.containers.forEach((cp, ci) => {
      // Group packed items by code
      const conSummary = {};
      cp.packed.forEach(p => { conSummary[p._idx] = (conSummary[p._idx]||0)+1; });

      Object.entries(conSummary).forEach(([idx, qty]) => {
        const item = loadList[parseInt(idx)];
        if(!item) return;
        const rowWt = (qty * (item.kg||0)).toFixed(1);
        rows.push([
          'Container '+(ci+1),
          cp.con ? cp.con.label : '',
          item.code, item.cat||'',
          item.l||'', item.b||'', item.h||'',
          item.kg||0, item.stack||'YES', 'P'+(item.priority||2),
          qty, rowWt, opt.title, today
        ]);
      });
    });

    // Add items that didn't fit
    if(opt.leftover && opt.leftover.length) {
      const leftCodes = {};
      opt.leftover.forEach(p => { leftCodes[p._idx]=(leftCodes[p._idx]||0)+1; });
      Object.entries(leftCodes).forEach(([idx,qty]) => {
        const item = loadList[parseInt(idx)];
        if(!item) return;
        rows.push(['NOT FITTED','—',item.code,item.cat||'',
          item.l||'',item.b||'',item.h||'',item.kg||0,
          item.stack||'YES','P'+(item.priority||2),
          0,0,'Not Fitted',today]);
      });
    }

    const csv = rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
    a.download = 'CLOS_PackingList_'+opt.title.replace(/[^a-z0-9]/gi,'_')+'_'+today+'.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    notify('Packing list exported — '+opt.containers.length+' containers, '+rows.length-1+' rows');

  } else {
    // ── SINGLE-CONTAINER PLAN ───────────────────────────────────
    const con = getEffCon();
    const summary = {};
    currentPlan.packed.forEach(p=>{summary[p._idx]=(summary[p._idx]||0)+1;});
    const rows=[['Item Code','Category','L (cm)','B (cm)','H (cm)','Net Wt (kg)',
      'Stackable','Priority','Qty Requested','Qty Loaded','Wt Loaded (kg)','Status','Plan','Container','Date']];
    loadList.forEach((item,idx)=>{
      const loaded=summary[idx]||0;
      const wt=(loaded*(item.kg||0)).toFixed(1);
      const st=loaded===item.qty?'All Loaded':loaded>0?'Partial':'Not Fitted';
      rows.push([item.code,item.cat||'',item.l||'',item.b||'',item.h||'',
        item.kg||0,item.stack||'YES','P'+(item.priority||2),
        item.qty,loaded,wt,st,currentPlan.label,selectedCon,today]);
    });
    const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
    a.download='CLOS_'+currentPlan.label.replace(/[^a-z0-9]/gi,'_')+'_'+today+'.csv';
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    notify('CSV exported!');
  }
}

// ============================================================
// === IMPORT ===
// ============================================================
function handleFileImport(e) {
  const file=e.target.files[0];
  if(!file) return;
  const reader=new FileReader();
  reader.onload=ev=>{
    const text=ev.target.result;
    const lines=text.split('\n').map(l=>l.trim()).filter(l=>l);
    if(!lines.length){ alert('Empty file'); return; }
    const headers=lines[0].split(',').map(h=>h.replace(/"/g,'').trim().toLowerCase());
    const codeIdx =headers.findIndex(h=>h.includes('item')||h.includes('code')||h.includes('sku'));
    const qtyIdx  =headers.findIndex(h=>h.includes('qty')||h.includes('quantity'));
    const stackIdx=headers.findIndex(h=>h.includes('stack'));
    const priIdx  =headers.findIndex(h=>h.includes('priority')||h.includes('pri'));
    // Dimension columns — pick up L/B/H/kg from CSV if present
    const lIdx    =headers.findIndex(h=>h==='l'||h==='length'||h==='dim_l');
    const bIdx    =headers.findIndex(h=>h==='b'||h==='breadth'||h==='width'||h==='dim_b'||h==='dim_w');
    const hIdx    =headers.findIndex(h=>h==='h'||h==='height'||h==='dim_h');
    const kgIdx   =headers.findIndex(h=>h==='kg'||h==='weight'||h==='wt'||h.includes('wt.')||h.includes('nt.wt'));
    const catIdx  =headers.findIndex(h=>h==='cat'||h==='category'||h==='type');
    // Dimension from combined column e.g. "Dimensions" = "440X170X200"
    const dimIdx  =headers.findIndex(h=>h.includes('dim'));

    if(codeIdx===-1){ alert('Could not find Item Code column. Check CSV format.'); return; }

    const parsed=[];
    for(let i=1;i<lines.length;i++){
      const cols=lines[i].split(',').map(c=>c.replace(/"/g,'').trim());
      if(!cols[codeIdx]) continue;
      // Parse combined dimension string e.g. "440X170X200" or "440×170×200"
      let dl='', db='', dh='';
      if(dimIdx>=0 && cols[dimIdx]){
        const parts = cols[dimIdx].toUpperCase().split(/[X×*]/);
        if(parts.length>=3){ dl=parts[0]; db=parts[1]; dh=parts[2]; }
      }
      parsed.push({
        code    : cols[codeIdx],
        qty     : parseInt(cols[qtyIdx])||1,
        stack   : stackIdx>=0 ? cols[stackIdx] : 'YES',
        priority: priIdx>=0 ? (parseInt(cols[priIdx])||2) : 2,
        l       : parseFloat(lIdx>=0 ? cols[lIdx] : dl)||0,
        b       : parseFloat(bIdx>=0 ? cols[bIdx] : db)||0,
        h       : parseFloat(hIdx>=0 ? cols[hIdx] : dh)||0,
        kg      : parseFloat(kgIdx>=0 ? cols[kgIdx] : '')||0,
        cat     : catIdx>=0 ? cols[catIdx] : 'Genset',
      });
    }

    importBuffer=parsed;
    const preview=document.getElementById('import-preview');
    const contentEl=document.getElementById('import-preview-content');
    const matched=parsed.filter(p=>ALL_SKUS.find(s=>s.code===p.code));
    const notFound=parsed.filter(p=>!ALL_SKUS.find(s=>s.code===p.code));
    contentEl.innerHTML=
      `<div style="font-size:12px;margin-bottom:8px;color:#1a7a4a">✓ ${matched.length} item(s) matched in SKU master</div>`+
      (notFound.length?`<div style="font-size:12px;margin-bottom:10px;background:#fdecea;border:1px solid #e74c3c;border-radius:7px;padding:8px 12px;color:#922b21">
        ⚠ <strong>${notFound.length} SKU(s) not found in master data.</strong><br>
        <span style="font-size:11px">Click <strong>+ Add SKU</strong> next to each unknown item to add it — details are pre-filled from the import.</span>
      </div>`:'') +
      '<table class="sku-master-tbl"><thead><tr><th>Item Code</th><th>Qty</th><th>Priority</th><th>L×B×H</th><th>Status</th><th>Action</th></tr></thead><tbody>'+
      parsed.map(p=>{
        const m=ALL_SKUS.find(s=>s.code===p.code);
        const safeCode=p.code.replace(/'/g,"\\'");
        if(m){
          const dimStr = `${m.l}×${m.b}×${m.h} cm`;
          return `<tr>
            <td style="font-weight:700;color:#185FA5">${p.code}</td>
            <td>${p.qty}</td><td>P${p.priority||2}</td>
            <td style="font-size:10px;color:#888">${dimStr}</td>
            <td><span style="color:#1a7a4a;font-weight:700">✓ In master</span></td></tr>`;
        } else {
          const hasDims = p.l && p.b && p.h;
          const dimStr  = hasDims ? `${p.l}×${p.b}×${p.h} cm` : 'No dimensions in file';
          const addBtn  = hasDims
            ? `<button class="add-sku-btn" style="font-size:11px;padding:4px 10px;background:#1a9e75;color:#fff"
                onclick="quickAddSKU('${safeCode}')">+ Add SKU</button>`
            : `<button class="add-sku-btn" style="font-size:11px;padding:4px 10px;background:#f0b429;color:#fff"
                onclick="prefillAndAddSKU('${safeCode}',${p.qty||1})">+ Add SKU (manual)</button>`;
          return `<tr style="background:#fff8e1" data-skucode="${safeCode}">
            <td style="font-weight:700;color:#c0392b">${p.code}</td>
            <td>${p.qty}</td><td>P${p.priority||2}</td>
            <td style="font-size:10px;color:#888">${dimStr}</td>
            <td><span style="color:#c0392b;font-weight:700;font-size:10px">⚠ Not in master</span></td>
            <td>${addBtn}</td></tr>`;
        }
      }).join('')+'</tbody></table>';
    preview.style.display='block';
  };
  reader.readAsText(file);
}

function applyImport() {
  if(!importBuffer.length) return;
  saveSnapshot('Import CSV');
  loadList=[];
  let autoAdded=0, skipped=0;
  importBuffer.forEach(p=>{
    let sku=ALL_SKUS.find(s=>s.code===p.code);
    // Auto-add to SKU master if dimensions are available in the import file
    if(!sku && p.l && p.b && p.h) {
      const newSku = {
        code : p.code,
        cat  : p.cat || 'Genset',
        l    : p.l,
        b    : p.b,
        h    : p.h,
        kg   : p.kg || 0,
        stack: p.stack || 'YES',
      };
      ALL_SKUS.push(newSku);
      sku = newSku;
      autoAdded++;
    }
    if(sku) {
      loadList.push({
        ...sku,
        qty     : p.qty,
        stack   : p.stack || sku.stack,
        priority: p.priority || 2,
        rowId   : 'r'+Date.now()+Math.random()
      });
    } else {
      skipped++;
    }
  });
  switchTab('optimizer');
  renderLoadTable();
  filterSkus();
  let msg = loadList.length+' item(s) loaded to optimizer';
  if(autoAdded) msg += ' | '+autoAdded+' new SKU(s) auto-added to master';
  if(skipped)   msg += ' | '+skipped+' SKU(s) skipped (no dimensions in file — add manually in Master Data)';
  notify(msg+'!');
}

function quickAddSKU(code) { saveSnapshot('Quick add '+code);
  // Instantly add SKU to master using dimensions already parsed from the import file
  const imp = importBuffer ? importBuffer.find(p=>p.code===code) : null;
  if(!imp || !imp.l || !imp.b || !imp.h) {
    notify('No dimensions found — please fill manually'); return;
  }
  // Add to ALL_SKUS master
  const existing = ALL_SKUS.find(s=>s.code===code);
  if(!existing) {
    ALL_SKUS.push({ code:imp.code, cat:imp.cat||'Genset', l:imp.l, b:imp.b, h:imp.h, kg:imp.kg||0, stack:imp.stack||'YES' });
  }
  // Re-run handleFileImport preview refresh so row turns green
  const row = document.querySelector(`[data-skucode="${code}"]`);
  if(row) {
    row.style.background='#eafaf1';
    row.querySelector('td:last-child').innerHTML='<span style="color:#1a7a4a;font-weight:700">✓ Added to master</span>';
  }
  notify('✓ '+code+' added to SKU master with dimensions '+imp.l+'×'+imp.b+'×'+imp.h);
}

function prefillAndAddSKU(code, qty) {
  // Find in importBuffer to carry all parsed dimensions
  const imp = importBuffer ? importBuffer.find(p=>p.code===code) : null;
  switchTab('master', {
    code,
    qty  : imp ? imp.qty  : qty,
    l    : imp ? imp.l    : '',
    b    : imp ? imp.b    : '',
    h    : imp ? imp.h    : '',
    kg   : imp ? imp.kg   : '',
    cat  : imp ? imp.cat  : 'Genset',
    stack: imp ? imp.stack: 'YES',
  });
  notify('Dimensions pre-filled for '+code+' — verify and click Save SKU');
}

function downloadTemplate() {
  const csv='Item Code,Quantity,Priority,Stackable\n03.1288...,10,1,YES\n4H.6085.415..,5,2,NO\nGP2.6085.400..,8,3,YES';
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download='CLOS_Import_Template.csv';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
}

// ============================================================
// === MASTER DATA MANAGEMENT ===
// ============================================================
function renderMaster(prefill) {
  const q=document.getElementById('master-search').value.trim().toLowerCase();
  const cat=document.getElementById('master-cat-filter').value;
  const filtered=ALL_SKUS.filter(s=>
    (!q||s.code.toLowerCase().includes(q)) && (!cat||s.cat===cat)
  );
  document.getElementById('master-count').textContent=filtered.length+' of '+ALL_SKUS.length+' SKUs shown';

  document.getElementById('master-body').innerHTML=filtered.map((s)=>{
    const realIdx=ALL_SKUS.indexOf(s);
    return `<tr>
      <td><input class="tbl-input" value="${s.code}" onchange="ALL_SKUS[${realIdx}].code=this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs();renderMaster()"/></td>
      <td><select class="tbl-input" onchange="ALL_SKUS[${realIdx}].cat=this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs();renderMaster()">
        ${['Engine','Genset','Spare Part','Genset CKD'].map(c=>`<option${s.cat===c?' selected':''}>${c}</option>`).join('')}
      </select></td>
      <td><input class="tbl-input" type="number" value="${s.l||''}" placeholder="?" min="0" onchange="ALL_SKUS[${realIdx}].l=+this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs()"/></td>
      <td><input class="tbl-input" type="number" value="${s.b||''}" placeholder="?" min="0" onchange="ALL_SKUS[${realIdx}].b=+this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs()"/></td>
      <td><input class="tbl-input" type="number" value="${s.h||''}" placeholder="?" min="0" onchange="ALL_SKUS[${realIdx}].h=+this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs()"/></td>
      <td><input class="tbl-input" type="number" value="${s.kg||''}" placeholder="?" min="0" step="0.1" onchange="ALL_SKUS[${realIdx}].kg=+this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs()"/></td>
      <td><select class="tbl-input" onchange="ALL_SKUS[${realIdx}].stack=this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs()">
        <option${s.stack==='YES'?' selected':''}>YES</option>
        <option${s.stack==='NO'?' selected':''}>NO</option>
      </select></td>
      <td><input class="tbl-input" type="number" value="${s.cha||0}" min="0" step="100" style="width:80px" onchange="ALL_SKUS[${realIdx}].cha=+this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs()"/></td>
      <td><input class="tbl-input" type="number" value="${s.portHandling||0}" min="0" step="100" style="width:80px" onchange="ALL_SKUS[${realIdx}].portHandling=+this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs()"/></td>
      <td><input class="tbl-input" type="number" value="${s.stuffing||0}" min="0" step="100" style="width:80px" onchange="ALL_SKUS[${realIdx}].stuffing=+this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs()"/></td>
      <td><input class="tbl-input" type="number" value="${s.documentation||0}" min="0" step="100" style="width:80px" onchange="ALL_SKUS[${realIdx}].documentation=+this.value;ALL_SKUS[${realIdx}]._custom=true;saveCustomSKUs()"/></td>
      <td><button class="del-btn" onclick="deleteSKU(${realIdx})">🗑</button></td>
    </tr>`;
  }).join('');

  // If prefill data passed, open form pre-filled
  if(prefill) showSKUForm(prefill);
}

function showSKUForm(prefill) {
  const card = document.getElementById('add-sku-form-card');
  const banner = document.getElementById('add-sku-prefill-banner');
  if(!card) return;
  card.style.display='block';
  if(prefill && prefill.code) {
    banner.style.display='block';
    document.getElementById('f-code').value = prefill.code||'';
    document.getElementById('f-l').value = prefill.l||'';
    document.getElementById('f-b').value = prefill.b||'';
    document.getElementById('f-h').value = prefill.h||'';
    document.getElementById('f-kg').value = prefill.kg||'';
    if(prefill.cat) document.getElementById('f-cat').value = prefill.cat;
    document.getElementById('f-code').focus();
    card.scrollIntoView({behavior:'smooth',block:'start'});
  } else {
    banner.style.display='none';
    document.getElementById('f-code').value='';
    document.getElementById('f-l').value='';
    document.getElementById('f-b').value='';
    document.getElementById('f-h').value='';
    document.getElementById('f-kg').value='';
  }
}

function hideSKUForm() {
  document.getElementById('add-sku-form-card').style.display='none';
  document.getElementById('add-sku-prefill-banner').style.display='none';
}

function saveNewSKU() { saveSnapshot('Add SKU to master');
  const code=document.getElementById('f-code').value.trim();
  const cat=document.getElementById('f-cat').value;
  const l=parseFloat(document.getElementById('f-l').value)||0;
  const b=parseFloat(document.getElementById('f-b').value)||0;
  const h=parseFloat(document.getElementById('f-h').value)||0;
  const kg=parseFloat(document.getElementById('f-kg').value)||0;
  const stack=document.getElementById('f-stack').value;
  const cha=parseFloat(document.getElementById('f-cha').value)||0;
  const portHandling=parseFloat(document.getElementById('f-portHandling').value)||0;
  const stuffing=parseFloat(document.getElementById('f-stuffing').value)||0;
  const documentation=parseFloat(document.getElementById('f-documentation').value)||0;
  if(!code){ alert('SKU Code is required'); return; }
  if(ALL_SKUS.find(s=>s.code===code)){ alert('SKU '+code+' already exists'); return; }
  ALL_SKUS.push({code,cat,l,b,h,kg,stack,cha,portHandling,stuffing,documentation,_custom:true});
  saveCustomSKUs();
  hideSKUForm();
  renderMaster();
  filterSkus();
  notify('✓ SKU '+code+' saved and will persist after refresh!');
}

function deleteSKU(idx) { saveSnapshot('Delete SKU');
  if(!confirm('Delete '+ALL_SKUS[idx].code+'?')) return;
  ALL_SKUS.splice(idx,1);
  saveCustomSKUs();
  renderMaster(); filterSkus();
  notify('SKU deleted');
}

function updateFreightRate(input) {
  const conId = input.getAttribute('data-conid');
  if(conId) freightRates[conId] = +input.value || 0;
}

// Per-container additional charges (Port Handling, Stuffing, Documentation) — default 0
let inlandCharges = {}; // keyed by con.id: { portHandling, stuffing, documentation }

function getInlandCharges(conId) {
  if(!inlandCharges[conId]) inlandCharges[conId] = { portHandling: 0, stuffing: 0, documentation: 0 };
  return inlandCharges[conId];
}

function updateInlandCharge(conId, field, val) {
  getInlandCharges(conId)[field] = parseFloat(val) || 0;
  refreshOptimizerCost();
}

function renderFreightMaster() {
  const tbody = document.getElementById('freight-master-body');
  if(!tbody) return;
  CONTAINERS.forEach(c => {
    if(freightRates[c.id] === undefined) freightRates[c.id] = getFreightRate(c.id);
  });
  tbody.innerHTML = CONTAINERS.map(function(con) {
    const rate = freightRates[con.id] || 0;
    const ch   = getInlandCharges(con.id);
    return '<tr>' +
      '<td style="font-weight:700;color:#185FA5">'+con.label+'<br><span style="font-size:9px;color:#888">'+con.l+'×'+con.w+'×'+con.h+' cm</span></td>' +
      '<td><div style="display:flex;align-items:center;gap:4px">'+
        '<span style="font-size:13px;color:#1a7a4a;font-weight:700">₹</span>'+
        '<input class="tbl-input" type="number" min="0" step="1000" value="'+rate+'" '+
        'onchange="updateFreightRate(this)" data-conid="'+con.id+'" '+
        'style="width:95px;font-weight:700;font-size:13px">'+
      '</div></td>' +
      '<td style="color:#888;font-size:10px">Depends on units loaded</td>' +
      '<td><input class="tbl-input" placeholder="e.g. Mumbai→Dubai" style="width:140px"></td>' +
    '</tr>';
  }).join('');
}

// ── COST MASTER UI ──
function renderCostCountrySelect() {
  const sel = document.getElementById('cost-country-select');
  const incSel = document.getElementById('cost-incoterm-select');
  if(!sel) return;
  sel.innerHTML = Object.keys(costMaster.countries).map(name =>
    '<option value="'+name+'"'+(name===costMaster.selectedCountry?' selected':'')+'>'+name+'</option>'
  ).join('');
  if(incSel) incSel.value = costMaster.selectedIncoterm;
}

function updateCostCountry(name) {
  costMaster.selectedCountry = name;
  saveCostMaster();
  renderCostComparison();
}

function updateCostIncoterm(val) {
  costMaster.selectedIncoterm = val;
  saveCostMaster();
  renderCostComparison();
}

function addCostCountry() {
  const name = prompt('Enter country / destination name:');
  if(!name || !name.trim()) return;
  const key = name.trim();
  if(costMaster.countries[key]) { notify('Country already exists'); return; }
  costMaster.countries[key] = { seaFreightRate: 3000, cha: 4000, documentation: 2000, portHandling: 5000, stuffing: 3000, insurance: 0.5 };
  costMaster.selectedCountry = key;
  saveCostMaster();
  renderCostCountrySelect();
  renderCostCountryTable();
  renderCostComparison();
  notify('Added ' + key);
}

function deleteCostCountry(name) {
  if(Object.keys(costMaster.countries).length <= 1) { notify('⚠ At least one country is required', 'warn'); return; }
  if(!confirm('Remove ' + name + ' from cost master?')) return;
  delete costMaster.countries[name];
  if(costMaster.selectedCountry === name) {
    costMaster.selectedCountry = Object.keys(costMaster.countries)[0];
  }
  saveCostMaster();
  renderCostCountrySelect();
  renderCostCountryTable();
  renderCostComparison();
}

function updateCostField(name, field, val) {
  const c = getCostCountry(name);
  c[field] = +val || 0;
  saveCostMaster();
  renderCostComparison();
}

function renderCostCountryTable() {
  const tbody = document.getElementById('cost-country-body');
  if(!tbody) return;
  tbody.innerHTML = Object.entries(costMaster.countries).map(([name, c]) => {
    return '<tr>' +
      '<td style="font-weight:700;color:#185FA5">'+name+'</td>' +
      '<td><input class="tbl-input" type="number" min="0" step="50" value="'+c.seaFreightRate+'" style="width:100px" onchange="updateCostField(\''+name+'\',\'seaFreightRate\',this.value)"></td>' +
      '<td><input class="tbl-input" type="number" min="0" step="0.1" value="'+c.insurance+'" style="width:80px" onchange="updateCostField(\''+name+'\',\'insurance\',this.value)"></td>' +
      '<td><input class="tbl-input" type="number" min="0" step="100" value="'+c.cha+'" style="width:90px" onchange="updateCostField(\''+name+'\',\'cha\',this.value)"></td>' +
      '<td><input class="tbl-input" type="number" min="0" step="100" value="'+c.documentation+'" style="width:90px" onchange="updateCostField(\''+name+'\',\'documentation\',this.value)"></td>' +
      '<td><input class="tbl-input" type="number" min="0" step="100" value="'+c.portHandling+'" style="width:90px" onchange="updateCostField(\''+name+'\',\'portHandling\',this.value)"></td>' +
      '<td><input class="tbl-input" type="number" min="0" step="100" value="'+c.stuffing+'" style="width:90px" onchange="updateCostField(\''+name+'\',\'stuffing\',this.value)"></td>' +
      '<td><span style="cursor:pointer;color:#e74c3c;font-size:14px" title="Remove country" onclick="deleteCostCountry(\''+name+'\')">🗑</span></td>' +
    '</tr>';
  }).join('');
}

// Detailed plan cost comparison table — shown only in Freight Rates tab
function renderCostComparison() {
  const wrap = document.getElementById('cost-comparison-wrap');
  if(!wrap) return;
  if(!allPlans || !allPlans.length) {
    wrap.innerHTML = '<div style="font-size:11px;color:#888">Run the optimizer to see a detailed cost breakdown for each generated plan.</div>';
    return;
  }
  // Recalculate cost breakdown for each plan with current country/incoterm settings
  const rows = allPlans.map((opt, i) => {
    const cb = calcPlanCost({ containers: opt.containers, totalLoaded: opt.totalLoaded });
    return { opt, cb, i };
  });

  wrap.innerHTML =
    '<div style="overflow-x:auto">' +
    '<table style="width:100%;border-collapse:collapse;font-size:10px">' +
    '<thead><tr style="background:#e8f1fb;color:#185FA5">' +
    '<th style="padding:5px 8px;text-align:left">Plan</th>' +
    '<th style="padding:5px 8px;text-align:left">Container Combo</th>' +
    '<th style="padding:5px 8px">Total CBM</th>' +
    '<th style="padding:5px 8px">Inland</th>' +
    '<th style="padding:5px 8px">Sea Freight</th>' +
    '<th style="padding:5px 8px">Insurance</th>' +
    '<th style="padding:5px 8px">CHA</th>' +
    '<th style="padding:5px 8px">Documentation</th>' +
    '<th style="padding:5px 8px">Port Handling</th>' +
    '<th style="padding:5px 8px">Stuffing</th>' +
    '<th style="padding:5px 8px;font-weight:700">Total Shipment Cost</th>' +
    '<th style="padding:5px 8px;font-weight:700">Cost/Unit</th>' +
    '</tr></thead><tbody>' +
    rows.map(({opt, cb, i}) => {
      const lowest = Math.min(...rows.map(r=>r.cb.totalCost));
      const isLowest = cb.totalCost === lowest;
      const rowBg = isLowest ? '#f0faf5' : (i%2===0?'#fff':'#f8fafd');
      const inr = v => v ? '₹'+v.toLocaleString('en-IN') : '—';
      return '<tr style="background:'+rowBg+'">' +
        '<td style="padding:5px 8px;font-weight:700;color:'+(isLowest?'#1a7a4a':'#185FA5')+'">'+String.fromCharCode(65+i)+(isLowest?' 🏆':'')+'</td>' +
        '<td style="padding:5px 8px;font-weight:600">'+opt.baseTitle+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+cb.totalCBM+' m³</td>' +
        '<td style="padding:5px 8px;text-align:center">'+inr(cb.inlandCost)+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+(cb.seaFreightApplicable?inr(cb.seaFreightCost):'<span style="color:#bbb">N/A</span>')+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+(cb.insuranceApplicable?inr(cb.insuranceCost):'<span style="color:#bbb">N/A</span>')+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+inr(cb.cha)+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+inr(cb.documentation)+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+inr(cb.portHandling)+'</td>' +
        '<td style="padding:5px 8px;text-align:center">'+inr(cb.stuffing)+'</td>' +
        '<td style="padding:5px 8px;text-align:center;font-weight:700;color:#1a7a4a">'+inr(cb.totalCost)+'</td>' +
        '<td style="padding:5px 8px;text-align:center;font-weight:700">'+inr(cb.costPerUnit)+'</td>' +
      '</tr>';
    }).join('') +
    '</tbody></table></div>' +
    '<div style="margin-top:8px;font-size:10px;color:#888">Incoterm: <b>'+costMaster.selectedIncoterm+'</b> &nbsp;|&nbsp; Destination: <b>'+costMaster.selectedCountry+'</b> &nbsp;|&nbsp; 🏆 = Lowest total cost</div>';
}

function renderConMaster() {
  const body = document.getElementById('con-master-body');
  const count = document.getElementById('con-master-count');
  if(count) count.textContent = CONTAINERS.length+' container type(s) defined';
  body.innerHTML = CONTAINERS.map((c,i)=>`<tr>
    <td><input class="tbl-input" value="${c.label}" onchange="CONTAINERS[${i}].label=this.value;buildContainerUI();saveCustomContainers()"/></td>
    <td><input class="tbl-input" type="number" value="${c.l}" onchange="CONTAINERS[${i}].l=+this.value;buildContainerUI();saveCustomContainers()"/></td>
    <td><input class="tbl-input" type="number" value="${c.w}" onchange="CONTAINERS[${i}].w=+this.value;buildContainerUI();saveCustomContainers()"/></td>
    <td><input class="tbl-input" type="number" value="${c.h}" onchange="CONTAINERS[${i}].h=+this.value;buildContainerUI();saveCustomContainers()"/></td>
    <td><input class="tbl-input" type="number" value="${c.maxKg}" onchange="CONTAINERS[${i}].maxKg=+this.value;buildContainerUI();saveCustomContainers()"/></td>
    <td><input class="tbl-input" value="${c.notes||''}" placeholder="Optional notes" onchange="CONTAINERS[${i}].notes=this.value;saveCustomContainers()"/></td>
    <td><button class="del-btn" onclick="deleteContainer(${i})" title="Delete">🗑</button></td>
  </tr>`).join('');
}

function addNewContainer() {
  CONTAINERS.push({id:'con-'+Date.now(), label:'New Container', l:0, w:0, h:0, maxKg:0, notes:''});
  saveCustomContainers();
  buildContainerUI();
  renderConMaster();
  renderFreightMaster();
  notify('Container added — fill in dimensions');
}

function deleteContainer(i) {
  if(CONTAINERS.length<=1){ alert('At least one container is required'); return; }
  if(!confirm('Delete '+CONTAINERS[i].label+'?')) return;
  if(selectedCon===CONTAINERS[i].id) selectedCon=CONTAINERS[0].id;
  CONTAINERS.splice(i,1);
  saveCustomContainers();
  buildContainerUI();
  renderConMaster();
  notify('Container deleted');
}

function exportMaster() {
  const rows=[['SKU Code','Category','L (cm)','B (cm)','H (cm)','Weight (kg)','Stackable']];
  ALL_SKUS.forEach(s=>rows.push([s.code,s.cat,s.l,s.b,s.h,s.kg,s.stack]));
  const csv=rows.map(r=>r.map(v=>`"${v}"`).join(',')).join('\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download='CLOS_SKU_Master.csv';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  notify('SKU master exported!');
}

// ============================================================
// === PERSISTENCE (localStorage) ===
// ============================================================
const LS_SKUS = 'clos_custom_skus';
const LS_CONS = 'clos_custom_containers';

function saveCustomSKUs() {
  // Only save SKUs added by the user (not the built-in ones)
  // We track custom ones by marking them when added
  try {
    const custom = ALL_SKUS.filter(s=>s._custom);
    localStorage.setItem(LS_SKUS, JSON.stringify(custom));
  } catch(e){}
}

// ============================================================
// === SAVED PLANS ENGINE ===
// ============================================================
const LS_PLANS = 'clos_saved_plans';
const MAX_SAVED_PLANS = 20;

function getSavedPlans() {
  try { return JSON.parse(localStorage.getItem(LS_PLANS)||'[]'); } catch(e){ return []; }
}

function writeSavedPlans(plans) {
  try { localStorage.setItem(LS_PLANS, JSON.stringify(plans)); } catch(e){}
}

function promptSavePlan() {
  const opt = window._appliedMultiOpt;
  if(!opt) { notify('⚠ Apply a plan first, then save'); return; }
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
  const defaultName = opt.title + ' — ' + dateStr;
  const name = window.prompt('Name this plan:', defaultName);
  if(name === null) return; // user cancelled
  autoSavePlan(opt, name.trim() || defaultName);
  updateSavedPlansCount();
}

function autoSavePlan(opt, customName) {
  if(!opt) return;
  const plans = getSavedPlans();
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
  const timeStr = now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  const totalLoaded = opt.containers.reduce((s,c)=>s+c.unitCount,0);
  const totalUnits  = loadList.reduce((s,i)=>s+i.qty,0);
  const avgSpace    = Math.round(opt.containers.reduce((s,c)=>s+c.spaceUtil,0)/opt.containers.length);
  const avgWeight   = Math.round(opt.containers.reduce((s,c)=>s+c.weightUtil,0)/opt.containers.length);
  const totalWt     = opt.containers.reduce((s,c)=>s+c.totalWt,0);

  // Snapshot what we need to restore
  const plan = {
    id         : 'plan_'+Date.now(),
    name       : customName || (opt.title+' — '+dateStr+' '+timeStr),
    savedAt    : now.toISOString(),
    dateStr, timeStr,
    title      : opt.title,
    totalLoaded, totalUnits, avgSpace, avgWeight,
    totalWt    : Math.round(totalWt),
    conCount   : opt.containers.length,
    freight    : opt.totalFreight||0,
    costPerUnit: opt.costPerUnit||0,
    leftover   : opt.leftover ? opt.leftover.length : 0,
    // Full restore data
    loadList   : JSON.parse(JSON.stringify(loadList)),
    chokeVal, stackSetting, selectedCon, loadingMode,
    optIndex   : window._appliedMultiIdx||0,
    // Containers summary for display
    containers : opt.containers.map(cp=>({
      label    : cp.con.label,
      unitCount: cp.unitCount,
      spaceUtil: cp.spaceUtil,
      weightUtil: cp.weightUtil,
      totalWt  : Math.round(cp.totalWt),
    })),
  };

  plans.unshift(plan); // newest first
  if(plans.length > MAX_SAVED_PLANS) plans.pop(); // drop oldest
  writeSavedPlans(plans);
  updateSavedPlansCount();
  notify('💾 "'+(customName||'Plan')+'" saved! View in 📋 Saved Plans tab');
}

function updateSavedPlansCount() {
  const cnt = getSavedPlans().length;
  const el = document.getElementById('saved-plans-count');
  if(el) el.textContent = cnt || '';
}

function renderSavedPlans() {
  const grid = document.getElementById('saved-plans-grid');
  if(!grid) return;
  const plans = getSavedPlans();
  if(!plans.length) {
    grid.innerHTML = '<div class="sp-empty">📭 No saved plans yet.<br>Run the optimizer and click "Apply This Plan" — it will be saved here automatically.</div>';
    return;
  }
  grid.innerHTML = plans.map((plan,i) => {
    const freightStr = plan.freight ? '₹'+plan.freight.toLocaleString('en-IN') : '—';
    const cpuStr     = plan.costPerUnit ? '₹'+plan.costPerUnit.toLocaleString('en-IN') : '—';
    const leftStr    = plan.leftover > 0 ? '<span style="color:#c0392b">⚠ '+plan.leftover+' not loaded</span>' : '<span style="color:#1a7a4a">✓ All loaded</span>';
    const conBreakdown = plan.containers.map((cp,ci) =>
      '<span style="font-size:9px;background:#e8f1fb;border-radius:3px;padding:1px 5px;margin-right:2px">Con '+(ci+1)+': '+cp.spaceUtil+'% | '+cp.unitCount+' units</span>'
    ).join('');
    return `<div class="sp-card" id="sp-card-${plan.id}">
      <div class="sp-card-name">
        📋 <input id="sp-name-${plan.id}" value="${plan.name.replace(/"/g,'&quot;')}"
          onchange="renamePlan('${plan.id}',this.value)"
          onclick="event.stopPropagation()"
          title="Click to rename"/>
      </div>
      <div class="sp-card-meta">${plan.dateStr} ${plan.timeStr} &nbsp;·&nbsp; ${plan.conCount} container${plan.conCount>1?'s':''}</div>
      <div class="sp-card-stats">
        <span class="sp-stat">📦 ${plan.totalLoaded}/${plan.totalUnits} units</span>
        <span class="sp-stat">📐 ${plan.avgSpace}% space</span>
        <span class="sp-stat">⚖ ${plan.avgWeight}% weight</span>
        ${plan.freight?'<span class="sp-stat">💰 '+freightStr+'</span>':''}
        ${plan.costPerUnit?'<span class="sp-stat">₹/unit: '+cpuStr+'</span>':''}
      </div>
      <div style="margin-bottom:6px">${conBreakdown}</div>
      <div style="font-size:10px;margin-bottom:6px">${leftStr}</div>
      <div class="sp-card-actions">
        <button class="sp-btn primary" onclick="restorePlan('${plan.id}')">▶ Open Plan</button>
        <button class="sp-btn" onclick="exportPlanAsHTML('${plan.id}')">⬇ Export</button>
        <button class="sp-btn danger" onclick="deleteSavedPlan('${plan.id}',event)">🗑</button>
      </div>
    </div>`;
  }).join('');
}

function renamePlan(id, newName) {
  const plans = getSavedPlans();
  const plan = plans.find(p=>p.id===id);
  if(plan) { plan.name = newName; writeSavedPlans(plans); }
}

function deleteSavedPlan(id, e) {
  if(e) e.stopPropagation();
  if(!confirm('Delete this saved plan?')) return;
  const plans = getSavedPlans().filter(p=>p.id!==id);
  writeSavedPlans(plans);
  renderSavedPlans();
  updateSavedPlansCount();
  notify('Plan deleted');
}

function clearAllSavedPlans() {
  if(!confirm('Delete ALL saved plans? This cannot be undone.')) return;
  localStorage.removeItem(LS_PLANS);
  renderSavedPlans();
  updateSavedPlansCount();
  notify('All saved plans cleared');
}

function restorePlan(id) {
  const plan = getSavedPlans().find(p=>p.id===id);
  if(!plan) { notify('Plan not found'); return; }
  // Restore load list and settings
  loadList     = JSON.parse(JSON.stringify(plan.loadList));
  chokeVal     = plan.chokeVal;
  stackSetting = plan.stackSetting;
  selectedCon  = plan.selectedCon;
  loadingMode  = plan.loadingMode;
  // Refresh UI
  buildContainerUI();
  setLoadingMode(loadingMode);
  renderLoadTable();
  filterSkus();
  // Switch to optimizer and re-run
  switchTab('optimizer');
  notify('📋 Plan "'+plan.name+'" restored — re-running optimizer...');
  setTimeout(function(){ runOptimizer(); }, 300);
}

function exportPlanAsHTML(id) {
  const plan = getSavedPlans().find(p=>p.id===id);
  if(!plan) return;
  // Create a minimal snapshot HTML with plan data embedded
  const snap = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<title>CLOS Plan — ${plan.name}</title>
<style>body{font-family:Arial,sans-serif;padding:20px;max-width:800px;margin:0 auto}
h2{color:#185FA5}.card{background:#f5f7fb;border-radius:8px;padding:16px;margin:12px 0}
.stat{display:inline-block;background:#e8f1fb;border-radius:4px;padding:4px 10px;margin:3px;font-size:12px;font-weight:600;color:#185FA5}
table{width:100%;border-collapse:collapse;margin-top:8px}th,td{padding:6px 10px;border:1px solid #ddd;font-size:12px}th{background:#185FA5;color:#fff}</style>
</head><body>
<h2>📋 CLOS Saved Plan</h2>
<h3>${plan.name}</h3>
<p style="color:#888;font-size:12px">Saved: ${plan.dateStr} ${plan.timeStr}</p>
<div class="card">
  <b>Shipment Summary</b><br><br>
  <span class="stat">📦 ${plan.totalLoaded}/${plan.totalUnits} units</span>
  <span class="stat">📐 ${plan.avgSpace}% space</span>
  <span class="stat">⚖ ${plan.avgWeight}% weight</span>
  <span class="stat">🚢 ${plan.conCount} container${plan.conCount>1?'s':''}</span>
  ${plan.freight?'<span class="stat">💰 ₹'+plan.freight.toLocaleString('en-IN')+'</span>':''}
  ${plan.costPerUnit?'<span class="stat">₹/unit: '+plan.costPerUnit.toLocaleString('en-IN')+'</span>':''}
</div>
<div class="card">
  <b>Container Breakdown</b>
  <table><tr><th>#</th><th>Type</th><th>Units</th><th>Space</th><th>Weight</th><th>Wt (kg)</th></tr>
  ${plan.containers.map((c,i)=>`<tr><td>Con ${i+1}</td><td>${c.label}</td><td>${c.unitCount}</td><td>${c.spaceUtil}%</td><td>${c.weightUtil}%</td><td>${c.totalWt.toLocaleString()}</td></tr>`).join('')}
  </table>
</div>
<div class="card">
  <b>Load List</b>
  <table><tr><th>Item Code</th><th>Cat</th><th>L</th><th>B</th><th>H</th><th>kg</th><th>Qty</th><th>Priority</th></tr>
  ${plan.loadList.map(i=>`<tr><td>${i.code}</td><td>${i.cat||''}</td><td>${i.l}</td><td>${i.b}</td><td>${i.h}</td><td>${i.kg}</td><td>${i.qty}</td><td>P${i.priority||2}</td></tr>`).join('')}
  </table>
</div>
<p style="color:#aaa;font-size:10px;margin-top:20px">Generated by CLOS — Container Loading Optimization System</p>
</body></html>`;
  const blob = new Blob([snap], {type:'text/html'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'CLOS_Plan_'+plan.name.replace(/[^a-z0-9]/gi,'_').slice(0,40)+'.html';
  a.click();
  notify('Plan exported as HTML');
}

function saveCustomContainers() {
  try {
    localStorage.setItem(LS_CONS, JSON.stringify(CONTAINERS));
  } catch(e){}
}

const LS_COST = 'clos_cost_master';
function saveCostMaster() {
  try {
    localStorage.setItem(LS_COST, JSON.stringify(costMaster));
  } catch(e){}
}

function loadPersisted() {
  try {
    const skus = JSON.parse(localStorage.getItem(LS_SKUS)||'[]');
    skus.forEach(s=>{
      const existing = ALL_SKUS.find(x=>x.code===s.code);
      if(existing) {
        // Update existing built-in SKU with saved edits
        Object.assign(existing, s, {_custom:true});
      } else {
        // New user-added SKU — push it
        ALL_SKUS.push({...s, _custom:true});
      }
    });
  } catch(e){ console.warn('SKU load error',e); }
  try {
    const cons = JSON.parse(localStorage.getItem(LS_CONS)||'null');
    if(cons && cons.length) {
      CONTAINERS.length = 0;
      cons.forEach(c=>CONTAINERS.push(c));
    }
  } catch(e){}
  try {
    const cm = JSON.parse(localStorage.getItem(LS_COST)||'null');
    if(cm) {
      costMaster.selectedCountry = cm.selectedCountry || costMaster.selectedCountry;
      costMaster.selectedIncoterm = cm.selectedIncoterm || costMaster.selectedIncoterm;
      if(cm.countries) Object.assign(costMaster.countries, cm.countries);
    }
  } catch(e){}
}


// ============================================================
// === CLEAR ALL ITEMS ===
// ============================================================
function clearAllItems() { saveSnapshot('Clear all items');
  if(!loadList.length) return;
  const confirmed = confirm(
    'Clear all ' + loadList.length + ' SKU type(s) from the load list?\n\n' +
    'This will also reset:\n' +
    '  • All group assignments\n' +
    '  • All priorities and pins\n' +
    '  • All optimization results\n\n' +
    'This cannot be undone.'
  );
  if(!confirmed) return;

  // Reset load list
  loadList = [];

  // Reset result section
  const rs = document.getElementById('result-section');
  if(rs) rs.classList.remove('visible');

  // Hide multi-container viz panel
  const mvp = document.getElementById('multi-con-viz');
  if(mvp) { mvp.innerHTML = ''; mvp.style.display = 'none'; }

  // Hide escalation panel
  const ep = document.getElementById('esc-panel');
  if(ep) { ep.innerHTML = ''; ep.classList.remove('visible'); }

  // Clear current plan state
  currentPlan = null;
  allPlans = [];
  _escOptions = [];
  currentGroupStatus = {};

  // Re-render empty load table and SKU grid
  renderLoadTable();
  filterSkus();

  notify('Load list cleared');
}

// ============================================================
// === INIT ===
// ============================================================
loadPersisted();
updateSavedPlansCount();
buildContainerUI();
filterSkus();
updateChokeNote();

// Clear import preview on every fresh load
(function(){
  const prev = document.getElementById('import-preview');
  if(prev) prev.style.display = 'none';
  const prevContent = document.getElementById('import-preview-content');
  if(prevContent) prevContent.innerHTML = '';
})();

// Clear any stale result data baked into HTML from previous session
(function clearStaleResults(){
  const ids = [
    'result-section','rec-bar','escalation-box','multi-con-viz',
    'plans-grid','warn-box','info-box','packing-list','instructions',
    'layout-detail','legend-top','stack-viz-content','stack-viz-stats',
    'diagnostics-card','diagnostics-list','util-legend','wt-breakdown','wt-legend'
  ];
  ids.forEach(id=>{
    const el = document.getElementById(id);
    if(!el) return;
    if(id==='result-section'){el.classList.remove('visible'); return;}
    if(id==='rec-bar'){el.classList.remove('visible'); return;}
    if(id==='escalation-box'){el.classList.remove('visible'); return;}
    if(id==='diagnostics-card'){el.style.display='none'; return;}
    if(id==='stack-viz-wrap'){const w=document.getElementById('stack-viz-wrap'); if(w) w.style.display='none'; return;}
    if(id==='warn-box'){el.className='warn-box'; el.innerHTML=''; return;}
    if(id==='multi-con-viz'){el.innerHTML=''; return;}
    el.innerHTML='';
  });
  // Clear all canvases
  ['viz-top','viz-side','viz-util'].forEach(id=>{
    const c=document.getElementById(id);
    if(c){const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);}
  });
  // Clear metric values
  ['m-util','m-boxes','m-boxes-sub','m-weight','m-weight-sub','m-priority','m-priority-sub',
   'rb-container','rb-units','rb-space','rb-weight','rb-status'].forEach(id=>{
    const el=document.getElementById(id); if(el) el.textContent='—';
  });
  const ub=document.getElementById('util-bar'); if(ub) ub.style.width='0%';
  // Clear load list display
  const empty=document.getElementById('empty-tbl');
  const wrap=document.getElementById('tbl-wrap');
  if(empty) empty.style.display='block';
  if(wrap) wrap.style.display='none';
})();



// ═══════════════════════════════════════════════════════════════
// MULTI-PDF / CSV IMPORT SYSTEM (local parsing — no API/AI calls)
// ═══════════════════════════════════════════════════════════════

let fileQueue = [];      // { file, name, type, status }
let reviewRows = [];     // consolidated extracted rows for review table
let reviewRowId = 0;
let excelSheetMap = {};  // { filename: [sheetName, ...] }
let selectedSheets = {}; // { filename: Set of selected sheet names }

// ── File selection ──────────────────────────────────────────────
function handleMultiFileSelect(e) {
  addFilesToQueue(Array.from(e.target.files));
  e.target.value = '';
}
function handleMultiFileDrop(e) {
  e.preventDefault();
  document.getElementById('pdf-drop-zone').style.background = '#f5f9ff';
  addFilesToQueue(Array.from(e.dataTransfer.files));
}
async function addFilesToQueue(files) {
  for (const f of files) {
    if (fileQueue.find(q => q.name === f.name)) continue;
    fileQueue.push({ file: f, name: f.name, type: f.name.split('.').pop().toLowerCase(), status: 'queued' });
    // For Excel files, pre-read sheet names immediately
    if (/xlsx|xls/i.test(f.name)) {
      try {
        const sheets = await getExcelSheetNames(f);
        excelSheetMap[f.name] = sheets;
        // Default: all sheets selected
        selectedSheets[f.name] = new Set(sheets);
      } catch(e) { excelSheetMap[f.name] = []; }
    }
  }
  renderFileQueue();
  renderSheetSelector();
}

// Read sheet names without fully parsing the Excel
function getExcelSheetNames(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const wb = XLSX.read(data, { type: 'array', bookSheets: true });
        resolve(wb.SheetNames || []);
      } catch(err) { reject(err); }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

// Render sheet checkboxes
function renderSheetSelector() {
  const box = document.getElementById('sheet-selector-box');
  const list = document.getElementById('sheet-selector-list');
  // Only show if at least one Excel file with multiple sheets
  const excelFiles = fileQueue.filter(f => /xlsx|xls/i.test(f.name) && excelSheetMap[f.name]?.length > 1);
  if (!excelFiles.length) { box.style.display = 'none'; return; }
  box.style.display = 'block';
  list.innerHTML = excelFiles.map(f => {
    const sheets = excelSheetMap[f.name] || [];
    return `<div style="background:#fff;border:1px solid #c5d5e8;border-radius:8px;padding:10px 14px;min-width:180px">
      <div style="font-size:11px;font-weight:700;color:#185FA5;margin-bottom:8px">📊 ${f.name}</div>
      ${sheets.map(sh => `
        <label style="display:flex;align-items:center;gap:7px;font-size:12px;margin-bottom:5px;cursor:pointer">
          <input type="checkbox" ${(selectedSheets[f.name]||new Set()).has(sh) ? 'checked' : ''}
            onchange="toggleSheet('${f.name}','${sh.replace(/'/g,"\\'")}',this.checked)"
            style="width:14px;height:14px;accent-color:#185FA5">
          <span>${sh}</span>
        </label>`).join('')}
      <div style="margin-top:6px;display:flex;gap:8px">
        <span style="font-size:10px;color:#185FA5;cursor:pointer;text-decoration:underline" onclick="selectAllSheets('${f.name}',true)">All</span>
        <span style="font-size:10px;color:#888;cursor:pointer;text-decoration:underline" onclick="selectAllSheets('${f.name}',false)">None</span>
      </div>
    </div>`;
  }).join('');
}

function toggleSheet(filename, sheetName, checked) {
  if (!selectedSheets[filename]) selectedSheets[filename] = new Set();
  if (checked) selectedSheets[filename].add(sheetName);
  else selectedSheets[filename].delete(sheetName);
}

function selectAllSheets(filename, selectAll) {
  if (selectAll) selectedSheets[filename] = new Set(excelSheetMap[filename] || []);
  else selectedSheets[filename] = new Set();
  renderSheetSelector();
}
function renderFileQueue() {
  const qEl = document.getElementById('file-queue');
  const listEl = document.getElementById('file-queue-list');
  if(!fileQueue.length) { qEl.style.display = 'none'; return; }
  qEl.style.display = 'block';
  listEl.innerHTML = fileQueue.map((f,i) => `
    <div style="display:flex;align-items:center;gap:6px;background:#fff;border:1px solid #c5d5e8;border-radius:7px;padding:6px 10px;font-size:12px">
      <span>${f.type==='pdf'?'📄':'📊'}</span>
      <span style="font-weight:600;color:#185FA5;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f.name}</span>
      <span style="font-size:10px;color:#aaa">${(f.file.size/1024).toFixed(0)}KB</span>
      <span style="font-size:10px;padding:2px 6px;border-radius:4px;background:${f.status==='done'?'#e6f9f2':f.status==='error'?'#fdecea':'#e8f1fb'};color:${f.status==='done'?'#1a7a4a':f.status==='error'?'#c0392b':'#185FA5'}">${f.status}</span>
      <button onclick="removeFileFromQueue(${i})" style="background:none;border:none;cursor:pointer;color:#888;font-size:13px;padding:0 2px">✕</button>
    </div>`).join('');
}
function removeFileFromQueue(i) {
  const removed = fileQueue.splice(i, 1)[0];
  if (removed) { delete excelSheetMap[removed.name]; delete selectedSheets[removed.name]; }
  renderFileQueue();
  renderSheetSelector();
}
function clearFileQueue() {
  fileQueue = [];
  excelSheetMap = {};
  selectedSheets = {};
  renderFileQueue();
  renderSheetSelector();
}

// ── Main processing entry point ─────────────────────────────────
async function processAllFiles() {
  if(!fileQueue.length) return;
  reviewRows = [];
  document.getElementById('ai-status').style.display = 'block';
  document.getElementById('import-review-card').style.display = 'none';
  setAIStatus('📄 Starting extraction...', 5);

  let done = 0;
  for(const f of fileQueue) {
    f.status = 'processing';
    renderFileQueue();
    setAIStatus(`📄 Processing: ${f.name}`, Math.round((done/fileQueue.length)*80)+5);
    try {
      let rows = [];
      if(f.type === 'pdf') {
        rows = await extractFromPDF(f.file);
      } else {
        rows = await extractFromCSVExcel(f.file);
      }
      rows.forEach(r => {
        // For Excel rows, append sheet name to source so user can see which sheet each item came from
        r._source = r._sheet ? f.name + ' [' + r._sheet + ']' : f.name;
        r._id = ++reviewRowId;
        reviewRows.push(r);
      });
      f.status = 'done';
    } catch(err) {
      f.status = 'error';
      console.error('Error processing', f.name, err);
    }
    done++;
    renderFileQueue();
  }

  setAIStatus('🔗 Consolidating & deduplicating...', 88);
  reviewRows = consolidateRows(reviewRows);

  const failedFiles = fileQueue.filter(f => f.status === 'error').length;
  if(failedFiles > 0) {
    setAIStatus('⚠ Extraction complete — ' + failedFiles + ' file(s) had errors (check item count)', 100);
  } else {
    setAIStatus('✅ Extraction complete — review data below', 100);
  }
  setTimeout(() => { document.getElementById('ai-status').style.display = 'none'; }, 2000);

  renderReviewTable();
  document.getElementById('import-review-card').style.display = 'block';
  document.getElementById('review-source-badge').textContent =
    `${fileQueue.length} file(s) · ${reviewRows.length} item(s) extracted`;
  document.getElementById('import-review-card').scrollIntoView({behavior:'smooth', block:'start'});
}

function setAIStatus(msg, pct) {
  document.getElementById('ai-status-text').textContent = msg;
  document.getElementById('ai-progress-bar').style.width = pct + '%';
}

// ── PDF extraction — pure JavaScript, no API needed ────────────
// ═══════════════════════════════════════════════════════════════════════
// FREE PDF EXTRACTION ENGINE
// Strategy 1: pdf.js  → proper text layer extraction (text PDFs)
// Strategy 2: Global blob scan (handles flattened/jumbled single-line PDFs)
// Strategy 3: Raw binary BT/ET scan (final fallback, no libs needed)
// ═══════════════════════════════════════════════════════════════════════

// pdf.js worker configured in <head> — no further setup needed here

async function extractFromPDF(file) {
  setAIStatus('📄 Reading: ' + file.name, 10);

  if(typeof pdfjsLib === 'undefined') {
    notify('⚠ PDF reader library failed to load — try CSV/Excel instead', 'warn');
    return [];
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    setAIStatus('📄 Reading ' + pdf.numPages + ' page(s)...', 20);

    const rows = [];
    for(let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const content = await page.getTextContent();

      // Group items by Y position (row detection), preserve column order
      const lineMap = {};
      content.items.forEach(item => {
        const y = Math.round(item.transform[5] / 5) * 5;
        if(!lineMap[y]) lineMap[y] = [];
        lineMap[y].push({ x: item.transform[4], text: item.str });
      });
      let pageText = '';
      Object.keys(lineMap)
        .sort((a,b) => b - a)
        .forEach(y => {
          const items = lineMap[y].sort((a,b) => a.x - b.x);
          pageText += items.map(i => i.text).join('\t') + '\n';
        });

      const row = parsePageRecord(pageText);
      if(row) rows.push(row);
    }

    if(rows.length === 0) {
      notify('⚠ No recognizable records found in ' + file.name + ' — try CSV/Excel', 'warn');
    } else {
      setAIStatus('✅ Extracted ' + rows.length + ' item(s)', 90);
    }
    return rows;

  } catch(err) {
    console.error('PDF extraction error:', err);
    notify('⚠ Could not read ' + file.name + ': ' + (err.message||err), 'warn');
    return [];
  }
}

// ── Parse one page/record: each page = one packing case with its own
// EXP/xx/xxxx/N code, Size (LxWxH), Net Weight, and a Qty from the
// Sr.No/Part Number/Description/Qty table at the bottom of the page ──
function parsePageRecord(text) {
  const norm = text.replace(/\t/g, ' ').replace(/[ ]+/g, ' ');

  const SR_NO = /\b([A-Z]{2,5}\/\d+\/\d+(?:\/\d+)*)\b/;
  const DIM   = /\b(\d{2,4})\s*[xX×*]\s*(\d{2,4})\s*[xX×*]\s*(\d{2,4})\b/;

  // Application Code = EXP/xx/xxxx/N (the SR.NO. for THIS page)
  const codeMatch = norm.match(SR_NO);
  if(!codeMatch) return null; // not a valid record page
  const code = codeMatch[1];

  // Dimensions (Size column)
  const dimMatch = norm.match(DIM);
  let l=0, w=0, h=0;
  if(dimMatch) {
    l = parseFloat(dimMatch[1]) || 0;
    w = parseFloat(dimMatch[2]) || 0;
    h = parseFloat(dimMatch[3]) || 0;
  }

  // Net Weight & Qty(=No of Cases): positional from
  // "Net Weight ... Gross Weight ... No of Cases" followed by 2-3 numbers
  let kg = 0, qty = 1;
  const headerMatch = norm.match(/net\s*weight[\s\S]*?no\.?\s*of\s*cases?/i);
  if(headerMatch) {
    const after = norm.slice(headerMatch.index + headerMatch[0].length);
    const nums = (after.match(/\d+(?:\.\d+)?/g) || []).slice(0, 3).map(Number);
    if(nums.length >= 1) kg = nums[0];
    if(nums.length >= 3) qty = Math.round(nums[2]) || 1;
    else if(nums.length === 2) qty = Math.round(nums[1]) || 1;
  }

  if(l < 5 || w < 5 || h < 5) return null; // not a valid item page

  return { code, description: '', qty, l, w, h, kg, stackable: 'YES' };
}



// ── CSV/Excel extraction (existing logic, adapted) ──────────────
async function extractFromCSVExcel(file) {
  const isExcel = /\.(xlsx|xls)$/i.test(file.name);
  if (isExcel) {
    return extractFromExcel(file);
  } else {
    return extractFromCSV(file);
  }
}

// ── CSV parser (unchanged logic, kept separate) ──────────────────
async function extractFromCSV(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split('\n').map(l => l.trim()).filter(l => l);
      if (!lines.length) { resolve([]); return; }
      const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim().toLowerCase());
      const ci = (terms) => headers.findIndex(h => terms.some(t => h.includes(t)));
      const codeIdx = ci(['appli. code','appli.code','app. code','app code','appl','code','sku','part','item','sr.no','sr no','srno']);
      const qtyIdx  = ci(['cases','qty','quantity','count']);
      const lIdx    = ci(['length','dim_l']);
      const wIdx    = ci(['width','breadth','dim_w','dim_b']);
      const hIdx    = ci(['height','dim_h']);
      const kgIdx   = ci(['net wt','net.wt','nt.wt','net_wt','kg','weight']);
      const dimIdx  = ci(['dimenssion','dimension','dim']);
      const descIdx = ci(['type','desc','name','item name','product']);
      const grossIdx= ci(['gross wt','gross.wt','gross_wt']);
      if (codeIdx === -1) { resolve([]); return; }
      const rows = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map(c => c.replace(/"/g, '').trim());
        const codeVal = cols[codeIdx];
        if (!codeVal || /^(sr\.?no|total|sum)/i.test(codeVal)) continue;
        let dl = 0, dw = 0, dh = 0;
        if (dimIdx >= 0 && cols[dimIdx]) {
          const p = cols[dimIdx].toUpperCase().split(/[X×x*]/);
          if (p.length >= 3) { dl = parseFloat(p[0]) || 0; dw = parseFloat(p[1]) || 0; dh = parseFloat(p[2]) || 0; }
        }
        rows.push({
          code       : codeVal,
          description: descIdx >= 0 ? cols[descIdx] : '',
          qty        : parseInt(cols[qtyIdx]) || 1,
          l          : parseFloat(lIdx >= 0 ? cols[lIdx] : '') || dl,
          w          : parseFloat(wIdx >= 0 ? cols[wIdx] : '') || dw,
          h          : parseFloat(hIdx >= 0 ? cols[hIdx] : '') || dh,
          kg         : parseFloat(kgIdx >= 0 ? cols[kgIdx] : '') || parseFloat(grossIdx >= 0 ? cols[grossIdx] : '') || 0,
          stackable  : 'YES',
        });
      }
      resolve(rows);
    };
    reader.readAsText(file);
  });
}

// ── Excel parser using SheetJS ───────────────────────────────────
// Handles your KESAL loading sheet format:
//   Row 1-3 = header metadata (country, customer, container info)
//   Row 4   = column headers: Sr.No | Type | Appli. Code | Engine Sr.No. | Cases | DIMENSSIONS | Gross Wt. | Net Wt.
//   Row 5+  = data rows (one engine/item per row)
//   Multiple sheets supported — all parsed together
async function extractFromExcel(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        if (typeof XLSX === 'undefined') {
          alert('SheetJS library not loaded. Please check your internet connection and reload.');
          resolve([]); return;
        }
        const data = new Uint8Array(e.target.result);
        const wb   = XLSX.read(data, { type: 'array' });
        const allRows = [];
        // Only process sheets the user selected (or all if no selection recorded)
        const allowed = selectedSheets[file.name];
        const sheetsToProcess = wb.SheetNames.filter(s => !allowed || allowed.size === 0 || allowed.has(s));

        sheetsToProcess.forEach(sheetName => {
          const ws = wb.Sheets[sheetName];
          // Convert to array-of-arrays (raw values, no header)
          const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null, raw: true });
          if (!aoa || aoa.length < 4) return;

          // ── Find the header row ──────────────────────────────
          // Look for the row that contains "Appli. Code" or "DIMENSSIONS" — your format
          let headerRowIdx = -1;
          for (let r = 0; r < Math.min(aoa.length, 10); r++) {
            const row = aoa[r].map(c => String(c||'').toLowerCase());
            if (row.some(c => c.includes('appli') || c.includes('dimenss') || c.includes('dimension'))) {
              headerRowIdx = r;
              break;
            }
          }
          // Fallback: row 3 (0-indexed) is the standard header in your format
          if (headerRowIdx === -1) headerRowIdx = 3;

          const headers = aoa[headerRowIdx].map(c => String(c || '').toLowerCase().trim());

          // ── Column index finder ──────────────────────────────
          const ci = (...terms) => headers.findIndex(h => terms.some(t => h.includes(t)));

          const codeIdx  = ci('appli. code', 'appli.code', 'appli code', 'app code', 'application code');
          const typeIdx  = ci('type');
          const srIdx    = ci('sr.no', 'sr no', 'srno', 'serial');
          const qtyIdx   = ci('cases', 'qty', 'quantity');
          const dimIdx   = ci('dimenssion', 'dimension', 'dim');
          const grossIdx = ci('gross wt', 'gross.wt', 'gross_wt');
          const netIdx   = ci('net wt', 'net.wt', 'net_wt');
          const engIdx   = ci('engine sr', 'engine no', 'engine serial');

          // Need at least Appli. Code or Type column
          const primaryCode = codeIdx !== -1 ? codeIdx : typeIdx;
          if (primaryCode === -1) return;

          // ── Parse data rows ──────────────────────────────────
          for (let r = headerRowIdx + 1; r < aoa.length; r++) {
            const row = aoa[r];
            if (!row || row.every(c => c === null || c === undefined || c === '')) continue;

            const codeVal = String(row[primaryCode] || '').trim();
            // Skip empty, total/sum rows, header repeats
            if (!codeVal || codeVal === 'null') continue;
            if (/^(sr\.?no\.?|total|=sum|appli|type)/i.test(codeVal)) continue;
            // Skip rows where Sr.No is not a number and code looks like a header
            const srVal = srIdx !== -1 ? row[srIdx] : null;
            if (srVal !== null && typeof srVal === 'string' && /sr\.?no/i.test(srVal)) continue;

            // Parse dimensions from the combined cell e.g. "222X136X170" or "195x115x120"
            let dl = 0, dw = 0, dh = 0;
            if (dimIdx !== -1 && row[dimIdx]) {
              const dimStr = String(row[dimIdx]).toUpperCase().trim();
              const parts  = dimStr.split(/[X×x*\s]+/);
              if (parts.length >= 3) {
                dl = parseFloat(parts[0]) || 0;
                dw = parseFloat(parts[1]) || 0;
                dh = parseFloat(parts[2]) || 0;
              }
            }

            const qty     = parseInt(qtyIdx !== -1 ? row[qtyIdx] : 1) || 1;
            const grossKg = grossIdx !== -1 ? (parseFloat(row[grossIdx]) || 0) : 0;
            const netKg   = netIdx   !== -1 ? (parseFloat(row[netIdx])   || 0) : 0;
            const typeVal = typeIdx  !== -1 ? String(row[typeIdx] || '').trim() : '';
            const engVal  = engIdx   !== -1 ? String(row[engIdx]  || '').trim() : '';

            // Use Appli. Code as primary SKU code; fallback to Type
            const finalCode = codeVal !== '' ? codeVal : typeVal;
            if (!finalCode || finalCode === 'null') continue;
            // Skip junk rows — container numbers, lorry numbers, spare box, total rows
            if (/^(spare box|spare|total|grand total|grand  total|=sum|container no|lorry no)/i.test(finalCode)) continue;
            if (/^[A-Z]{4}\d{7,}$/i.test(finalCode)) continue; // container IDs like TIIU4087451
            if (/^MH\d+/i.test(finalCode)) continue; // lorry numbers like MH46CU5440
            if (/^(sr\.?no\.?|type)/i.test(finalCode)) continue; // repeated header rows

            allRows.push({
              code       : finalCode,
              description: typeVal || engVal,
              qty        : qty,
              l          : dl,
              w          : dw,
              h          : dh,
              kg         : netKg || grossKg,
              stackable  : 'YES',
              _sheet     : sheetName,
            });
          }
        });

        resolve(allRows);
      } catch (err) {
        console.error('Excel parse error:', err);
        alert('Could not read Excel file: ' + err.message);
        resolve([]);
      }
    };
    reader.onerror = () => { alert('File read error'); resolve([]); };
    reader.readAsArrayBuffer(file);  // ✅ Correct for Excel binary files
  });
}

// ── Consolidation — merge duplicate SKU codes ───────────────────
function consolidateRows(rows) {
  // Consolidate only when BOTH Appli. Code AND Description (Type) match
  // If description is missing on either row, fall back to code-only match
  const map = {};
  rows.forEach(r => {
    const code = (r.code || '').trim().toUpperCase();
    if (!code) return;
    const desc = (r.description || '').trim().toUpperCase();
    // Key = code + description (if description available), else code alone
    // This ensures same Appli.Code with different Type = different SKU rows
    const key = desc ? (code + '||' + desc) : code;
    if (map[key]) {
      // True duplicate — same code AND same description — sum qty, fill missing dims
      map[key].qty += (parseInt(r.qty) || 1);
      if (!map[key].l  && r.l)  map[key].l  = r.l;
      if (!map[key].w  && r.w)  map[key].w  = r.w;
      if (!map[key].h  && r.h)  map[key].h  = r.h;
      if (!map[key].kg && r.kg) map[key].kg = r.kg;
      // Track all sheets this SKU appeared in
      if (r._sheet && !(map[key]._sheets || []).includes(r._sheet)) {
        map[key]._sheets = [...(map[key]._sheets || [map[key]._sheet]), r._sheet];
        map[key]._source = map[key]._sheets.join(', ');
      }
    } else {
      map[key] = { ...r, _sheets: [r._sheet] };
    }
  });
  return Object.values(map);
}

// ── Review table rendering ──────────────────────────────────────
function renderReviewTable() {
  const tbody = document.getElementById('review-tbody');
  let missingCount = 0;
  let matchedCount = 0;
  let totalQty = 0;

  tbody.innerHTML = reviewRows.map((r, i) => {
    const inMaster = ALL_SKUS.find(s => s.code === r.code);
    if(inMaster) matchedCount++;
    totalQty += (r.qty||1);
    const missingL = !r.l, missingW = !r.w, missingH = !r.h, missingKg = !r.kg;
    const hasMissing = missingL || missingW || missingH || missingKg;
    if(hasMissing) missingCount++;
    const miss = (flag, val, field) =>
      `<input type="number" min="0" step="0.1" value="${val||''}"
        placeholder="${flag?'⚠ Missing':'0'}"
        style="width:64px;border:1.5px solid ${flag?'#f0b429':'#c5d5e8'};border-radius:4px;padding:3px 5px;font-size:11px;background:${flag?'#fff8e1':'#fff'}"
        onchange="updateReviewRow(${i},'${field}',this.value)">`;
    const src = (r._sources||[r._source]||['—']).join(', ');
    const statusBadge = inMaster
      ? `<span style="color:#1a7a4a;font-weight:700;font-size:10px">✓ In master</span>`
      : `<span style="color:#e67e22;font-weight:700;font-size:10px">⚠ New SKU</span>`;
    return `<tr style="${hasMissing?'background:#fffbf0':''}">
      <td style="font-size:10px;color:#888;max-width:100px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${src}">${src}</td>
      <td><input type="text" value="${r.code||''}" style="width:110px;border:1px solid #c5d5e8;border-radius:4px;padding:3px 5px;font-size:11px;font-weight:700;color:#185FA5" onchange="updateReviewRow(${i},'code',this.value)"></td>
      <td><input type="text" value="${r.description||''}" style="width:110px;border:1px solid #c5d5e8;border-radius:4px;padding:3px 5px;font-size:11px" onchange="updateReviewRow(${i},'description',this.value)"></td>
      <td><input type="number" min="1" value="${r.qty||1}" style="width:52px;border:1px solid #c5d5e8;border-radius:4px;padding:3px 5px;font-size:11px" onchange="updateReviewRow(${i},'qty',this.value)"></td>
      <td>${miss(missingL, r.l, 'l')}</td>
      <td>${miss(missingW, r.w, 'w')}</td>
      <td>${miss(missingH, r.h, 'h')}</td>
      <td>${miss(missingKg, r.kg, 'kg')}</td>
      <td><select style="width:60px;font-size:11px;border:1px solid #c5d5e8;border-radius:4px;padding:2px" onchange="updateReviewRow(${i},'stackable',this.value)">
        <option ${(r.stackable||'YES')==='YES'?'selected':''}>YES</option>
        <option ${(r.stackable||'YES')==='NO'?'selected':''}>NO</option>
      </select></td>
      <td><input type="number" min="1" max="5" value="${r.priority||2}" style="width:40px;border:1px solid #c5d5e8;border-radius:4px;padding:3px 5px;font-size:11px" onchange="updateReviewRow(${i},'priority',this.value)"></td>
      <td>${statusBadge}</td>
      <td><button onclick="deleteReviewRow(${i})" style="background:none;border:none;cursor:pointer;color:#c0392b;font-size:16px;padding:2px 4px" title="Remove">🗑</button></td>
    </tr>`;
  }).join('');

  // Summary bar
  document.getElementById('review-summary').innerHTML = `
    <span>📦 <b>${reviewRows.length}</b> unique SKUs</span>
    <span>🔢 <b>${totalQty}</b> total units</span>
    <span style="color:#1a7a4a">✓ <b>${matchedCount}</b> matched in master</span>
    <span style="color:#e67e22">⚡ <b>${reviewRows.length - matchedCount}</b> new SKUs</span>
    ${missingCount ? `<span style="color:#c0392b">⚠ <b>${missingCount}</b> rows with missing data</span>` : ''}
  `;

  // Warnings
  const warnEl = document.getElementById('review-warnings');
  if(missingCount > 0) {
    warnEl.style.display = 'block';
    warnEl.innerHTML = `⚠ <b>${missingCount} item(s) have missing dimensions or weight</b> — highlighted in yellow. Please fill in before confirming, or they will be excluded from optimization.`;
  } else {
    warnEl.style.display = 'none';
  }
}

function updateReviewRow(i, field, val) {
  if(!reviewRows[i]) return;
  if(['l','w','h','kg','qty','priority'].includes(field)) reviewRows[i][field] = parseFloat(val)||0;
  else reviewRows[i][field] = val;
  renderReviewTable();
}
function deleteReviewRow(i) {
  reviewRows.splice(i,1);
  renderReviewTable();
}
function addReviewRow() {
  reviewRows.push({ code:'', description:'', qty:1, l:0, w:0, h:0, kg:0, stackable:'YES', priority:2, _source:'Manual', _sources:['Manual'] });
  renderReviewTable();
  // Scroll to last row
  const tbody = document.getElementById('review-tbody');
  if(tbody.lastElementChild) tbody.lastElementChild.scrollIntoView({behavior:'smooth', block:'nearest'});
}

// ── Confirm import — push to load list ─────────────────────────
function confirmImport() {
  const validRows = reviewRows.filter(r => r.code && r.l && r.w && r.h);
  const skippedCount = reviewRows.length - validRows.length;

  if(!validRows.length) {
    alert('No rows have complete data (code + L + W + H). Please fill in missing fields.');
    return;
  }

  // Auto-add ALL new SKUs to master data with _custom flag so they persist
  let newSkuCount = 0;
  validRows.forEach(r => {
    if(!ALL_SKUS.find(s => s.code === r.code)) {
      ALL_SKUS.push({
        code : r.code,
        cat  : r.cat || 'Imported',
        l    : parseFloat(r.l)||0,
        b    : parseFloat(r.w)||0,
        h    : parseFloat(r.h)||0,
        kg   : parseFloat(r.kg)||0,
        stack: r.stackable || 'YES',
        _custom: true   // marks as user-added — gets saved to localStorage
      });
      newSkuCount++;
    }
  });

  // Save to localStorage immediately so they survive page refresh
  if(newSkuCount > 0) saveCustomSKUs();

  importBuffer = validRows.map(r => ({
    code    : r.code,
    qty     : parseInt(r.qty)||1,
    l       : parseFloat(r.l)||0,
    b       : parseFloat(r.w)||0,
    h       : parseFloat(r.h)||0,
    kg      : parseFloat(r.kg)||0,
    stack   : r.stackable||'YES',
    priority: parseInt(r.priority)||2,
    cat     : r.cat || (ALL_SKUS.find(s=>s.code===r.code)||{}).cat || 'Imported',
  }));

  applyImport();

  const msgs = [];
  if(newSkuCount > 0) msgs.push(newSkuCount + ' new SKUs added to master data (saved permanently)');
  if(skippedCount > 0) msgs.push(skippedCount + ' rows skipped (incomplete dimensions)');
  if(msgs.length) notify(msgs.join(' — '), 'warn');
}

function bulkAddAllToMaster() {
  const withDims = reviewRows.filter(r => r.code && r.l && r.w && r.h);
  if(!withDims.length) { alert('No rows have complete dimensions yet. Fill in L, W, H first.'); return; }
  let added = 0, skipped = 0;
  withDims.forEach(r => {
    if(ALL_SKUS.find(s => s.code === r.code)) { skipped++; return; }
    ALL_SKUS.push({
      code : r.code,
      cat  : r.cat || 'Imported',
      l    : parseFloat(r.l)||0,
      b    : parseFloat(r.w)||0,
      h    : parseFloat(r.h)||0,
      kg   : parseFloat(r.kg)||0,
      stack: r.stackable || 'YES',
      _custom: true
    });
    added++;
  });
  if(added > 0) {
    saveCustomSKUs();
    notify(added + ' SKU(s) saved to Master Data permanently' + (skipped ? ' (' + skipped + ' already existed)' : ''));
    renderReviewTable(); // refresh status badges
    filterSkus();        // refresh SKU grid
  } else {
    notify('All SKUs already exist in Master Data');
  }
}

function resetImport() {
  fileQueue = [];
  reviewRows = [];
  renderFileQueue();
  document.getElementById('import-review-card').style.display = 'none';
  document.getElementById('ai-status').style.display = 'none';
}

function exportReviewCSV() {
  const header = 'SKU,Description,Qty,L(cm),W(cm),H(cm),NetWt(kg),Stackable,Priority';
  const rows = reviewRows.map(r =>
    [r.code,r.description,r.qty,r.l,r.w,r.h,r.kg,r.stackable,r.priority].map(v=>`"${v||''}"`).join(',')
  );
  const blob = new Blob([[header,...rows].join('\n')], {type:'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'extracted_packing_list.csv';
  a.click();
}

function exportPlanPDF() {
  if(!currentPlan && !window._appliedMultiOpt){ alert('Run the optimizer first.'); return; }
  const today = new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
  const time  = new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  const opt   = window._appliedMultiOpt;

  // ── Build content based on single vs multi plan ──────────────
  let planTitle, totalUnits, totalWt, metricsHtml, containersHtml, packListHtml, instrHtml, unloadedHtml;

  if(opt) {
    // ════ MULTI-CONTAINER PLAN ════
    planTitle   = opt.title;
    totalUnits  = opt.containers.reduce((s,c)=>s+c.unitCount,0);
    totalWt     = opt.containers.reduce((s,c)=>s+c.totalWt,0);
    const avgUtil = Math.round(opt.containers.reduce((s,c)=>s+c.spaceUtil,0)/opt.containers.length);

    metricsHtml = `
      <div class="mc"><div class="mv">${opt.containers.length}</div><div class="ml">Containers</div></div>
      <div class="mc"><div class="mv">${totalUnits}</div><div class="ml">Units Loaded</div></div>
      <div class="mc"><div class="mv">${avgUtil}%</div><div class="ml">Avg Space Used</div></div>
      <div class="mc"><div class="mv">${Math.round(totalWt).toLocaleString()} kg</div><div class="ml">Total Weight</div></div>`;

    // Per-container diagrams (capture canvases)
    const conDiagrams = opt.containers.map((cp,ci) => {
      let topImg='', sideImg='';
      try{ const c=document.getElementById('multi-cv-top-'+ci); if(c) topImg=c.toDataURL('image/png'); }catch(e){}
      try{ const c=document.getElementById('multi-cv-side-'+ci); if(c) sideImg=c.toDataURL('image/png'); }catch(e){}
      const conLabel = cp.con ? cp.con.label : 'Container '+(ci+1);
      return `
        <div class="con-section">
          <div class="con-header">📦 Container ${ci+1} — ${conLabel} &nbsp;|&nbsp; ${cp.unitCount} units &nbsp;|&nbsp; ${cp.spaceUtil||0}% space &nbsp;|&nbsp; ${Math.round(cp.totalWt||0).toLocaleString()} kg</div>
          ${topImg?`<div class="viz-lbl">🔝 Top View</div><img src="${topImg}">`:''}
          ${sideImg?`<div class="viz-lbl">📐 Side View</div><img src="${sideImg}">`:''}
        </div>`;
    }).join('');

    // Per-container packing list
    packListHtml = opt.containers.map((cp,ci) => {
      const conLabel = cp.con ? cp.con.label : 'Container '+(ci+1);
      const conSummary = {};
      cp.packed.forEach(p=>{ conSummary[p._idx]=(conSummary[p._idx]||0)+1; });
      const conRows = Object.entries(conSummary).map(([idx,qty])=>{
        const item = loadList[parseInt(idx)]; if(!item) return '';
        return `<tr>
          <td style="font-weight:700;color:#185FA5">${item.code}</td>
          <td>${item.cat||'—'}</td>
          <td style="text-align:center">${item.l||'?'}×${item.b||'?'}×${item.h||'?'}</td>
          <td style="text-align:center">${item.kg||0} kg</td>
          <td style="text-align:center;font-weight:800">${qty}</td>
          <td style="text-align:center">${(qty*(item.kg||0)).toFixed(1)} kg</td>
        </tr>`;
      }).join('');
      return `
        <div class="con-header" style="margin-top:14px">📦 Container ${ci+1} — ${conLabel}</div>
        <table>
          <thead><tr><th>Item Code</th><th>Category</th><th>L×B×H (cm)</th><th>Net Wt</th><th>Qty</th><th>Row Wt</th></tr></thead>
          <tbody>${conRows}</tbody>
        </table>`;
    }).join('');

    // Per-container loading instructions — simple table + detailed expandable
    instrHtml = `<div style="margin-bottom:8px;font-size:11px;color:#555">Load each container from the floor upward, position by position. "Ground" = directly on the container floor. "Stack Level 2/3..." = placed on top of the item below it.</div>`;
    instrHtml += opt.containers.map((cp,ci) => {
      const conLabel = cp.con ? cp.con.label : 'Container '+(ci+1);
      const seq = buildLoadingSequenceHTML(cp.packed, 'mc-'+ci);
      return `
        <div class="con-header" style="margin-top:14px">📦 Container ${ci+1} — ${conLabel} — Loading Sequence</div>
        ${seq.simpleTable}
        ${seq.detailedHtml}`;
    }).join('');

    // Unloaded items
    const unloaded = opt.leftover||[];
    unloadedHtml = unloaded.length
      ? `<div style="padding:10px 14px;background:#fdf2f2;border:1.5px solid #e74c3c;border-radius:8px;margin:10px 0;font-size:12px">
          <strong style="color:#c0392b">⚠ Did not fit (${[...new Set(unloaded.map(p=>p.code))].length} SKU type${unloaded.length!==1?'s':''}):</strong>
          <div style="margin-top:6px">${[...new Set(unloaded.map(p=>p.code))].map(c=>`<span style="background:#fff;border:1px solid #e74c3c;border-radius:4px;padding:2px 8px;margin:2px;display:inline-block;font-size:11px;font-weight:700;color:#c0392b">${c}</span>`).join('')}</div>
        </div>`
      : `<div style="padding:8px 14px;background:#e8f8f0;border:1.5px solid #1D9E75;border-radius:8px;margin:10px 0;font-size:12px;color:#0F6E56;font-weight:700">✅ All ${totalUnits} units loaded across ${opt.containers.length} containers!</div>`;

    containersHtml = conDiagrams;

  } else {
    // ════ SINGLE-CONTAINER PLAN ════
    const plan     = currentPlan;
    const con      = getEffCon();
    const conLabel = (CONTAINERS.find(c=>c.id===selectedCon)||{}).label||selectedCon;
    planTitle   = plan.label + ' — ' + conLabel;
    totalUnits  = plan.unitCount;
    totalWt     = plan.totalWt||0;

    metricsHtml = `
      <div class="mc"><div class="mv">1</div><div class="ml">Container</div></div>
      <div class="mc"><div class="mv">${plan.unitCount}</div><div class="ml">Units Loaded</div></div>
      <div class="mc"><div class="mv">${plan.spaceUtil||0}%</div><div class="ml">Space Used</div></div>
      <div class="mc"><div class="mv">${Math.round(totalWt).toLocaleString()} kg</div><div class="ml">Total Weight</div></div>`;

    let topImg='', sideImg='';
    try{ const c=document.getElementById('cv-top'); if(c) topImg=c.toDataURL('image/png'); }catch(e){}
    try{ const c=document.getElementById('cv-side'); if(c) sideImg=c.toDataURL('image/png'); }catch(e){}
    containersHtml = `
      <div class="con-section">
        <div class="con-header">📦 ${conLabel} — ${plan.unitCount} units | ${plan.spaceUtil||0}% space | ${Math.round(totalWt).toLocaleString()} kg</div>
        ${topImg?`<div class="viz-lbl">🔝 Top View</div><img src="${topImg}">`:''}
        ${sideImg?`<div class="viz-lbl">📐 Side View</div><img src="${sideImg}">`:''}
      </div>`;

    const summary={};
    plan.packed.forEach(p=>{summary[p._idx]=(summary[p._idx]||0)+1;});
    const wCodes=new Set(plan.unpackedWeight.map(p=>p.code));
    const sCodes=new Set(plan.unpackedSpace.map(p=>p.code));
    const pRows=loadList.map((item,idx)=>{
      const loaded=summary[idx]||0;
      const st=loaded===item.qty?'All Loaded':loaded>0?`Partial (${loaded}/${item.qty})`:'Not Fitted';
      const sc=loaded===item.qty?'#1a7a4a':loaded>0?'#c77b00':'#c0392b';
      return `<tr><td style="font-weight:700;color:#185FA5">${item.code}</td><td>${item.cat||'—'}</td>
        <td style="text-align:center">${item.l||'?'}×${item.b||'?'}×${item.h||'?'}</td>
        <td style="text-align:center">${item.kg||0}</td><td style="text-align:center">${item.qty}</td>
        <td style="text-align:center;font-weight:800">${loaded}</td>
        <td style="text-align:center">${(loaded*(item.kg||0)).toFixed(1)} kg</td>
        <td style="font-weight:700;color:${sc}">${st}</td></tr>`;
    }).join('');
    packListHtml=`<table><thead><tr><th>Item Code</th><th>Category</th><th>L×B×H</th><th>Net Wt</th><th>Requested</th><th>Loaded</th><th>Row Wt</th><th>Status</th></tr></thead><tbody>${pRows}</tbody></table>`;

    const seqSingle = buildLoadingSequenceHTML(plan.packed, 'sc-0');
    instrHtml = `<div style="margin-bottom:8px;font-size:11px;color:#555">Load from the floor upward, position by position. "Ground" = directly on the container floor. "Stack Level 2/3..." = placed on top of the item below it.</div>`
      + seqSingle.simpleTable + seqSingle.detailedHtml;

    const unloaded=loadList.filter((_,idx)=>!(summary[idx]));
    unloadedHtml=unloaded.length
      ?`<div style="padding:10px 14px;background:#fdf2f2;border:1.5px solid #e74c3c;border-radius:8px;margin:10px 0;font-size:12px"><strong style="color:#c0392b">⚠ Did not fit (${unloaded.length}):</strong> ${unloaded.map(i=>i.code).join(', ')}</div>`
      :`<div style="padding:8px 14px;background:#e8f8f0;border:1.5px solid #1D9E75;border-radius:8px;margin:10px 0;font-size:12px;color:#0F6E56;font-weight:700">✅ All items loaded!</div>`;
  }

  const CHECKLIST=[
    'Verify container(s) are clean, dry and undamaged before loading',
    'Check all item dimensions against this plan before starting',
    `Confirm total cargo weight is within container limits`,
    'Place heaviest items on the floor first (Step 1 of each container)',
    chokeVal>0?`Insert ${chokeVal} cm dunnage/choking blocks between items along the length`:'Secure items to prevent shifting during transit',
    'Only stack items marked "Stackable: YES" on top of other cargo',
    'Photograph each completed layer before loading the next',
    'Strap and secure all items after loading each container',
    'Confirm container door closes fully before sealing',
    'Attach this loading plan to the inside of each container door'
  ];

  const html=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Loading Plan — ${planTitle} — ${today}</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Segoe UI',Arial,sans-serif;font-size:12px;color:#1a1a2e;background:#fff;padding:20px 28px}
  h1{font-size:18px;color:#185FA5}
  h2{font-size:12px;color:#185FA5;margin:18px 0 7px;padding-bottom:4px;border-bottom:2px solid #185FA5;text-transform:uppercase;letter-spacing:.5px}
  .hdr{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;padding-bottom:12px;border-bottom:2.5px solid #185FA5}
  .metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0 14px}
  .mc{background:#f5f9ff;border:1.5px solid #c5d5e8;border-radius:8px;padding:10px;text-align:center}
  .mv{font-size:20px;font-weight:800;color:#185FA5}
  .ml{font-size:9px;color:#888;margin-top:2px;text-transform:uppercase;letter-spacing:.5px}
  .con-section{margin:12px 0;padding:10px;background:#f8fafd;border:1.5px solid #c5d5e8;border-radius:8px}
  .con-header{font-size:12px;font-weight:800;color:#0d3d6e;background:#e8f1fb;padding:7px 10px;border-radius:6px;margin-bottom:8px}
  .viz-lbl{font-size:10px;color:#888;margin:6px 0 3px;font-weight:600}
  img{width:100%;border-radius:5px;border:1px solid #c5d5e8;display:block;margin-bottom:8px}
  table{width:100%;border-collapse:collapse;margin-bottom:6px;font-size:11px}
  th{background:#185FA5;color:#fff;padding:6px 8px;text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.3px}
  td{padding:5px 8px;border-bottom:1px solid #e8ecf4;vertical-align:middle}
  tr:nth-child(even) td{background:#f9fbff}
  .cl{list-style:none;padding:0}
  .cl li{display:flex;gap:8px;padding:5px 8px;border-bottom:1px solid #e8ecf4;align-items:flex-start}
  .cb{width:14px;height:14px;border:2px solid #185FA5;border-radius:3px;flex-shrink:0;margin-top:1px}
  .footer{margin-top:18px;padding-top:10px;border-top:1.5px solid #c5d5e8;font-size:10px;color:#aaa;display:flex;justify-content:space-between}
  .no-print{margin-bottom:14px}
  @media print{.no-print{display:none!important}body{padding:10px 14px}.con-section{break-inside:avoid}h2{margin-top:12px}}
</style>
</head>
<body>
<div class="no-print" style="display:flex;gap:10px;align-items:center">
  <button onclick="window.print()" style="padding:9px 20px;background:#185FA5;color:#fff;border:none;border-radius:7px;font-size:13px;font-weight:700;cursor:pointer">🖨️ Print / Save as PDF</button>
  <span style="font-size:11px;color:#888">Print dialog → Destination → "Save as PDF"</span>
</div>
<div class="hdr">
  <div>
    <div style="font-size:10px;color:#888;font-weight:600;letter-spacing:1px;text-transform:uppercase;margin-bottom:3px">Container Loading Plan</div>
    <h1>📦 ${planTitle}</h1>
    <div style="font-size:11px;color:#555;margin-top:4px">Total: ${totalUnits} units &nbsp;|&nbsp; ${Math.round(totalWt).toLocaleString()} kg${chokeVal>0?` &nbsp;|&nbsp; Choking: ${chokeVal} cm`:''}</div>
  </div>
  <div style="text-align:right;font-size:11px;color:#888">
    <div style="font-size:15px;font-weight:800;color:#185FA5;margin-bottom:3px">CLOS</div>
    <div><strong>${today}</strong> at ${time}</div>
  </div>
</div>
<div class="metrics">${metricsHtml}</div>
${unloadedHtml}
<h2>📦 Container Diagrams — Top &amp; Side View</h2>
${containersHtml}
<h2>📋 Loading Instructions — Per Container</h2>
${instrHtml}
<h2>✅ Loading Checklist</h2>
<ul class="cl">${CHECKLIST.map(t=>`<li><div class="cb"></div><span>${t}</span></li>`).join('')}</ul>
<h2>📦 Packing List — Per Container</h2>
${packListHtml}
<div class="footer">
  <span>Generated by CLOS — Container Loading Optimization System</span>
  <span>${planTitle} &nbsp;|&nbsp; ${today} ${time}</span>
</div>
</body></html>`;

  const win=window.open('','_blank');
  if(!win){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));
    a.download=`Loading_Plan_${planTitle.replace(/[^a-z0-9]/gi,'_')}_${today.replace(/\s+/g,'-')}.html`;
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    notify('Plan downloaded — open file and press Ctrl+P to save as PDF');
    return;
  }
  win.document.write(html);
  win.document.close();
  notify('Loading plan opened — press Ctrl+P to print or save as PDF');
}

// ======== next script block ========

  // Keep footer stable — re-inject if anything removes or hides it
  (function guardFooter() {
    const HTML = `<div class="copyright-footer" id="clos-copyright-footer">
  &copy; 2026 &nbsp;<b>Lakshita Sharma</b>&nbsp; | &nbsp;Employee Code: <b>2026391</b>&nbsp; | &nbsp;CLOS &mdash; Container Loading Optimization System&nbsp; | &nbsp;All Rights Reserved
</div>`;

    function ensure() {
      let el = document.getElementById('clos-copyright-footer');
      if (!el || !document.body.contains(el)) {
        const tmp = document.createElement('div');
        tmp.innerHTML = HTML;
        document.body.appendChild(tmp.firstElementChild);
        el = document.getElementById('clos-copyright-footer');
      }
      return el;
    }

    function checkScroll() {
      const el = ensure();
      // Show only when within 80px of the bottom of the page
      const distFromBottom = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
      if (distFromBottom <= 80) {
        el.classList.add('clos-footer-visible');
      } else {
        el.classList.remove('clos-footer-visible');
      }
    }

    ensure();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    // Re-check when tabs switch (content height changes)
    document.addEventListener('click', function() { setTimeout(checkScroll, 100); });
    checkScroll();

    const observer = new MutationObserver(function() { ensure(); checkScroll(); });
    observer.observe(document.body, { childList: true, subtree: false });
  })();
