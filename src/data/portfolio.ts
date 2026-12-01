// Этот файл сгенерирован скриптом scripts/generate-portfolio-data.mjs
// Если нужно перегенерировать: npm run portfolio:generate

export type PortfolioCategory =
  | "Все"
  | "Разное"
  | "Столешницы"
  | "Лестницы и ступени"
  | "Подоконники"
  | "Камины и барбекю"
  | "Полы"
  | "Камины"
  | "Барбекю"
  | "Санузлы и хамамы"
  | "Входные группы"
  | "Социально значимые объекты"
  | "Раковины"
  | "Фасады";

export type PortfolioItem = {
  id: string;
  src: string;
  categories: PortfolioCategory[];
  // optional: подпись/материал — можно добавить позже
  title?: string;
  material?: string;
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "Все",
  "Лестницы и ступени",
  "Столешницы",
  "Подоконники",
  "Камины и барбекю",
  "Полы",
  "Санузлы и хамамы",
  "Входные группы",
  "Социально значимые объекты",
  "Разное",
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    "id": "12ddd795-6edc-443f-9de9-04769999ddd0",
    "src": "/images/portfolio/all/12ddd795-6edc-443f-9de9-04769999ddd0.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "95ee9953-7a9c-42c7-9a8a-a341e7dfbea2",
    "src": "/images/portfolio/all/95ee9953-7a9c-42c7-9a8a-a341e7dfbea2.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "4c1f2503-7f75-4a97-bfa7-2a22dbd8ecd7",
    "src": "/images/portfolio/all/4c1f2503-7f75-4a97-bfa7-2a22dbd8ecd7.jpg",
    "categories": [
      "Входные группы",
      "Лестницы и ступени"
    ]
  },
  {
    "id": "889538c9-aae0-4bb7-85df-fa0a211da1c9",
    "src": "/images/portfolio/all/889538c9-aae0-4bb7-85df-fa0a211da1c9.jpg",
    "categories": [
      "Входные группы",
      "Лестницы и ступени"
    ]
  },
  {
    "id": "2e998fcd-1477-49da-a85b-53cff2a204b8",
    "src": "/images/portfolio/all/2e998fcd-1477-49da-a85b-53cff2a204b8.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "302a1ac0-8a0c-485b-82d0-8ff8e9f44bc1",
    "src": "/images/portfolio/all/302a1ac0-8a0c-485b-82d0-8ff8e9f44bc1.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "572d68b7-607c-43b8-8960-7fe26d4c64f6",
    "src": "/images/portfolio/all/572d68b7-607c-43b8-8960-7fe26d4c64f6.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "5e027920-6d7c-4fbb-9813-cf5287bd7968",
    "src": "/images/portfolio/all/5e027920-6d7c-4fbb-9813-cf5287bd7968.jpg",
    "categories": [
      "Входные группы",
      "Лестницы и ступени"
    ]
  },
  {
    "id": "60064dda-1dda-4ef4-bb1b-2238e1201396",
    "src": "/images/portfolio/all/60064dda-1dda-4ef4-bb1b-2238e1201396.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "72067cd8-9908-47cd-93fc-3a79b5efe079",
    "src": "/images/portfolio/all/72067cd8-9908-47cd-93fc-3a79b5efe079.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "b1de8206-298e-4d63-95fa-ccda239b231e",
    "src": "/images/portfolio/all/b1de8206-298e-4d63-95fa-ccda239b231e.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "fullsizerender",
    "src": "/images/portfolio/all/fullsizerender.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_0095",
    "src": "/images/portfolio/all/img_0095.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_0094",
    "src": "/images/portfolio/all/img_0094.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_0093",
    "src": "/images/portfolio/all/img_0093.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_0090",
    "src": "/images/portfolio/all/img_0090.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_0092",
    "src": "/images/portfolio/all/img_0092.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_0091",
    "src": "/images/portfolio/all/img_0091.jpg",
    "categories": [
      "Подоконники"
    ]
  },
  {
    "id": "img_0143",
    "src": "/images/portfolio/all/img_0143.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_0144",
    "src": "/images/portfolio/all/img_0144.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_0190",
    "src": "/images/portfolio/all/img_0190.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_0319",
    "src": "/images/portfolio/all/img_0319.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_0549",
    "src": "/images/portfolio/all/img_0549.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_0584",
    "src": "/images/portfolio/all/img_0584.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_0638",
    "src": "/images/portfolio/all/img_0638.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_0910",
    "src": "/images/portfolio/all/img_0910.jpg",
    "categories": [
      "Социально значимые объекты",
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_1010",
    "src": "/images/portfolio/all/img_1010.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_1012",
    "src": "/images/portfolio/all/img_1012.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_1013",
    "src": "/images/portfolio/all/img_1013.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_1097",
    "src": "/images/portfolio/all/img_1097.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_1116",
    "src": "/images/portfolio/all/img_1116.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_1182",
    "src": "/images/portfolio/all/img_1182.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_1184",
    "src": "/images/portfolio/all/img_1184.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_1237",
    "src": "/images/portfolio/all/img_1237.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_1262",
    "src": "/images/portfolio/all/img_1262.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_1282",
    "src": "/images/portfolio/all/img_1282.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_1299",
    "src": "/images/portfolio/all/img_1299.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_1434",
    "src": "/images/portfolio/all/img_1434.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_1451",
    "src": "/images/portfolio/all/img_1451.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_1454",
    "src": "/images/portfolio/all/img_1454.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_1514",
    "src": "/images/portfolio/all/img_1514.jpg",
    "categories": [
      "Входные группы",
      "Фасады"
    ]
  },
  {
    "id": "img_1685",
    "src": "/images/portfolio/all/img_1685.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_1762",
    "src": "/images/portfolio/all/img_1762.jpg",
    "categories": [
      "Лестницы и ступени",
      "Входные группы"
    ]
  },
  {
    "id": "img_1949",
    "src": "/images/portfolio/all/img_1949.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_1989",
    "src": "/images/portfolio/all/img_1989.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_2096",
    "src": "/images/portfolio/all/img_2096.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_2102",
    "src": "/images/portfolio/all/img_2102.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_2275",
    "src": "/images/portfolio/all/img_2275.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_2332",
    "src": "/images/portfolio/all/img_2332.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "img_2492",
    "src": "/images/portfolio/all/img_2492.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_2733",
    "src": "/images/portfolio/all/img_2733.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_3058",
    "src": "/images/portfolio/all/img_3058.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_3185",
    "src": "/images/portfolio/all/img_3185.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_3506",
    "src": "/images/portfolio/all/img_3506.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_3507",
    "src": "/images/portfolio/all/img_3507.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_3669",
    "src": "/images/portfolio/all/img_3669.jpg",
    "categories": [
      "Социально значимые объекты",
      "Лестницы и ступени",
      "Входные группы"
    ]
  },
  {
    "id": "img_4083",
    "src": "/images/portfolio/all/img_4083.jpg",
    "categories": [
      "Лестницы и ступени",
      "Входные группы"
    ]
  },
  {
    "id": "img_4164",
    "src": "/images/portfolio/all/img_4164.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_4276",
    "src": "/images/portfolio/all/img_4276.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_4634",
    "src": "/images/portfolio/all/img_4634.jpg",
    "categories": [
      "Полы"
    ]
  },
  {
    "id": "img_4685",
    "src": "/images/portfolio/all/img_4685.jpg",
    "categories": [
      "Столешницы",
      "Подоконники"
    ]
  },
  {
    "id": "img_4756",
    "src": "/images/portfolio/all/img_4756.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_4769",
    "src": "/images/portfolio/all/img_4769.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_4770",
    "src": "/images/portfolio/all/img_4770.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_4991",
    "src": "/images/portfolio/all/img_4991.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_5006",
    "src": "/images/portfolio/all/img_5006.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_5030",
    "src": "/images/portfolio/all/img_5030.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "img_5098",
    "src": "/images/portfolio/all/img_5098.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_5128",
    "src": "/images/portfolio/all/img_5128.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_5216",
    "src": "/images/portfolio/all/img_5216.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_5218",
    "src": "/images/portfolio/all/img_5218.jpg",
    "categories": [
      "Барбекю"
    ]
  },
  {
    "id": "img_5260",
    "src": "/images/portfolio/all/img_5260.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_5280",
    "src": "/images/portfolio/all/img_5280.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_5362",
    "src": "/images/portfolio/all/img_5362.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_5787",
    "src": "/images/portfolio/all/img_5787.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_6061",
    "src": "/images/portfolio/all/img_6061.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_6261",
    "src": "/images/portfolio/all/img_6261.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_6280",
    "src": "/images/portfolio/all/img_6280.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_6661",
    "src": "/images/portfolio/all/img_6661.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_6773",
    "src": "/images/portfolio/all/img_6773.jpg",
    "categories": [
      "Полы"
    ]
  },
  {
    "id": "img_7229",
    "src": "/images/portfolio/all/img_7229.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_7327",
    "src": "/images/portfolio/all/img_7327.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_7328",
    "src": "/images/portfolio/all/img_7328.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_7330",
    "src": "/images/portfolio/all/img_7330.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_7338",
    "src": "/images/portfolio/all/img_7338.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_7340",
    "src": "/images/portfolio/all/img_7340.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_7392",
    "src": "/images/portfolio/all/img_7392.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_7394",
    "src": "/images/portfolio/all/img_7394.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_7413",
    "src": "/images/portfolio/all/img_7413.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_7415",
    "src": "/images/portfolio/all/img_7415.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_7679",
    "src": "/images/portfolio/all/img_7679.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_7680",
    "src": "/images/portfolio/all/img_7680.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_7681",
    "src": "/images/portfolio/all/img_7681.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_7917",
    "src": "/images/portfolio/all/img_7917.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_7918",
    "src": "/images/portfolio/all/img_7918.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "img_7947",
    "src": "/images/portfolio/all/img_7947.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_8047",
    "src": "/images/portfolio/all/img_8047.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "img_8069",
    "src": "/images/portfolio/all/img_8069.jpg",
    "categories": [
      "Социально значимые объекты",
      "Лестницы и ступени",
      "Входные группы"
    ]
  },
  {
    "id": "img_8070",
    "src": "/images/portfolio/all/img_8070.jpg",
    "categories": [
      "Социально значимые объекты",
      "Лестницы и ступени",
      "Входные группы"
    ]
  },
  {
    "id": "img_8285",
    "src": "/images/portfolio/all/img_8285.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_8445",
    "src": "/images/portfolio/all/img_8445.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_8447",
    "src": "/images/portfolio/all/img_8447.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_8458",
    "src": "/images/portfolio/all/img_8458.jpg",
    "categories": [
      "Подоконники"
    ]
  },
  {
    "id": "img_8463",
    "src": "/images/portfolio/all/img_8463.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "img_8465",
    "src": "/images/portfolio/all/img_8465.jpg",
    "categories": [
      "Полы"
    ]
  },
  {
    "id": "img_8557",
    "src": "/images/portfolio/all/img_8557.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_8562",
    "src": "/images/portfolio/all/img_8562.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_8570",
    "src": "/images/portfolio/all/img_8570.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_8571",
    "src": "/images/portfolio/all/img_8571.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_8576",
    "src": "/images/portfolio/all/img_8576.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "img_8585",
    "src": "/images/portfolio/all/img_8585.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "img_8588",
    "src": "/images/portfolio/all/img_8588.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "img_8592",
    "src": "/images/portfolio/all/img_8592.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_8595",
    "src": "/images/portfolio/all/img_8595.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "img_9108",
    "src": "/images/portfolio/all/img_9108.jpg",
    "categories": [
      "Входные группы"
    ]
  },
  {
    "id": "img_9188",
    "src": "/images/portfolio/all/img_9188.jpg",
    "categories": [
      "Камины",
      "Барбекю"
    ]
  },
  {
    "id": "img_9415",
    "src": "/images/portfolio/all/img_9415.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_9417",
    "src": "/images/portfolio/all/img_9417.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_9610",
    "src": "/images/portfolio/all/img_9610.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "img_9668",
    "src": "/images/portfolio/all/img_9668.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_9671",
    "src": "/images/portfolio/all/img_9671.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_9673",
    "src": "/images/portfolio/all/img_9673.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_9676",
    "src": "/images/portfolio/all/img_9676.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "img_0906",
    "src": "/images/portfolio/all/img_0906.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "507397de-437a-4468-a67c-452659161588",
    "src": "/images/portfolio/all/507397de-437a-4468-a67c-452659161588.jpg",
    "categories": [
      "Входные группы"
    ]
  },
  {
    "id": "img_0927",
    "src": "/images/portfolio/all/img_0927.jpg",
    "categories": [
      "Подоконники"
    ]
  },
  {
    "id": "img_1438",
    "src": "/images/portfolio/all/img_1438.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "img_8574",
    "src": "/images/portfolio/all/img_8574.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "img_8582",
    "src": "/images/portfolio/all/img_8582.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "img_8584",
    "src": "/images/portfolio/all/img_8584.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "img_8560",
    "src": "/images/portfolio/all/img_8560.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "419378ba-0118-42cb-ac3a-446c96695dc0",
    "src": "/images/portfolio/all/419378ba-0118-42cb-ac3a-446c96695dc0.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "b4a657c5-212b-4a56-b0fe-bf3ad4c47614",
    "src": "/images/portfolio/all/b4a657c5-212b-4a56-b0fe-bf3ad4c47614.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1223",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1223.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1224",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1224.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1225",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1225.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1226",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1226.jpg",
    "categories": [
      "Полы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1227",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1227.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1228",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1228.jpg",
    "categories": [
      "Социально значимые объекты",
      "Полы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1229",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1229.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1230",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1230.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1231",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1231.jpg",
    "categories": [
      "Социально значимые объекты"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-31_1232",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-31_1232.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-37_1233",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-37_1233.jpg",
    "categories": [
      "Раковины",
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-37_1234",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-37_1234.jpg",
    "categories": [
      "Раковины",
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-37_1236",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-37_1236.jpg",
    "categories": [
      "Входные группы",
      "Фасады"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-37_1238",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-37_1238.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-37_1240",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-37_1240.jpg",
    "categories": [
      "Раковины",
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-37_1242",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-37_1242.jpg",
    "categories": [
      "Раковины",
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-44_1245",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-44_1245.jpg",
    "categories": [
      "Раковины",
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-44_1246",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-44_1246.jpg",
    "categories": [
      "Подоконники"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-44_1247",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-44_1247.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-44_1250",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-44_1250.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-44_1251",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-44_1251.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-44_1252",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-44_1252.jpg",
    "categories": [
      "Социально значимые объекты",
      "Лестницы и ступени"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-50_1253",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-50_1253.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-50_1256",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-50_1256.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-50_1257",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-50_1257.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-50_1258",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-50_1258.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-50_1259",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-50_1259.jpg",
    "categories": [
      "Санузлы и хамамы",
      "Раковины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-50_1260",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-50_1260.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-50_1262",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-50_1262.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-58_1263",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-58_1263.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-58_1265",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-58_1265.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-58_1266",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-58_1266.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-58_1267",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-58_1267.jpg",
    "categories": [
      "Разное"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-58_1269",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-58_1269.jpg",
    "categories": [
      "Лестницы и ступени",
      "Входные группы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-58_1270",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-58_1270.jpg",
    "categories": [
      "Лестницы и ступени",
      "Входные группы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-58_1271",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-58_1271.jpg",
    "categories": [
      "Камины",
      "Полы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-33-58_1272",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-33-58_1272.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-03_1273",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-03_1273.jpg",
    "categories": [
      "Раковины",
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-03_1274",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-03_1274.jpg",
    "categories": [
      "Подоконники"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-03_1276",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-03_1276.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-03_1277",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-03_1277.jpg",
    "categories": [
      "Полы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-03_1278",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-03_1278.jpg",
    "categories": [
      "Раковины",
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-03_1279",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-03_1279.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-03_1280",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-03_1280.jpg",
    "categories": [
      "Раковины",
      "Столешницы",
      "Полы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-03_1281",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-03_1281.jpg",
    "categories": [
      "Раковины",
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-08_1283",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-08_1283.jpg",
    "categories": [
      "Раковины",
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-08_1284",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-08_1284.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-08_1285",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-08_1285.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-08_1287",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-08_1287.jpg",
    "categories": [
      "Раковины",
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-08_1288",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-08_1288.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-08_1289",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-08_1289.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-08_1291",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-08_1291.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-08_1292",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-08_1292.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-14_1293",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-14_1293.jpg",
    "categories": [
      "Полы",
      "Лестницы и ступени"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-14_1294",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-14_1294.jpg",
    "categories": [
      "Полы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-14_1295",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-14_1295.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-14_1296",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-14_1296.jpg",
    "categories": [
      "Лестницы и ступени"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-14_1297",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-14_1297.jpg",
    "categories": [
      "Раковины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-14_1298",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-14_1298.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-14_1299",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-14_1299.jpg",
    "categories": [
      "Раковины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-14_1301",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-14_1301.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-14_1302",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-14_1302.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-20_1303",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-20_1303.jpg",
    "categories": [
      "Камины",
      "Полы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-20_1304",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-20_1304.jpg",
    "categories": [
      "Раковины",
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-20_1305",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-20_1305.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-20_1307",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-20_1307.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-20_1308",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-20_1308.jpg",
    "categories": [
      "Камины",
      "Полы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-20_1309",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-20_1309.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-20_1310",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-20_1310.jpg",
    "categories": [
      "Санузлы и хамамы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-20_1312",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-20_1312.jpg",
    "categories": [
      "Столешницы"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-26_1315",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-26_1315.jpg",
    "categories": [
      "Камины"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-26_1316",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-26_1316.jpg",
    "categories": [
      "Столешницы",
      "Подоконники"
    ]
  },
  {
    "id": "2026-11__photo_2026-11-20_13-34-26_1321",
    "src": "/images/portfolio/all/2026-11__photo_2026-11-20_13-34-26_1321.jpg",
    "categories": [
      "Лестницы и ступени",
      "Полы"
    ]
  }
];
