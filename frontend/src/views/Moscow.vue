<template>
  <div class="welcome-container">
    <div class="welcome-box">
      <div class="header-left">
        <img class="welcome-logo" :src="logo" alt="Логотип" />
        <div class="header-text">
          <h1 id="main-title">Шаурвист</h1>
          <p class="lead">Выбран город: <span class="brand">{{ userCity }}</span></p>
        </div>
      </div>

      <h2 class="section-title">Точки рядом с Вами:</h2>

      <div class="location-grid">
        <div
          v-for="(location, index) in locations"
          :key="index"
          class="location-item"
          @click="goToLocationDetail(location)"
        >
        
          <img :src="location.image" alt="" class="location-img" />
          <div class="location-info">
            <h3 class="location-name">{{ location.name }}</h3>
            <p class="location-distance">{{ location.distance }}</p>
          </div>
        </div>
      </div>

      <button class="cta" @click="changeCity">Изменить город</button>
    </div>

    <!-- Модальное окно -->
    <transition name="fade">
      <div v-if="selectedLocation" class="modal-backdrop" @click.self="closeModal">
        <div class="modal-card">
          <img :src="selectedLocation.image" alt="" class="modal-header-img" />

          <div class="modal-body">
            <h2 class="modal-title">{{ selectedLocation.name }}</h2>

            <!-- Средний рейтинг с дробными звездами -->
            <div class="modal-rating">
              <span v-for="n in 5" :key="n" class="star">
                <!-- Полная звезда -->
                <span v-if="n <= Math.floor(averageRating)" class="full-star">★</span>
            
                <!-- Частичная звезда -->
                <span v-else-if="n === Math.ceil(averageRating) && averageRating % 1 !== 0" class="partial-star">
                  <span class="filled" :style="{ width: ((averageRating % 1) * 100) + '%' }">★</span>
                  <span class="empty-star">★</span>
                </span>
            
                <!-- Пустая звезда -->
                <span v-else class="empty-star">★</span>
              </span>
            
              <span class="rating-number">({{ averageRating.toFixed(1) }}/5)</span>
            </div>

            <div class="modal-info">
              <p><strong>Адрес:</strong> {{ selectedLocation.address }}</p>
              <p><strong>Телефон:</strong> {{ selectedLocation.phone }}</p>
              <p><strong>Email:</strong> {{ selectedLocation.email }}</p>
            </div>

            <button class="cta modal-cta" @click="viewMenu(selectedLocation)">Посмотреть меню</button>

            <div class="modal-reviews">
              <h3>Отзывы</h3>
              <div v-for="(msg, idx) in selectedLocation.reviews" :key="idx" class="review">
                <strong>{{ msg.user }}:</strong> {{ msg.text }}
                <span class="review-rating" v-if="msg.rating">
                  <span v-for="n in 5" :key="n" class="star">
                    <span v-if="n <= msg.rating">★</span>
                    <span v-else class="empty">★</span>
                  </span>
                </span>
              </div>

              <!-- Добавление нового отзыва -->
              <div class="review-form">
                <input v-model="newReviewText" placeholder="Напишите отзыв..." />
                <select v-model.number="newReviewRating">
                  <option disabled value="">Оценка</option>
                  <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
                </select>
                <button class="cta add-review" @click="addReview">Отправить</button>
              </div>
            </div>

            <button class="cta close-btn" @click="closeModal">Закрыть</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>



<script setup>

import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import logo from '../assets/img/logo.png'
import shaurma1 from '../assets/img/sity/Moscow/shaurma1.jpg'
import shaurma2 from '../assets/img/sity/Moscow/shaurma2.jpg'

const userCity = ref(localStorage.getItem('userCity') || 'Не выбран')
const router = useRouter()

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
])

const selectedLocation = ref(null)
const newReviewText = ref('')
const newReviewRating = ref('')

const goToLocationDetail = (location) => {
  router.push({
    name: 'LocationDetailMoscow',
    params: { id: location.id }  // только params, без state
  })
}





const closeModal = () => {
  selectedLocation.value = null
}


const changeCity = () => {
  localStorage.removeItem('userCity')
  router.push('/')
}

const viewMenu = (location) => {
  alert(`Открываем меню для ${location.name}`)
}

// Добавляем новый отзыв
const addReview = () => {
  if (!newReviewText.value || !newReviewRating.value) return
  selectedLocation.value.reviews.push({
    user: 'Вы',
    text: newReviewText.value,
    rating: newReviewRating.value
  })
  newReviewText.value = ''
  newReviewRating.value = ''
}

// Средний рейтинг
const averageRating = computed(() => {
  if (!selectedLocation.value || !selectedLocation.value.reviews.length) return 0
  const sum = selectedLocation.value.reviews.reduce((acc, r) => acc + (r.rating || 0), 0)
  return sum / selectedLocation.value.reviews.length
})
</script>




<style scoped>
.header-left {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 16px;
  text-align: left;
  margin-bottom: 24px;
}

.header-text h1 {
  margin: 0;
  font-size: 1.8rem;
  color: #fff;
}

.header-text .lead {
  margin: 6px 0 0;
  color: #e5e5e5;
  font-size: 1rem;
}

.welcome-logo {
  width: 90px;
  height: 90px;
  object-fit: contain;
}

/* Центрирование остального содержимого */
.welcome-box {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  padding: 34px;
  border-radius: 18px;
  box-shadow: 0 10px 20px rgba(255, 106, 0, 0.4);
  max-width: 900px;
  width: 100%;
  color: #fff;
  border: 1px solid #ff9232b7;
  animation: fadeIn 0.6s ease-out;
}

/* Заголовок для секции */
.section-title {
  font-size: 1.3rem;
  margin: 10px 0 18px;
  color: #ffb16a;
  text-align: left;
}
.welcome-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background:
    linear-gradient(rgba(239, 165, 18, 0.05), rgba(0, 0, 0, 0.55)),
    url('../assets/img/bg-cafe.jpg') center/cover no-repeat;
  padding: 20px;
  font-family: Inter, "Segoe UI", Roboto, Arial, sans-serif;
}

.welcome-box {
  background: #6a2c0000;
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  padding: 34px;
  border-radius: 18px;
  box-shadow: 0 10px 20px #ff6a0022;
  max-width: 800px;
  width: 100%;
  text-align: center;
  color: #fff;
  border: 1px solid #ff9232b7;
  animation: fadeIn 0.6s ease-out;
}

.welcome-logo {
  width: 120px;
  height: 120px;
  object-fit: contain;
  margin-bottom: 12px;
}

h1 {
  margin: 4px 0 12px 0;
  font-size: 1.6rem;
  color: #fff;
}

.section-title {
  font-size: 1.2rem;
  margin: 18px 0 12px;
  color: #ffb16a;
}

.lead {
  margin-bottom: 24px;
  color: #e5e5e5;
}

.brand {
  color: #fb9032;
  font-weight: 700;
}

.location-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); /* плитки шире */
  gap: 20px; /* больше пространства между карточками */
  margin-bottom: 32px;
}

.location-item {
  background: rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.35s ease;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  text-align: center;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
}

.location-item:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-5px);
}

.location-item.active {
  background: linear-gradient(90deg, #ff8f2a, #ff7c00);
  color: #fff;
  font-weight: 600;
}

.location-img {
  width: 100%;
  height: 200px; /* увеличиваем высоту картинки */
  object-fit: cover;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  transition: transform 0.4s ease, opacity 0.3s ease;
}

.location-item:hover .location-img {
  transform: scale(1.06);
  opacity: 0.95;
}

.location-info {
  padding: 16px 12px; /* больше воздуха */
}

.location-name {
  font-size: 1.15rem; /* крупнее текст */
  margin: 8px 0 6px;
  color: inherit;
}

.location-distance {
  font-size: 1rem; /* крупнее для читаемости */
  color: #ffd99a;
  margin: 0;
}


.cta {
  width: 60%;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(90deg, #fc8f30e0, #f77402e0);
  color: #fff;
  font-weight: 700;
  cursor: pointer;
  font-size: 1rem;
  transition: transform .12s ease, background .15s ease;
  box-shadow: 0 4px 16px rgba(0,0,0,0.25);
}

.cta:hover {
  transform: translateY(-3px);
  background: linear-gradient(90deg, #f87d18, #fa8d2ee0);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.modal-card {
  background: #1e1e1e;
  border-radius: 20px;
  width: 100%;
  max-width: 650px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(0,0,0,0.7);
  display: flex;
  flex-direction: column;
  animation: scaleIn 0.25s ease;
}

.modal-header-img {
  width: 100%;
  height: 280px;
  object-fit: cover;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
}

.modal-body {
  padding: 24px 20px;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.modal-title { font-size: 1.8rem; font-weight: 700; margin-bottom: 8px; color: #ffb16a; }

.modal-rating { font-size: 1.2rem; color: #ffc107; }
.star { margin-right: 3px; }
.star.filled { color: #ffc107; }
.rating-number { font-size: 1rem; color: #fff; margin-left: 6px; }

.modal-info p { margin: 6px 0; font-size: 1rem; color: #e5e5e5; }
.modal-cta { width: 100%; margin-top: 12px; background: linear-gradient(90deg, #ff8f2a, #ff7c00); }

.modal-reviews {
  margin-top: 16px;
  background: #2a2a2a;
  padding: 12px;
  border-radius: 12px;
  max-height: 180px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.full-star {
  color: #ffc107;
}
.review-rating .empty {
  color: #555;
}

.empty-star {
  color: #555;
}

.partial-star {
  position: relative;
  display: inline-block;
}

.partial-star .filled {
  color: #ffc107;
  position: absolute;
  left: 0;
  top: 0;
  overflow: hidden;
  white-space: nowrap;
}

.partial-star .empty-star {
  color: #55555584;
}
.review { border-bottom: 1px solid #444; padding-bottom: 4px; }

.review-rating { margin-left: 8px; color: #ffc107; }

.review-form { display: flex; gap: 8px; margin-top: 8px; }
.review-form input, .review-form select { flex: 1; padding: 6px 8px; border-radius: 8px; border: none; outline: none; }
.add-review { flex-shrink: 0; background: #ff8f2a; }

.close-btn { margin-top: 16px; background: #555; width: 100%; }

@keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }

.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.modal-rating {
  font-size: 1.4rem;
  color: #ffc107;
  display: flex;
  align-items: center;
  gap: 6px;
}
.star { transition: transform 0.3s ease, color 0.3s ease; }
.star.filled { color: #ffc107; transform: scale(1.2); }
.star-leave-active, .star-enter-active { transition: all 0.3s; }
.star-enter-from, .star-leave-to { opacity: 0; transform: scale(0.8); }
.rating-number { color: #fff; font-size: 1rem; margin-left: 8px; }
</style>
