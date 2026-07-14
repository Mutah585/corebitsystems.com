// src/data/locations.ts

export interface Location {
  slug: string;
  names: {
    en: string;
    ru: string;
    bg: string;
  };
  country: {
    en: string;
    ru: string;
    bg: string;
  };
}

const countries = {
  russia: { en: "Russia", ru: "Россия", bg: "Русия" },
  serbia: { en: "Serbia", ru: "Сербия", bg: "Сърбия" },
  cyprus: { en: "Cyprus", ru: "Кипр", bg: "Кипър" },
  georgia: { en: "Georgia", ru: "Грузия", bg: "Грузия" },
  armenia: { en: "Armenia", ru: "Армения", bg: "Армения" },
  kazakhstan: { en: "Kazakhstan", ru: "Казахстан", bg: "Казахстан" },
  azerbaijan: { en: "Azerbaijan", ru: "Азербайджан", bg: "Азербайджан" },
  bulgaria: { en: "Bulgaria", ru: "Болгария", bg: "България" },
  germany: { en: "Germany", ru: "Германия", bg: "Германия" },
  france: { en: "France", ru: "Франция", bg: "Франция" },
  poland: { en: "Poland", ru: "Польша", bg: "Полша" },
  spain: { en: "Spain", ru: "Испания", bg: "Испания" },
  italy: { en: "Italy", ru: "Италия", bg: "Италия" },
  uk: { en: "United Kingdom", ru: "Великобритания", bg: "Обединено кралство" },
  netherlands: { en: "Netherlands", ru: "Нидерланды", bg: "Нидерландия" },
  romania: { en: "Romania", ru: "Румыния", bg: "Румъния" },
  greece: { en: "Greece", ru: "Греция", bg: "Гърция" },
  portugal: { en: "Portugal", ru: "Португалия", bg: "Португалия" },
  austria: { en: "Austria", ru: "Австрия", bg: "Австрия" },
  switzerland: { en: "Switzerland", ru: "Швейцария", bg: "Швейцария" },
  sweden: { en: "Sweden", ru: "Швеция", bg: "Швеция" },
  norway: { en: "Norway", ru: "Норвегия", bg: "Норвегия" },
  denmark: { en: "Denmark", ru: "Дания", bg: "Дания" },
  finland: { en: "Finland", ru: "Финляндия", bg: "Финландия" },
  ireland: { en: "Ireland", ru: "Ирландия", bg: "Ирландия" },
  czech: { en: "Czech Republic", ru: "Чехия", bg: "Чехия" },
  hungary: { en: "Hungary", ru: "Венгрия", bg: "Унгария" },
  belgium: { en: "Belgium", ru: "Бельгия", bg: "Белгия" },
};

const rawLocations = [
  // 6 Russian Cities
  { slug: "moscow", country: "russia", en: "Moscow", ru: "Москва", bg: "Москва" },
  { slug: "saint-petersburg", country: "russia", en: "St. Petersburg", ru: "Санкт-Петербург", bg: "Санкт Петербург" },
  { slug: "novosibirsk", country: "russia", en: "Novosibirsk", ru: "Новосибирск", bg: "Новосибирск" },
  { slug: "yekaterinburg", country: "russia", en: "Yekaterinburg", ru: "Екатеринбург", bg: "Екатеринбург" },
  { slug: "kazan", country: "russia", en: "Kazan", ru: "Казань", bg: "Казан" },
  { slug: "nizhny-novgorod", country: "russia", en: "Nizhny Novgorod", ru: "Нижний Новгород", bg: "Нижни Новгород" },

  // 6 IT Relocation Hubs
  { slug: "belgrade", country: "serbia", en: "Belgrade", ru: "Белград", bg: "Белград" },
  { slug: "limassol", country: "cyprus", en: "Limassol", ru: "Лимассол", bg: "Лимасол" },
  { slug: "tbilisi", country: "georgia", en: "Tbilisi", ru: "Тбилиси", bg: "Тбилиси" },
  { slug: "yerevan", country: "armenia", en: "Yerevan", ru: "Ереван", bg: "Ереван" },
  { slug: "astana", country: "kazakhstan", en: "Astana", ru: "Астана", bg: "Астана" },
  { slug: "baku", country: "azerbaijan", en: "Baku", ru: "Баку", bg: "Баку" },

  // Bulgaria (10 cities)
  { slug: "sofia", country: "bulgaria", en: "Sofia", ru: "София", bg: "София" },
  { slug: "plovdiv", country: "bulgaria", en: "Plovdiv", ru: "Пловдив", bg: "Пловдив" },
  { slug: "varna", country: "bulgaria", en: "Varna", ru: "Варна", bg: "Варна" },
  { slug: "burgas", country: "bulgaria", en: "Burgas", ru: "Бургас", bg: "Бургас" },
  { slug: "ruse", country: "bulgaria", en: "Ruse", ru: "Русе", bg: "Русе" },
  { slug: "stara-zagora", country: "bulgaria", en: "Stara Zagora", ru: "Стара Загора", bg: "Стара Загора" },
  { slug: "pleven", country: "bulgaria", en: "Pleven", ru: "Плевен", bg: "Плевен" },
  { slug: "sliven", country: "bulgaria", en: "Sliven", ru: "Сливен", bg: "Сливен" },
  { slug: "dobrich", country: "bulgaria", en: "Dobrich", ru: "Добрич", bg: "Добрич" },
  { slug: "shumen", country: "bulgaria", en: "Shumen", ru: "Шумен", bg: "Шумен" },

  // Germany (20 cities)
  { slug: "berlin", country: "germany", en: "Berlin", ru: "Берлин", bg: "Берлин" },
  { slug: "hamburg", country: "germany", en: "Hamburg", ru: "Гамбург", bg: "Хамбург" },
  { slug: "munich", country: "germany", en: "Munich", ru: "Мюнхен", bg: "Мюнхен" },
  { slug: "cologne", country: "germany", en: "Cologne", ru: "Кёльн", bg: "Кьолн" },
  { slug: "frankfurt", country: "germany", en: "Frankfurt", ru: "Франкфурт", bg: "Франкфурт" },
  { slug: "stuttgart", country: "germany", en: "Stuttgart", ru: "Штутгарт", bg: "Щутгарт" },
  { slug: "dusseldorf", country: "germany", en: "Düsseldorf", ru: "Дюссельдорф", bg: "Дюселдорф" },
  { slug: "dortmund", country: "germany", en: "Dortmund", ru: "Дортмунд", bg: "Дортмунд" },
  { slug: "essen", country: "germany", en: "Essen", ru: "Эссен", bg: "Есен" },
  { slug: "leipzig", country: "germany", en: "Leipzig", ru: "Лейпциг", bg: "Лайпциг" },
  { slug: "bremen", country: "germany", en: "Bremen", ru: "Бремен", bg: "Бремен" },
  { slug: "dresden", country: "germany", en: "Dresden", ru: "Дрезден", bg: "Дрезден" },
  { slug: "hanover", country: "germany", en: "Hanover", ru: "Ганновер", bg: "Хановер" },
  { slug: "nuremberg", country: "germany", en: "Nuremberg", ru: "Нюрнберг", bg: "Нюрнберг" },
  { slug: "duisburg", country: "germany", en: "Duisburg", ru: "Дуйсбург", bg: "Дуисбург" },
  { slug: "bochum", country: "germany", en: "Bochum", ru: "Бохум", bg: "Бохум" },
  { slug: "wuppertal", country: "germany", en: "Wuppertal", ru: "Вупперталь", bg: "Вупертал" },
  { slug: "bielefeld", country: "germany", en: "Bielefeld", ru: "Билефельд", bg: "Билефелд" },
  { slug: "bonn", country: "germany", en: "Bonn", ru: "Бонн", bg: "Бонн" },
  { slug: "munster", country: "germany", en: "Münster", ru: "Мюнстер", bg: "Мюнстер" },

  // France (20 cities)
  { slug: "paris", country: "france", en: "Paris", ru: "Париж", bg: "Париж" },
  { slug: "marseille", country: "france", en: "Marseille", ru: "Марсель", bg: "Марсилия" },
  { slug: "lyon", country: "france", en: "Lyon", ru: "Лион", bg: "Лион" },
  { slug: "toulouse", country: "france", en: "Toulouse", ru: "Тулуза", bg: "Тулуза" },
  { slug: "nice", country: "france", en: "Nice", ru: "Ницца", bg: "Ница" },
  { slug: "nantes", country: "france", en: "Nantes", ru: "Нант", bg: "Нант" },
  { slug: "montpellier", country: "france", en: "Montpellier", ru: "Монпелье", bg: "Монпелие" },
  { slug: "strasbourg", country: "france", en: "Strasbourg", ru: "Страсбург", bg: "Страсбург" },
  { slug: "bordeaux", country: "france", en: "Bordeaux", ru: "Бордо", bg: "Бордо" },
  { slug: "lille", country: "france", en: "Lille", ru: "Лилль", bg: "Лил" },
  { slug: "rennes", country: "france", en: "Rennes", ru: "Ренн", bg: "Рен" },
  { slug: "reims", country: "france", en: "Reims", ru: "Реймс", bg: "Реймс" },
  { slug: "le-havre", country: "france", en: "Le Havre", ru: "Гавр", bg: "Хавър" },
  { slug: "toulon", country: "france", en: "Toulon", ru: "Тулон", bg: "Тулон" },
  { slug: "grenoble", country: "france", en: "Grenoble", ru: "Гренобль", bg: "Гренобъл" },
  { slug: "dijon", country: "france", en: "Dijon", ru: "Дижон", bg: "Дижон" },
  { slug: "angers", country: "france", en: "Angers", ru: "Анже", bg: "Анже" },
  { slug: "nimes", country: "france", en: "Nîmes", ru: "Ним", bg: "Ним" },
  { slug: "villeurbanne", country: "france", en: "Villeurbanne", ru: "Вийёрбан", bg: "Вилюрбан" },
  { slug: "saint-denis", country: "france", en: "Saint-Denis", ru: "Сен-Дени", bg: "Сен Дени" },

  // Poland (15 cities)
  { slug: "warsaw", country: "poland", en: "Warsaw", ru: "Варшава", bg: "Варшава" },
  { slug: "krakow", country: "poland", en: "Kraków", ru: "Краков", bg: "Краков" },
  { slug: "lodz", country: "poland", en: "Łódź", ru: "Лодзь", bg: "Лодз" },
  { slug: "wroclaw", country: "poland", en: "Wrocław", ru: "Вроцлав", bg: "Вроцлав" },
  { slug: "poznan", country: "poland", en: "Poznań", ru: "Познань", bg: "Познан" },
  { slug: "gdansk", country: "poland", en: "Gdańsk", ru: "Гданьск", bg: "Гданск" },
  { slug: "szczecin", country: "poland", en: "Szczecin", ru: "Щецин", bg: "Шчечин" },
  { slug: "bydgoszcz", country: "poland", en: "Bydgoszcz", ru: "Быдгощ", bg: "Бидгошч" },
  { slug: "lublin", country: "poland", en: "Lublin", ru: "Люблин", bg: "Люблин" },
  { slug: "bialystok", country: "poland", en: "Białystok", ru: "Белосток", bg: "Бялисток" },
  { slug: "katowice", country: "poland", en: "Katowice", ru: "Катовице", bg: "Катовице" },
  { slug: "gdynia", country: "poland", en: "Gdynia", ru: "Гдыня", bg: "Гдиня" },
  { slug: "czestochowa", country: "poland", en: "Częstochowa", ru: "Ченстохова", bg: "Ченстохова" },
  { slug: "radom", country: "poland", en: "Radom", ru: "Радом", bg: "Радом" },
  { slug: "torun", country: "poland", en: "Toruń", ru: "Торунь", bg: "Торун" },

  // Spain (15 cities)
  { slug: "madrid", country: "spain", en: "Madrid", ru: "Мадрид", bg: "Мадрид" },
  { slug: "barcelona", country: "spain", en: "Barcelona", ru: "Барселона", bg: "Барселона" },
  { slug: "valencia", country: "spain", en: "Valencia", ru: "Валенсия", bg: "Валенсия" },
  { slug: "seville", country: "spain", en: "Seville", ru: "Севилья", bg: "Севиля" },
  { slug: "zaragoza", country: "spain", en: "Zaragoza", ru: "Сарагоса", bg: "Сарагоса" },
  { slug: "malaga", country: "spain", en: "Malaga", ru: "Малага", bg: "Малага" },
  { slug: "murcia", country: "spain", en: "Murcia", ru: "Мурсия", bg: "Мурсия" },
  { slug: "palma", country: "spain", en: "Palma", ru: "Пальма-де-Майорка", bg: "Палма де Майорка" },
  { slug: "las-palmas", country: "spain", en: "Las Palmas", ru: "Лас-Пальмас", bg: "Лас Палмас" },
  { slug: "bilbao", country: "spain", en: "Bilbao", ru: "Бильбао", bg: "Билбао" },
  { slug: "alicante", country: "spain", en: "Alicante", ru: "Аликанте", bg: "Аликанте" },
  { slug: "cordoba", country: "spain", en: "Cordoba", ru: "Кордова", bg: "Кордоба" },
  { slug: "valladolid", country: "spain", en: "Valladolid", ru: "Вальядолид", bg: "Валядолид" },
  { slug: "vigo", country: "spain", en: "Vigo", ru: "Виго", bg: "Виго" },
  { slug: "gijon", country: "spain", en: "Gijon", ru: "Хихон", bg: "Хихон" },

  // Italy (15 cities)
  { slug: "rome", country: "italy", en: "Rome", ru: "Рим", bg: "Рим" },
  { slug: "milan", country: "italy", en: "Milan", ru: "Милан", bg: "Милано" },
  { slug: "naples", country: "italy", en: "Naples", ru: "Неаполь", bg: "Неапол" },
  { slug: "turin", country: "italy", en: "Turin", ru: "Турин", bg: "Торино" },
  { slug: "palermo", country: "italy", en: "Palermo", ru: "Палермо", bg: "Палермо" },
  { slug: "genoa", country: "italy", en: "Genoa", ru: "Генуя", bg: "Генуа" },
  { slug: "bologna", country: "italy", en: "Bologna", ru: "Болонья", bg: "Болоня" },
  { slug: "florence", country: "italy", en: "Florence", ru: "Флоренция", bg: "Флоренция" },
  { slug: "bari", country: "italy", en: "Bari", ru: "Бари", bg: "Бари" },
  { slug: "catania", country: "italy", en: "Catania", ru: "Катания", bg: "Катания" },
  { slug: "venice", country: "italy", en: "Venice", ru: "Венеция", bg: "Венеция" },
  { slug: "verona", country: "italy", en: "Verona", ru: "Верона", bg: "Верона" },
  { slug: "messina", country: "italy", en: "Messina", ru: "Мессина", bg: "Месина" },
  { slug: "padua", country: "italy", en: "Padua", ru: "Падуя", bg: "Падуа" },
  { slug: "trieste", country: "italy", en: "Trieste", ru: "Триест", bg: "Триест" },

  // United Kingdom (15 cities)
  { slug: "london", country: "uk", en: "London", ru: "Лондон", bg: "Лондон" },
  { slug: "birmingham", country: "uk", en: "Birmingham", ru: "Бирмингем", bg: "Бирмингам" },
  { slug: "glasgow", country: "uk", en: "Glasgow", ru: "Глазго", bg: "Глазгоу" },
  { slug: "liverpool", country: "uk", en: "Liverpool", ru: "Ливерпуль", bg: "Ливърпул" },
  { slug: "bristol", country: "uk", en: "Bristol", ru: "Бристоль", bg: "Бристол" },
  { slug: "manchester", country: "uk", en: "Manchester", ru: "Манчестер", bg: "Манчестър" },
  { slug: "sheffield", country: "uk", en: "Sheffield", ru: "Шеффилд", bg: "Шефилд" },
  { slug: "leeds", country: "uk", en: "Leeds", ru: "Лидс", bg: "Лийдс" },
  { slug: "edinburgh", country: "uk", en: "Edinburgh", ru: "Эдинбург", bg: "Единбург" },
  { slug: "leicester", country: "uk", en: "Leicester", ru: "Лестер", bg: "Лестър" },
  { slug: "coventry", country: "uk", en: "Coventry", ru: "Ковентри", bg: "Ковънтри" },
  { slug: "belfast", country: "uk", en: "Belfast", ru: "Белфаст", bg: "Белфаст" },
  { slug: "cardiff", country: "uk", en: "Cardiff", ru: "Кардифф", bg: "Кардиф" },
  { slug: "nottingham", country: "uk", en: "Nottingham", ru: "Ноттингем", bg: "Нотингам" },
  { slug: "newcastle", country: "uk", en: "Newcastle", ru: "Ньюкасл", bg: "Нюкасъл" },

  // Netherlands (10 cities)
  { slug: "amsterdam", country: "netherlands", en: "Amsterdam", ru: "Амстердам", bg: "Амстердам" },
  { slug: "rotterdam", country: "netherlands", en: "Rotterdam", ru: "Роттердам", bg: "Ротердам" },
  { slug: "the-hague", country: "netherlands", en: "The Hague", ru: "Гаага", bg: "Хага" },
  { slug: "utrecht", country: "netherlands", en: "Utrecht", ru: "Утрехт", bg: "Утрехт" },
  { slug: "eindhoven", country: "netherlands", en: "Eindhoven", ru: "Эйндховен", bg: "Айндховен" },
  { slug: "tilburg", country: "netherlands", en: "Tilburg", ru: "Тилбург", bg: "Тилбург" },
  { slug: "almere", country: "netherlands", en: "Almere", ru: "Алмере", bg: "Алмере" },
  { slug: "groningen", country: "netherlands", en: "Groningen", ru: "Гронинген", bg: "Гронинген" },
  { slug: "breda", country: "netherlands", en: "Breda", ru: "Бреда", bg: "Бреда" },
  { slug: "nijmegen", country: "netherlands", en: "Nijmegen", ru: "Nеймеген", bg: "Неймеген" },

  // Romania (10 cities)
  { slug: "bucharest", country: "romania", en: "Bucharest", ru: "Бухарест", bg: "Букурещ" },
  { slug: "cluj-napoca", country: "romania", en: "Cluj-Napoca", ru: "Клуж-Напока", bg: "Клуж-Напока" },
  { slug: "timisoara", country: "romania", en: "Timișoara", ru: "Тимишоара", bg: "Тимишоара" },
  { slug: "iasi", country: "romania", en: "Iași", ru: "Яссы", bg: "Яш" },
  { slug: "constanta", country: "romania", en: "Constanța", ru: "Констанца", bg: "Констанца" },
  { slug: "craiova", country: "romania", en: "Craiova", ru: "Крайова", bg: "Крайова" },
  { slug: "brasov", country: "romania", en: "Brașov", ru: "Брашов", bg: "Брашов" },
  { slug: "galati", country: "romania", en: "Galați", ru: "Галац", bg: "Галац" },
  { slug: "ploiesti", country: "romania", en: "Ploiești", ru: "Плоешти", bg: "Плоещ" },
  { slug: "oradea", country: "romania", en: "Oradea", ru: "Орадя", bg: "Орадя" },

  // Greece (8 cities)
  { slug: "athens", country: "greece", en: "Athens", ru: "Афины", bg: "Атина" },
  { slug: "thessaloniki", country: "greece", en: "Thessaloniki", ru: "Салоники", bg: "Солун" },
  { slug: "patras", country: "greece", en: "Patras", ru: "Патры", bg: "Патра" },
  { slug: "heraklion", country: "greece", en: "Heraklion", ru: "Ираклион", bg: "Ираклио" },
  { slug: "larissa", country: "greece", en: "Larissa", ru: "Лариса", bg: "Лариса" },
  { slug: "volos", country: "greece", en: "Volos", ru: "Волос", bg: "Волос" },
  { slug: "ioannina", country: "greece", en: "Ioannina", ru: "Янина", bg: "Янина" },
  { slug: "chania", country: "greece", en: "Chania", ru: "Ханья", bg: "Ханя" },

  // Portugal (8 cities)
  { slug: "lisbon", country: "portugal", en: "Lisbon", ru: "Лиссабон", bg: "Лисабон" },
  { slug: "porto", country: "portugal", en: "Porto", ru: "Порту", bg: "Порто" },
  { slug: "braga", country: "portugal", en: "Braga", ru: "Брага", bg: "Брага" },
  { slug: "coimbra", country: "portugal", en: "Coimbra", ru: "Коимбра", bg: "Коимбра" },
  { slug: "funchal", country: "portugal", en: "Funchal", ru: "Фуншал", bg: "Фуншал" },
  { slug: "faro", country: "portugal", en: "Faro", ru: "Фару", bg: "Фаро" },
  { slug: "setubal", country: "portugal", en: "Setúbal", ru: "Сетубал", bg: "Сетубал" },
  { slug: "aveiro", country: "portugal", en: "Aveiro", ru: "Авейру", bg: "Авейро" },

  // Austria (6 cities)
  { slug: "vienna", country: "austria", en: "Vienna", ru: "Вена", bg: "Виена" },
  { slug: "graz", country: "austria", en: "Graz", ru: "Грац", bg: "Грац" },
  { slug: "linz", country: "austria", en: "Linz", ru: "Линц", bg: "Линц" },
  { slug: "salzburg", country: "austria", en: "Salzburg", ru: "Зальцбург", bg: "Залцбург" },
  { slug: "innsbruck", country: "austria", en: "Innsbruck", ru: "Инсбрук", bg: "Инсбрук" },
  { slug: "klagenfurt", country: "austria", en: "Klagenfurt", ru: "Клагенфурт", bg: "Клагенфурт" },

  // Switzerland (6 cities)
  { slug: "zurich", country: "switzerland", en: "Zurich", ru: "Цюрих", bg: "Цюрих" },
  { slug: "geneva", country: "switzerland", en: "Geneva", ru: "Женева", bg: "Женева" },
  { slug: "basel", country: "switzerland", en: "Basel", ru: "Базель", bg: "Базел" },
  { slug: "lausanne", country: "switzerland", en: "Lausanne", ru: "Лозанна", bg: "Лозана" },
  { slug: "bern", country: "switzerland", en: "Bern", ru: "Берн", bg: "Берн" },
  { slug: "winterthur", country: "switzerland", en: "Winterthur", ru: "Винтертур", bg: "Винтертур" },

  // Sweden (6 cities)
  { slug: "stockholm", country: "sweden", en: "Stockholm", ru: "Стокгольм", bg: "Стокхолм" },
  { slug: "gothenburg", country: "sweden", en: "Gothenburg", ru: "Гётеборг", bg: "Гьотеборг" },
  { slug: "malmo", country: "sweden", en: "Malmö", ru: "Мальмё", bg: "Малмьо" },
  { slug: "uppsala", country: "sweden", en: "Uppsala", ru: "Уппсала", bg: "Упсала" },
  { slug: "linkoping", country: "sweden", en: "Linköping", ru: "Линчёпинг", bg: "Линшьопинг" },
  { slug: "vasteras", country: "sweden", en: "Västerås", ru: "Вестерос", bg: "Вестерос" },

  // Norway (6 cities)
  { slug: "oslo", country: "norway", en: "Oslo", ru: "Осло", bg: "Осло" },
  { slug: "bergen", country: "norway", en: "Bergen", ru: "Берген", bg: "Берген" },
  { slug: "trondheim", country: "norway", en: "Trondheim", ru: "Тронхейм", bg: "Тронхайм" },
  { slug: "stavanger", country: "norway", en: "Stavanger", ru: "Ставангер", bg: "Ставангер" },
  { slug: "sandnes", country: "norway", en: "Sandnes", ru: "Саннес", bg: "Саннес" },
  { slug: "kristiansand", country: "norway", en: "Kristiansand", ru: "Кристиансанн", bg: "Кристиансан" },

  // Denmark (6 cities)
  { slug: "copenhagen", country: "denmark", en: "Copenhagen", ru: "Копенгаген", bg: "Копенхаген" },
  { slug: "aarhus", country: "denmark", en: "Aarhus", ru: "Орхус", bg: "Орхус" },
  { slug: "odense", country: "denmark", en: "Odense", ru: "Оденсе", bg: "Оденсе" },
  { slug: "aalborg", country: "denmark", en: "Aalborg", ru: "Ольборг", bg: "Олборг" },
  { slug: "esbjerg", country: "denmark", en: "Esbjerg", ru: "Эсбьерг", bg: "Есберг" },
  { slug: "randers", country: "denmark", en: "Randers", ru: "Раннерс", bg: "Рандерс" },

  // Finland (6 cities)
  { slug: "helsinki", country: "finland", en: "Helsinki", ru: "Хельсинки", bg: "Хелзинки" },
  { slug: "espoo", country: "finland", en: "Espoo", ru: "Эспоо", bg: "Еспоо" },
  { slug: "tampere", country: "finland", en: "Tampere", ru: "Тампере", bg: "Тампере" },
  { slug: "vantaa", country: "finland", en: "Vantaa", ru: "Вантаа", bg: "Вантаа" },
  { slug: "oulu", country: "finland", en: "Oulu", ru: "Оулу", bg: "Оулу" },
  { slug: "turku", country: "finland", en: "Turku", ru: "Турку", bg: "Турку" },

  // Ireland (6 cities)
  { slug: "dublin", country: "ireland", en: "Dublin", ru: "Дублин", bg: "Дъблин" },
  { slug: "cork", country: "ireland", en: "Cork", ru: "Корк", bg: "Корк" },
  { slug: "limerick", country: "ireland", en: "Limerick", ru: "Лимерик", bg: "Лимерик" },
  { slug: "galway", country: "ireland", en: "Galway", ru: "Голуэй", bg: "Голуей" },
  { slug: "waterford", country: "ireland", en: "Waterford", ru: "Уотерфорд", bg: "Уотърфорд" },
  { slug: "drogheda", country: "ireland", en: "Drogheda", ru: "Дроэда", bg: "Дроида" },

  // Czech Republic (6 cities)
  { slug: "prague", country: "czech", en: "Prague", ru: "Прага", bg: "Прага" },
  { slug: "brno", country: "czech", en: "Brno", ru: "Брно", bg: "Бърно" },
  { slug: "ostrava", country: "czech", en: "Ostrava", ru: "Острава", bg: "Острава" },
  { slug: "pilsen", country: "czech", en: "Pilsen", ru: "Пльзень", bg: "Пилзен" },
  { slug: "liberec", country: "czech", en: "Liberec", ru: "Либерец", bg: "Либерец" },
  { slug: "olomouc", country: "czech", en: "Olomouc", ru: "Оломоуц", bg: "Оломоуц" },

  // Hungary (6 cities)
  { slug: "budapest", country: "hungary", en: "Budapest", ru: "Будапешт", bg: "Будапеща" },
  { slug: "debrecen", country: "hungary", en: "Debrecen", ru: "Дебрецен", bg: "Дебрецен" },
  { slug: "szeged", country: "hungary", en: "Szeged", ru: "Сегед", bg: "Сегед" },
  { slug: "miskolc", country: "hungary", en: "Miskolc", ru: "Мишкольц", bg: "Мишколц" },
  { slug: "pecs", country: "hungary", en: "Pécs", ru: "Печ", bg: "Печ" },
  { slug: "gyor", country: "hungary", en: "Győr", ru: "Дьёр", bg: "Гьор" },

  // Belgium (6 cities)
  { slug: "brussels", country: "belgium", en: "Brussels", ru: "Брюссель", bg: "Брюксел" },
  { slug: "antwerp", country: "belgium", en: "Antwerp", ru: "Антверпен", bg: "Антверпен" },
  { slug: "ghent", country: "belgium", en: "Ghent", ru: "Гент", bg: "Гент" },
  { slug: "charleroi", country: "belgium", en: "Charleroi", ru: "Шарлеруа", bg: "Шарлероа" },
  { slug: "liege", country: "belgium", en: "Liège", ru: "Льеж", bg: "Лиеж" },
  { slug: "bruges", country: "belgium", en: "Bruges", ru: "Брюгге", bg: "Брюж" },
];

export const locations: Location[] = rawLocations.map((loc) => {
  const cInfo = countries[loc.country as keyof typeof countries];
  return {
    slug: loc.slug,
    names: {
      en: loc.en,
      ru: loc.ru,
      bg: loc.bg,
    },
    country: {
      en: cInfo.en,
      ru: cInfo.ru,
      bg: cInfo.bg,
    },
  };
});
