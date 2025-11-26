import { defineStore } from 'pinia'
import shaurma1 from '../assets/img/sity/Moscow/shaurma1.jpg'
import shaurma2 from '../assets/img/sity/Moscow/shaurma2.jpg'

export const useLocationsStore = defineStore('locationsS', {
  state: () => ({
    locations: [
      { 
        id: 0,
        name: 'Шаурма и Хот-доги', 
        distance: '350 м', 
        image: shaurma1,
        address: 'ул. Ленина, д. 10',
        phone: '+7 999 123-45-67',
        email: 'shaurma1@mail.com',
        reviews: [
          { user: 'Алексей', text: 'Отличная шаурма!', rating: 4 },
          { user: 'Мария', text: 'Очень вкусно, рекомендую.', rating: 5 }
        ]
      },
      { 
        id: 1,
        name: 'Гриль & Шашлык', 
        distance: '500 м', 
        image: shaurma2,
        address: 'ул. Пушкина, д. 5',
        phone: '+7 999 234-56-78',
        email: 'grill@mail.com',
        reviews: [
          { user: 'Игорь', text: 'Лучший шашлык в городе!', rating: 5 }
        ]
      },
    ]
  }),
})
