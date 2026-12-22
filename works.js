const t=(zh,en)=>[zh,en];
const pics=(prefix,count)=>Array.from({length:count},(_,i)=>prefix+'-'+(i+1));
const shot=(file,zh,en)=>({file,caption:t(zh,en)});
const project=(name,role,description,images=[],extra={})=>({name,role,description,images,...extra});
const sections={
home:{title:t('首頁','Home')},
promotion:{title:t('藝術推廣','Arts Promotion'),cover:'social-7',intro:t('從演出主題、文案與版面，到作品如何被觀眾看見。','Event concepts, editorial design and theatre content that reaches audiences.'),works:[
project(t('陸人計劃｜內務＋策劃','Landman Plan | Band Operations & Event Planning'),
 t('香港大學樂隊社團 · 2023 年秋至 2026 年春','HKU band society · Fall 2023–Spring 2026'),t('',''),[],{
 stats:[['5',t('場主題演出','Themed shows')],['10+',t('場校外演出及活動','Off-campus shows and events')],['100+',t('單場觀眾','Audience at a show')]],
 responsibilities:[
  [t('演出策劃','Event planning'),t('與團隊從零策劃 5 場主題演出，獨立構思其中部分主題，跟進節目流程、宣傳和現場執行。','Co-planned five themed shows from the ground up, independently conceived selected themes, and followed through on programming, promotion and on-site delivery.')],
  [t('樂隊內務','Band operations'),t('與團隊統籌一支樂隊的日常運作，確認場地及排練時段，制定從排練到演出的時間表，對接社團與樂隊成員。','Coordinated one band’s operations, confirmed venues and rehearsal slots, built schedules from rehearsal to show day, and liaised between the band and the society.')],
  [t('外聯與現場','Partner liaison & delivery'),t('直接對接合作院校及場地方，確認場地與現場安排，協調逾 10 場校外演出及活動落地。','Liaised directly with partner universities and venues, confirmed spaces and on-site arrangements, and coordinated delivery for more than ten off-campus shows and events.')],
  [t('文案與宣傳','Copy & promotion'),t('撰寫及排版微信公眾號推文，透過微信與校園路演宣傳。為十周年演出《時光是琥珀》撰寫售票預告，介紹演出主題、大學街售票和即興路演。','Wrote and laid out WeChat posts and promoted shows through WeChat and campus pop-ups. Wrote the ticketing teaser for the tenth-anniversary show, Time Is Amber, introducing its theme, ticket booth and pop-up performances.')]
 ],
 link:'#design',action:t('查看推文排版與演出背景板','See WeChat layouts and stage backdrops')
}),
project(t('小紅書 · 綠燈了','Xiaohongshu · Green Light'),t('獨立營運 · 選題 · 觀演長文 · 製譜','Independent publishing · Editorial planning · Theatre writing · Music transcription'),t("策劃及發布觀演記錄、短影片與音樂劇曲譜。","Theatre essays, short videos and musical theatre transcriptions."),[
shot('social-5','Vlog 趣味內容創作｜728 個讚','Creative Vlog Content · 728 likes'),
shot('social-6','《星期三》人物分析｜6,178 字','Wednesday · character analysis'),
shot('social-7','《奇美拉》序曲簡譜｜1,035 個讚','Chimera overture transcription · 1,035 likes'),
shot('social-8','〈未來的篇章〉簡譜與和聲譜｜868 個讚','The Chapters Ahead · melody and harmony transcription · 868 likes'),
shot('social-2','粉絲統計','Follower analytics'),
shot('social-3','近 30 日流量','30-day reach'),
shot('social-4','帳號主頁','Account profile'),
shot('social-1','代表筆記後台數據','Individual post analytics')
],{visibleImages:8,stats:[['1,057',t('粉絲','Followers')],['85.8%',t('活躍粉絲佔比','Active followers')],['3.9萬',t('累計獲讚與收藏','Lifetime likes and saves')],['2.5萬',t('近 30 日曝光','30-day impressions')],['400,066',t('單篇觀看','Views on one post')],['25.9%',t('該篇封面點擊率','Cover click-through rate')]]})
]},
stage:{title:t('劇場與表演','Theatre'),cover:'actor-2',intro:t('表演、聯合導演與服裝統籌。','Performance, co-direction and costume coordination.'),works:[
project(t('《Fun Home》第二輪','Fun Home · Second Run'),t('香港大學噗抓馬 · CYM 303 Studio · 籌備中','HKU PuDrama · CYM 303 Studio · In development'),t('',''),[shot('media-1','試鏡時段熱圖','Audition availability heatmap'),
 shot('director-recruitment','招募與分組表（姓名已打碼）','Recruitment and team assignments (names pixelated)'),
 shot('director-audition-sides','中文試戲片段清單','Chinese-language audition sides')],{
 featureRole:t('聯合導演','Co-director'),
 responsibilities:[
  [t('創作與排演','Creative direction & rehearsal'),t('參與重編舞台調度、調整舞美道具及情節。帶領演員排練，跟進表演處理與場面調度。','Helped revise blocking, set and props, and story beats. Guided performers in rehearsals and worked through performance choices and staging.')],
  [t('選角與排練規劃','Casting & rehearsal planning'),t('整理角色與試戲片段的對照，以 When2meet 收集 11 位參與者的可用時段，安排演員面試，並跟進排練時段與場地。','Mapped roles to audition sides, gathered availability from 11 participants via When2meet, scheduled cast interviews, and coordinated rehearsal times and venue use.')],
  [t('跨組製作統籌','Production coordination'),t('協調約 50 人的演員及製作團隊，對接舞台、妝服、燈光音響及宣傳組別，使用飛書及 Excel 跟進分工、進度和資料共享。','Coordinated a cast and production team of around 50 across stage, wardrobe, lighting, sound and publicity. Used Lark and Excel to track responsibilities, progress and shared materials.')]
 ]
}),
project(t('《Fun Home》首輪','Fun Home · First Run'),t('服裝統籌 · 香港大學噗抓馬','Costume coordination · HKU PuDrama'),t("為 9 名演員統籌約 20 件服裝，整理角色參考、服裝清單及採購比價。","Coordinated around 20 costume pieces for nine performers, compiling character references and tracking sourcing and costs."),[shot('costume-1','角色服裝初步標註與參考備註','Preliminary character costume annotations and reference notes'),shot('costume-2','角色服裝初步標註與參考備註','Preliminary character costume annotations and reference notes')]),
project(t('《愛麗絲與冷酷仙境》','Alice in Modernland'),t('三月兔、撲克牌 · 肢體編創','March Hare, Playing Card · Movement devising'),t("香港大學 CYM Studio 3 場、大灣區青年戲劇節 1 場。","Three performances at HKU CYM Studio and one at the Greater Bay Area Youth Theatre Festival."),[shot('actor-1','三月兔','March Hare'),shot('actor-2','三月兔','March Hare'),shot('actor-3','撲克牌','Playing Card')]),
project(t('《五個女子吊死在一根繩子上》','Five Women Hanged from a Single Rope'),t('明桃 · 主演','Ming Tao · Lead'),t("香港大學 CYM Studio · 3 場","HKU CYM Studio · 3 performances"),[shot('actor-4','明桃','Ming Tao'),shot('actor-5','明桃','Ming Tao')]),
project(t('《藍藍心－心之所願》','Blue Heart'),t('Alice · 主演','Alice · Lead'),t("中環 Fringe Club · 5 場","Fringe Club, Central · 5 performances"),[shot('actor-6','Alice','Alice'),shot('actor-7','Alice','Alice')]),
project(t('《Dear Evan Hansen》','Dear Evan Hansen'),t('Heidi Hansen','Heidi Hansen'),t("香港大學 CYM Studio · 3 場","HKU CYM Studio · 3 performances"),[shot('actor-8','Heidi Hansen 角色宣傳照','Heidi Hansen cast portrait')]),
project(t('近期參演項目','Upcoming stage work'),t('香港藝穗節 2027','Hong Kong Fringe Festival 2027'),t('',''),[
 shot('fringe-attention','《注意力戰爭》｜飾演莉迪亞','Attention War | Lydia'),
 shot('fringe-juliet','《朱麗葉和祝英臺》｜飾演祝英臺','Juliet & Jul-yingtai | Zhu Yingtai')
]),
],interests:[
 {title:t('表演訓練','Performance Training'),description:t('在上海戲劇學院形體老師指導下完成兩個月的形體訓練，涵蓋呼吸、脊柱運動及獨舞。','Completed two months of movement training with a Shanghai Theatre Academy instructor, covering breath, spinal movement and solo work.')},
 {title:t('電結他','Electric Guitar'),images:['guitar-1','guitar-2']},
 {title:t('國際標準舞','International Ballroom & Latin'),description:t('倫巴、恰恰及桑巴。','Rumba, cha-cha and samba.')},
 {title:t('滬劇演唱','Shanghai Opera Singing')},
 {title:t('音樂劇演唱','Musical Theatre Singing'),cover:'musical-theatre-singing',link:'https://youtube.com/shorts/HmeCDlT3cJc'}
]},
design:{title:t('視覺設計','Visual Design'),cover:'live-2',intro:t('活動主視覺、餐飲排版、產品海報與 Photoshop 拼貼。','Event visuals, menu design, a product poster and Photoshop collage.'),works:[
project(t('陸人計劃 · 2024 Live《光合作用》','Landman Plan · 2024 Live: Photosynthesis'),t('微信公眾號排版','WeChat editorial layout'),t("",""),pics('live',21),{visibleImages:21,verticalGallery:true}),
project(t('陸人計劃 · 社團招新','Landman Plan · Recruitment'),t('微信推文排版','WeChat editorial layout'),t("",""),pics('recruit',11),{visibleImages:11,verticalGallery:true}),
project(t('《春日有癮 Springtime》','Springtime Live'),t('演出背景板設計','Live backdrop design'),t("",""),pics('spring',9).slice(1),{visibleImages:8}),
project(t('花見酒','Hanami Sake'),t('活動主視覺 · 花材與清酒排版','Event key visual · Flower and sake pairing layout'),t("",""),['design-1','design-2']),
project(t('菜單排版設計','Menu Layout Design'),t('菜單 · 套餐推廣 · 酒款排版','Menus · Set-menu promotion · Sake selection layout'),t("和粹春季限定鰆魚宴與板前壽司套餐。","Seasonal fish and sushi set menus for 和粹."),['design-3','design-4']),
project(t('App 產品概念海報','App Product Concept Poster'),t('StarIsland · 團隊課程項目','StarIsland · Team course project'),t("整理產品概念、使用者流程與介面原型。團隊項目在 26 組中排名第 3。","Product concept, user flow and interface prototype. Team project ranked third out of 26."),['star-1']),
]},
media:{title:t('影像與聲音','Film & Audio'),cover:'media-4',intro:t('短片表演、腳本、剪輯與播客作品。','Acting, scripting, editing and podcast projects.'),works:[
project(t('《Jasmine》','Jasmine'),t('短片 · 主演、參與剪輯','Short film · Lead performer, contributing editor'),t("",""),['jasmine'],{groupTitle:t('短片','Short Films'),link:'https://youtu.be/vPgAW2KpvRY',action:t('在 YouTube 觀看','Watch on YouTube')}),
project(t('《Goldfish》','Goldfish'),t('約兩分鐘 · 構思、腳本、剪輯','Approx. two minutes · Concept, script and edit'),t("",""),['media-4'],{link:'https://youtu.be/uOhuyWDgXpI',action:t('在 YouTube 觀看','Watch on YouTube')}),
project(t('The Common Room — For Queer Communities','The Common Room — For Queer Communities'),t('播客','Podcast'),t("聚焦農村酷兒男性的經驗。","Experiences of rural queer men."),['media-2'],{groupTitle:t('播客','Podcasts'),largeCover:true,link:'https://youtu.be/uaRux6CCK3U',action:t('在 YouTube 收聽','Listen on YouTube')}),
project(t('Chinese Single Mother Family Myths & Realities','Chinese Single Mother Family Myths & Realities'),t('播客','Podcast'),t("探討華人單親母親家庭的生活實況與常見迷思。","Lived realities and common myths about Chinese single-mother families."),['media-3'],{largeCover:true,link:'https://youtu.be/8AtQsWUlq8c',action:t('在 YouTube 收聽','Listen on YouTube')})
]},
photo:{title:t('劇場攝影','Photography'),cover:'photo-4',intro:t('趙安妮拍攝的演出劇照與劇場攝影選輯。','Stage photography by Zhao Anni.'),works:[
project(t('《丁西林三則》','Three Short Plays by Ding Xilin'),t('演出攝影 · 香港大學噗抓馬 · CYM 303 Studio','Stage photography · HKU PuDrama · CYM 303 Studio'),t("《酒後》及《馬蜂》劇照。","Production photographs from After Drinking and The Hornet."),[shot('photo-6','《酒後》','After Drinking'),shot('photo-7','《馬蜂》','The Hornet'),shot('photo-8','《馬蜂》','The Hornet')],{stackedPortrait:true}),
project(t('劇場攝影選輯','Selected theatre photographs'),t('攝影｜趙安妮','Photography by Zhao Anni'),t("",""),[1,2,3,4,5,9,10].map(i=>'photo-'+i),{visibleImages:7})
]},
experience:{title:t('經歷與技能','Experience & Skills'),cover:'experience-cover',groups:[
 {title:t('工作經歷','Work Experience'),entries:[
  {name:t('戴德梁行','Cushman & Wakefield'),role:t('市場實習生','Marketing Intern'),date:t('2026 年 5–8 月 · 上海','May–Aug 2026 · Shanghai'),video:{file:'power-bi-dashboard-demo.mp4',title:t('Power BI 數據看板演示','Power BI Dashboard Demo')},bullets:[
   t('製作約 30 份客戶推介簡報，整理項目賣點與版面，支援市場推廣及客戶推薦。','Produced about 30 client teaser decks, organizing key selling points and layouts for client outreach.'),
   t('參與涵蓋 10 項物流資產的提案，整理市場定位、定價策略及資本化率分析。','Contributed to a pitch covering 10 logistics assets, with market positioning, pricing strategy and cap-rate analysis.'),
   t('清理 10 年交易資料，製作涵蓋 20 宗交易的 Power BI 看板，並進行市場、競爭對手及實地調研。','Cleaned ten years of transaction data, built a Power BI dashboard covering 20 deals, and conducted market, competitor and field research.')
  ]},
  {name:t('Amrita Capital Limited','Amrita Capital Limited'),role:t('資產管理投資實習生','Asset Management Investment Intern'),date:t('2025 年 2–8 月 · 香港','Feb–Aug 2025 · Hong Kong'),bullets:[
   t('篩選及評估逾 30 隻基金，比較表現和條款，支援投資委員會報告。','Screened and evaluated more than 30 funds, comparing performance and terms for investment committee reports.'),
   t('製作及匯報客戶財務報告與月度投資組合簡報，另撰寫 30 頁醫療行業研究報告。','Prepared and presented client reports and monthly portfolio newsletters, and authored a 30-page healthcare industry report.'),
   t('管理逾 60 項基金表現記錄及客戶對帳，以飛書多維表格自動化任務追蹤，獲 3 個團隊採用。','Maintained over 60 fund performance records and client reconciliations. Built a Lark Base task workflow adopted by three teams.')
  ]},
  {name:t('Eschange Investment Limited','Eschange Investment Limited'),role:t('創投投資團隊實習生','Venture Capital Investment Intern'),date:t('2024 年 12 月至 2025 年 1 月 · 香港','Dec 2024–Jan 2025 · Hong Kong'),bullets:[
   t('研究 AI 應用方向及市場資料，對比 AI 時裝平台與同類產品，整理內部研究報告。','Researched AI applications and markets, benchmarked an AI fashion platform, and prepared internal reports.')
  ]}
 ]},
 {title:t('校園與教育','Campus & Education'),entries:[
  {name:t('香港大學','The University of Hong Kong'),role:t('工商管理學士','Bachelor of Business Administration'),date:t('2023 年 9 月起','Since Sep 2023'),bullets:[
   t('2024–25 學年院長嘉許名單。','Dean’s Honours List, 2024–25.')
  ]},
  {name:t('香港大學學生大使','HKU Student Ambassador'),date:t('2025 年春','Spring 2025'),bullets:[
   t('支援約 150 名學生參與並完成校內計劃，協助溝通和活動流程。','Supported approximately 150 students in completing a university programme through participant communication and activity coordination.')
  ]}
 ]}
 ],skills:[
  [t('推廣與內容','Promotion & Content'),t('社群內容策劃、微信公眾號文案與排版、演出宣傳、客戶推介材料','Social content planning, WeChat copy and layout, event promotion, client-facing materials')],
  [t('設計與影像','Design & Media'),t('Adobe Photoshop、Adobe Illustrator、Figma、PowerPoint、剪映、DaVinci Resolve、演出攝影','Adobe Photoshop, Adobe Illustrator, Figma, PowerPoint, Jianying, DaVinci Resolve, stage photography')],
  [t('協作與數據','Collaboration & Data'),t('飛書多維表格、Excel、Outlook、Power BI、Stata、ArcGIS','Lark Base, Excel, Outlook, Power BI, Stata, ArcGIS')],
  [t('語言','Languages'),t('普通話（母語）、英語（IELTS 7.0）、粵語（基礎）、日語（基礎）','Mandarin (native), English (IELTS 7.0), Cantonese (basic), Japanese (basic)')]
 ]}
};
