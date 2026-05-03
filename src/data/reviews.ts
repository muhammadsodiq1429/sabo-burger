export interface Review {
  id: number;
  name: string;
  text: string;
  rating: number;
  date: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Azizbek Rahimov",
    text: "Namangandagi eng mazali burgerlar shu yerda. Go'shti haqiqiy!",
    rating: 5,
    date: "2024-03-10"
  },
  {
    id: 2,
    name: "Malika Soliyeva",
    text: "Xizmat ko'rsatish juda tez, taomlari doim issiq va mazali keladi.",
    rating: 5,
    date: "2024-04-12"
  },
  {
    id: 3,
    name: "Javohir Toshpo'latov",
    text: "Bolalarimga Kids Meal juda yoqdi. Sifatiga gap yo'q.",
    rating: 5,
    date: "2024-04-25"
  },
  {
    id: 4,
    name: "Nilufar Ortiqova",
    text: "Davlatoboddagi filiali juda qulay. Muhit zo'r.",
    rating: 5,
    date: "2024-05-01"
  },
  {
    id: 5,
    name: "Sardor Umirzoqov",
    text: "Haqiqiy ta'm! Sabo Burger har doimgidek yuqori darajada.",
    rating: 5,
    date: "2024-05-02"
  }
];
