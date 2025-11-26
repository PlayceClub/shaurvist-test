<template>
  <div class="location-detail-container">
      
        <div class="left-scroll-area">
              <div
                v-for="loc in locations"
                :key="loc.id"
                class="mini-tile"
                @click="router.push({ name: 'LocationDetailMoscow', params: { id: loc.id } })"
              >
                <img :src="loc.image" class="mini-img" alt="" />
                <div class="mini-info">
                  <h3>{{ loc.name }}</h3>
                  <p>{{ loc.distance }}</p>
                </div>
              </div>
            </div>
            
      


    <div class="location-card">
      <img :src="location.image" alt="" class="location-header-img" />

      <div class="location-body">
        <div class="location-header-row">
          <div class="title-rating">
            <h1 class="location-title">{{ location.name }}</h1>
        
            <div class="location-rating">
              <span v-for="n in 5" :key="n" class="star">
                <span v-if="n <= Math.floor(averageRating)" class="full-star">★</span>
                <span v-else-if="n === Math.ceil(averageRating) && averageRating % 1 !== 0" class="partial-star">
                  <span class="filled" :style="{ width: ((averageRating % 1) * 100) + '%' }">★</span>
                  <span class="empty-star">★</span>
                </span>
                <span v-else class="empty-star">★</span>
              </span>
              <span class="rating-number">({{ averageRating.toFixed(1) }}/5)</span>
            </div>
          </div>
        
          <button class="cta back-btn top-right" @click="closeCard">Назад</button>
        </div>

        <div class="location-info">
          <p><strong>Адрес:</strong> {{ location.address }}</p>
          <p><strong>Телефон:</strong> {{ location.phone }}</p>
          <p><strong>Email:</strong> {{ location.email }}</p>
        </div>

         <div class="button-row">
           <button class="cta modal-cta" @click="viewMenu(location)">Посмотреть меню</button>
         </div>
          
        <!-- Отзывы -->
        <div class="location-reviews">
          <h2>Отзывы</h2>

          <div v-for="(msg, idx) in location.reviews" :key="idx" class="review">
            <strong>{{ msg.user }}:</strong> {{ msg.text }}
            <span class="review-rating" v-if="msg.rating">
              <span v-for="n in 5" :key="n" class="star">
                <span v-if="n <= msg.rating">★</span>
                <span v-else class="empty">★</span>
              </span>
            </span>
          </div>

          <!-- ⭐ Форма нового отзыва -->
          <div class="review-form">
            <input v-model="newReviewText" placeholder="Напишите отзыв..." />
            <div 
              class="star-select"
              @mouseleave="hoverRating = 0"
            >
              <span
                v-for="n in 5"
                :key="n"
                class="star"
                :class="{ 
                  active: n <= newReviewRating,
                  hover: n <= hoverRating 
                }"
                @mouseover="hoverRating = n"
                @click="newReviewRating = n"
              >★</span>
            </div>
            <button class="cta add-review" @click="addReview">Отправить</button>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>


<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import shaurma1 from '../../assets/img/sity/Moscow/shaurma1.jpg'
import shaurma2 from '../../assets/img/sity/Moscow/shaurma2.jpg'

const router = useRouter()
const route = useRoute()

// ✅ Пример массива заведений
const locations = ref([
  {
    id: 0,
    name: 'Шаурма и Хот-доги', 
    distance: '350 м', 
    image: shaurma1,
    address: 'ул. Ленина, д. 10',
    phone: '+7 999 123-45-67',
    email: 'shaurma1@mail.com',
    reviews: [
      { user: 'Анна', text: 'Вкусно и быстро!', rating: 5 },
      { user: 'Игорь', text: 'Нормально, но порции маловаты.', rating: 4 },
    ],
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
      { user: 'Катя', text: 'Очень сочная шаурма, рекомендую!', rating: 5 },
    ],
  },
  
])

// Выбранная локация (по маршруту)
const location = ref(locations.value.find(l => l.id === Number(route.params.id)))

watch(() => route.params.id, (newId) => {
  location.value = locations.value.find(l => l.id === Number(newId))
})



// Управление отзывами
const newReviewText = ref('')
const newReviewRating = ref(0)
const hoverRating = ref(0)

const addReview = () => {
  if (!newReviewText.value || !newReviewRating.value) return
  location.value.reviews.push({
    user: 'Вы',
    text: newReviewText.value,
    rating: newReviewRating.value,
  })
  newReviewText.value = ''
  newReviewRating.value = 0
}

const averageRating = computed(() => {
  if (!location.value || !location.value.reviews.length) return 0
  const sum = location.value.reviews.reduce((acc, r) => acc + (r.rating || 0), 0)
  return sum / location.value.reviews.length
})

// Кнопка "Посмотреть меню"
const viewMenu = (loc) => {
  alert(`Открываем меню для ${loc.name}`)
}

// Кнопка "Назад" с анимацией
const closeCard = () => {
  const card = document.querySelector('.location-card')
  const left = document.querySelector('.left-scroll-area')
  const container = document.querySelector('.location-detail-container')

  // Сброс анимации появления
  card.style.animation = 'none'
  card.offsetHeight // принудительный reflow, чтобы браузер применил новые стили

  // Левая панель уезжает влево
  left.classList.add('slide-out-left')

  // Правая карточка уезжает вправо с уменьшением масштаба
  card.classList.add('slide-out-right-scale')

  // Фон плавно исчезает
  container.classList.add('fade-out-background')

  // После завершения анимации — переход
  setTimeout(() => {
    router.push({ name: 'main' })
  }, 500)
}







</script>


<style scoped>
.mini-tile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.08);
  margin-bottom: 10px;
  cursor: pointer;
  transition: background 0.2s ease;
}
.mini-tile:hover {
  background: rgba(255, 255, 255, 0.15);
}
.mini-img {
  width: 70px;
  height: 70px;
  border-radius: 10px;
  object-fit: cover;
}
.mini-info h3 {
  font-size: 1rem;
  color: #fff;
  margin: 0;
}
.mini-info p {
  font-size: 0.9rem;
  color: #aaa;
}
/* Левая панель уезжает влево */
@keyframes slideOutLeft {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(-100%); opacity: 0; }
}
.slide-out-left {
  animation: slideOutLeft 0.5s ease forwards;
}

/* Правая карточка уезжает вправо и уменьшается */
@keyframes slideOutRightScale {
  from { transform: translateX(0) scale(1); opacity: 1; }
  to { transform: translateX(100%) scale(0.95); opacity: 0; }
}
.slide-out-right-scale {
  animation: slideOutRightScale 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
}



/* Плавное исчезновение затемнения */
.fade-out-background::before {
  transition: all 0.5s ease;
  opacity: 0;
  background: rgba(0,0,0,0);
  backdrop-filter: blur(0);
}



.location-detail-container {
  display: flex; justify-content: center; padding: 20px;
  font-family: Inter, sans-serif;
  background: linear-gradient(rgba(239,165,18,.05), rgba(0,0,0,.55)),
              url('../../assets/img/bg-cafe.jpg') center/cover no-repeat;
  min-height: 100vh;
}

.location-header-img { width: 100%; height: 300px; object-fit: cover; }
.location-body {
  padding: 28px 36px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(90deg, #ff8f2a, #ff7c00);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  width: auto; /* Не растягивается на всю ширину */
  align-self: flex-start; /* Выравниваем по левому краю */
  transition: all 0.2s ease;
  font-size: 0.95rem;
}
.cta:hover {
  transform: translateY(-2px);
  background: linear-gradient(90deg, #f87d18, #fa8d2e);
}
.modal-cta {
  margin-top: 8px;
}

.add-review {
  margin-top: 4px;
  background: #ff8f2a;
}
.back-btn {
  background: #555;
  color: #eee;
  margin-top: 16px;
}

/* Для нескольких кнопок рядом */
.button-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.location-title { font-size: 1.8rem; font-weight: 700; color: #ffb16a; }
.location-rating { display: flex; align-items: center; gap: 6px; font-size: 1.4rem; color: #ffc107; }
.star { transition: transform .2s ease, color .2s ease; cursor: pointer; user-select: none; }
.full-star { color: #ffc107; transform: scale(1.2); }
.partial-star { position: relative; display: inline-block; }
.partial-star .filled { position: absolute; left:0; top:0; overflow:hidden; color:#ffc107; white-space:nowrap; }
.empty-star { color:#555; }
.rating-number { font-size:1rem; color:#fff; margin-left:8px; }
.location-info p { margin:6px 0; font-size:1rem; color:#e5e5e5; }

/* --- Расположение верхней панели с названием и кнопкой "Назад" --- */
.location-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center; /* вместо flex-start */
  gap: 10px;
  flex-wrap: wrap;
}

.location-detail-container {
  display: flex;
  justify-content: center;
  padding: 20px;
  font-family: Inter, sans-serif;
  min-height: 100vh;

  /* Фон страницы */
  background: url('../../assets/img/bg-cafe.jpg') center/cover no-repeat;
  position: relative; /* для ::before */
}
.location-detail-container::before {
  content: "";
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(21, 11, 4, 0.35);
  backdrop-filter: blur(6px); /* чуть больше размытие */
  z-index: 500;
}
.location-card {
  position: fixed;
  top: 0;
  right: 0;
  width: 50vw; /* ✅ всегда ровно половина ширины окна */
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background: rgb(29 20 9 / 64%);
  color: #fff;
  backdrop-filter: blur(10px);
  box-shadow: -4px 0 25px rgba(0, 0, 0, 0.55);
  z-index: 1000;
  transition: transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.6s ease;
  transform: translateX(100%);
  animation: slideIn 0.5s cubic-bezier(0.25, 0.8, 0.25, 1) forwards; /* медленнее и плавнее */

}

.title-rating {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.back-btn.top-right {
  background: #444;
  font-size: 0.9rem;
  padding: 8px 14px;
  margin: 0;
  align-self: flex-start;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.back-btn.top-right:hover {
  background: #666;
  transform: translateY(-2px);
}

/* --- Анимации открытия и закрытия карточки --- */


@keyframes slideIn {
  from { transform: translateX(100%); opacity: 0.4; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOut {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(100%); opacity: 0; }
}

/* затемнение фона */


.location-reviews {
  margin-top:16px; background: rgba(42,42,42,.8);
  padding:12px; border-radius:12px;
  display:flex; flex-direction:column; gap:8px;
  max-height:400px; overflow-y:auto;
  width: 100%; box-sizing: border-box;
}
.review { border-bottom:1px solid #444; padding-bottom:4px; word-wrap: break-word; }
.review-rating { display:inline-flex; gap:2px; margin-left:8px; color:#ffc107; }
.review-rating .empty { color:#555; }

.review-form {
  display:flex; flex-direction: column; gap:8px; margin-top:8px;
}
.review-form input {
  flex:1; padding:15px 15px; border-radius:8px; border:none; outline:none;
}
.star-select {
  display: flex;
  gap: 4px;
  font-size: 1.6rem;
}

.star-select .star {
  color: #555;
  cursor: pointer;
  transition: color 0.2s ease, transform 0.15s ease;
}

/* при наведении */
.star-select .star.hover {
  color: #ffc107;
  transform: scale(1.2);
}

/* при выборе */
.star-select .star.active {
  color: #ffc107;
}


.add-review { background:#ff8f2a; color:#fff; font-weight:700; cursor:pointer; border:none; border-radius:8px; padding:8px 12px; }
.back-btn { margin-top:12px; background:#555; }
/* --- Анимация появления карточки справа --- */




/* Затемнение заднего фона при открытии карточки */

/* Левая часть страницы (с прокруткой) */
.left-scroll-area {
  position: fixed;
  top: 0;
  left: 0;
  width: 50vw;
  height: 100vh;
  overflow-y: auto;
  background: rgba(15, 15, 15, 0); 
  z-index: 600;
  padding: 20px;
  box-sizing: border-box;
  scrollbar-width: thin;
  scrollbar-color: #ff8f2a rgba(255,255,255,0.1);

  transform: translateX(-100%); /* стартовое положение слева */
  animation: slideInLeft 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
}
/* Левая панель плавно появляется */
@keyframes slideInLeft {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
@keyframes slideOutLeftSmooth {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(-100%); opacity: 0; }
}

.slide-out-left {
  animation: slideOutLeftSmooth 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
}

/* Стилизация полосы прокрутки для WebKit-браузеров */
.left-scroll-area::-webkit-scrollbar {
  width: 8px;
}
.left-scroll-area::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}
.left-scroll-area::-webkit-scrollbar-thumb {
  background-color: #ff8f2a;
  border-radius: 4px;
}

/* На мобильных — то же поведение (50% и скролл сохраняется) */
@media (max-width: 600px) {
  .left-scroll-area {
    width: 50vw;
    padding: 14px;
  }
}

@media (max-width: 400px) {
  .left-scroll-area {
    width: 50vw;
    padding: 10px;
  }
}

/* --- Адаптивность контента внутри карточки --- */
@media (max-width: 1200px) {
  .location-body {
    padding: 22px 28px;
  }

  .location-title {
    font-size: 1.6rem;
  }

  .location-rating {
    font-size: 1.2rem;
  }

  .location-header-img {
    height: 260px;
  }
}

@media (max-width: 900px) {
  .location-body {
    padding: 18px 24px;
    gap: 14px;
  }

  .location-title {
    font-size: 1.4rem;
  }

  .cta {
    font-size: 0.9rem;
    padding: 8px 14px;
  }

  .location-info p {
    font-size: 0.95rem;
  }

  .location-rating {
    font-size: 1.1rem;
  }

  .location-header-img {
    height: 220px;
  }

  .review-form input {
    padding: 12px;
  }
}

@media (max-width: 600px) {
  .location-body {
    padding: 14px 18px;
    gap: 10px;
  }

  .location-title {
    font-size: 1.2rem;
  }

  .location-rating {
    font-size: 1rem;
  }

  .rating-number {
    font-size: 0.85rem;
  }

  .cta {
    font-size: 0.85rem;
    padding: 7px 12px;
  }

  .location-info p {
    font-size: 0.9rem;
  }

  .review {
    font-size: 0.9rem;
  }

  .review-form input {
    padding: 10px;
    font-size: 0.7rem;
  }

  .star-select {
    font-size: 1.3rem;
  }

  .back-btn.top-right {
    font-size: 0.8rem;
    padding: 6px 10px;
  }

  .location-header-img {
    height: 180px;
  }
}
/* --- Адаптивность для очень узких экранов (например, 344×882) --- */
@media (max-width: 400px) {
  .location-body {
    padding: 12px 14px;
    gap: 8px;
  }

  .location-title {
    font-size: 1rem;
    line-height: 1.2;
  }

  .location-rating {
    font-size: 0.9rem;
    gap: 4px;
  }

  .rating-number {
    font-size: 0.8rem;
    margin-left: 4px;
  }

  .location-info p {
    font-size: 0.85rem;
    margin: 4px 0;
  }

  .cta {
    font-size: 0.8rem;
    padding: 6px 10px;
    border-radius: 6px;
  }

  .button-row {
    flex-direction: column;
    gap: 6px;
  }

  .back-btn.top-right {
    font-size: 0.75rem;
    padding: 5px 8px;
    border-radius: 6px;
  }

  .location-header-img {
    height: 150px;
  }

  .review {
    font-size: 0.85rem;
  }

  .review-form input {
    font-size: 0.85rem;
    padding: 8px;
  }

  .star-select {
    font-size: 1.2rem;
  }

  .add-review {
    font-size: 0.8rem;
    padding: 7px 10px;
  }
}

</style>
