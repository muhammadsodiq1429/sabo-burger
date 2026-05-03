export interface Branch {
  id: number;
  name: Record<string, string>;
  address: Record<string, string>;
  phone: string;
  hours: Record<string, string>;
  map_url: string;
  map_embed: string;
}

export const branches: Branch[] = [
  {
    id: 1,
    name: { uz: "Sabo Davlatobod", ru: "Sabo Давлатобод", en: "Sabo Davlatobod" },
    address: { 
      uz: "Namangan, Davlatobod mahalla fuqarolar yig'ini, Ququmboy ko'chasi, 42B",
      ru: "Наманган, махалля Давлатобод, ул. Кукумбой, 42Б",
      en: "Namangan, Davlatobod district, Ququmboy street, 42B" 
    },
    phone: "+998715001111",
    hours: { 
      uz: "09:00 – 03:00 (har kuni)", 
      ru: "09:00 – 03:00 (ежедневно)", 
      en: "09:00 AM – 03:00 AM (daily)" 
    },
    map_url: "https://yandex.uz/maps/-/CPWaI02F",
    map_embed: "https://yandex.ru/map-widget/v1/-/CPWaI02F"
  },
  {
    id: 2,
    name: { uz: "Sabo Yuksalish", ru: "Sabo Юксалиш", en: "Sabo Yuksalish" },
    address: { 
      uz: "Namangan, Yuksalish mahalla fuqarolar yig'ini, Navqiron ko'chasi",
      ru: "Наманган, махалля Юксалиш, ул. Навкирон",
      en: "Namangan, Yuksalish district, Navqiron street" 
    },
    phone: "+998715001111",
    hours: { 
      uz: "09:00 – 00:00 (har kuni)", 
      ru: "09:00 – 00:00 (ежедневно)", 
      en: "09:00 AM – 12:00 AM (daily)" 
    },
    map_url: "https://yandex.uz/maps/-/CPWaI68O",
    map_embed: "https://yandex.ru/map-widget/v1/-/CPWaI68O"
  }
];
