<template>
  <div class="welcome-container">
    <!-- QR Telegram Bot -->
    

    <!-- Выбор языка -->
    <div class="language-selector">
      <button class="lang-toggle" @click="langOpen = !langOpen">
        {{ currentLang.toUpperCase() }} ▾
      </button>
      <div v-if="langOpen" class="lang-dropdown">
        <div
          v-for="lang in languages"
          :key="lang.code"
          class="lang-item"
          @click="setLanguage(lang.code)"
        >
          {{ lang.label }}
        </div>
      </div>
    </div>

    <!-- Основной блок -->
    <div class="welcome-box" role="dialog" aria-labelledby="welcome-title">
      <img class="welcome-logo" :src="logo" alt="Логотип" />

      <h1 id="welcome-title">{{ translations.welcome }} <span class="brand">Шаурвист</span>!</h1>
      <p class="lead">{{ translations.subtitle }}</p>

      <!-- Кнопка выбора города -->
      <div class="dropdown-wrap">
        <button class="dropdown-toggle" @click="isModalOpen = true">
          <span v-if="selectedCity">
            {{ cityTranslations[currentLang][selectedCity] || selectedCity }}
          </span>
          <span v-else>Выберите город</span>
          <span class="chev">▾</span>
        </button>
      </div>

      <button :disabled="!selectedCity" class="cta" @click="goToMain">
        {{ translations.goToApp }}
      </button>
    </div>

    <!-- Модальное окно -->
    <div v-if="isModalOpen" class="modal-overlay" @click.self="isModalOpen = false">
      <div class="modal-content">
        <button class="close-btn" @click="isModalOpen = false">&times;</button>

        <div class="modal-header">
          <button v-if="modalStage === 'districts'" class="back-btn" @click="backToCities">← Назад</button>
          <h2 class="modal-title">
            <span v-if="modalStage === 'cities'">Выберите город</span>
            <span v-else>Округа — {{ currentCity }}</span>
          </h2>
        </div>

        <div v-if="modalStage === 'cities'" class="city-scroll">
          <div
            v-for="city in cities"
            :key="city"
            class="city-item"
            @click="onCityClick(city)"
          >
            {{ city }}
          </div>
        </div>

        <div v-else class="city-scroll">
          <div
            v-for="district in districtsForCurrentCity"
            :key="district"
            class="city-item"
            :class="{ active: selectedCity === `${currentCity} — ${district}` }"
            @click="onDistrictClick(district)"
          >
            {{ district }}
          </div>
        </div>

        <transition name="fade-slide">
          <div class="modal-actions" v-if="isDistrictSelected">
            <button class="cta small" @click="saveCity">
              {{ translations.save }}
            </button>
          </div>
        </transition>
      </div>
    </div>

    <!-- Кнопка открытия футера -->
    <button 
      class="footer-toggle" 
      v-if="isSmallScreen" 
      @click="footerOpen = !footerOpen">
      Контакты
    </button>

    <!-- Футер -->
   <!-- Футер -->
<!-- Кнопка открытия футера -->
<button 
  class="footer-toggle" 
  v-if="isSmallScreen" 
  @click="footerOpen = !footerOpen">
  Контакты
</button>

<!-- Футер -->
<footer class="footer" :class="{ open: footerOpen }">
  <div class="footer-content">
    <!-- Контакты -->
    <p class="contact-line">
      <a href="mailto:testeromoment@gmail.com" class="contact-link">
        <span class="icon-wrapper mail">
          <svg class="icon" viewBox="0 0 24 24">
            <rect x="2" y="4" width="20" height="16" rx="2" ry="2" fill="none" stroke="#ffb16a" stroke-width="1.5"/>
            <polyline points="2,4 12,13 22,4" fill="none" stroke="#ffb16a" stroke-width="1.5"/>
          </svg>
        </span>
        testeromoment@gmail.com
      </a>
      <span class="sep">|</span>
      <a href="tel:+7 (977) 859-82-11" class="contact-link">
        <span class="icon-wrapper">
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.2.48 2.53.74 3.88.74a1 1 0 011 1v3.5a1 1 0 01-1 1C10.07 21.5 2.5 13.93 2.5 4a1 1 0 011-1H7a1 1 0 011 1c0 1.35.26 2.68.74 3.88a1 1 0 01-.21 1.11l-2.91 2.8z"/>
          </svg>
        </span>
        +7 (977) 859-82-11
      </a>
    </p>



    <!-- Соцсети -->
    <div class="social-block">
      <span class="social-title">Мы в соцсетях</span>
      <div class="social-icons">
        
        <a href="https://t.me/whitelCasper" target="_blank" class="icon-wrapper social">
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M21.5 4.5L18.9 19.2c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.6.5-1 .5l.4-5.3 9.6-8.7c.4-.4-.1-.6-.6-.3l-11.9 7.5-5.1-1.6c-1.1-.3-1.1-1.1.2-1.6l20-7.7c.9-.3 1.7.2 1.5 1.3z"/>
          </svg>
        </a>
        <div class="divider"></div>
        <a href="https://wa.me/79778598211" target="_blank" class="icon-wrapper social">
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M17.5 14.3c-.3-.1-1.8-.9-2.1-1s-.5-.1-.7.1c-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1s-1.2-.5-2.3-1.4c-.9-.8-1.4-1.8-1.5-2.1s0-.5.2-.7c.2-.2.3-.4.4-.5s.1-.3.2-.5-.1-.4-.1-.5c0-.1-.7-1.6-.9-2.1-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.8.3-.3.2-1.1 1-1.1 2.5s1.1 2.9 1.3 3.1c.2.3 2.2 3.4 5.5 4.6.8.3 1.5.5 2 .6.8.2 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"/>
            <path d="M12 2.1c-5.5 0-9.9 4.3-9.9 9.6 0 1.9.6 3.8 1.7 5.4L2 22l5.1-1.6c1.5.8 3.3 1.3 5 1.3 5.5 0 9.9-4.3 9.9-9.6S17.5 2.1 12 2.1z"/>
          </svg>
        </a>
      </div>
    </div>
    <!-- QR-кнопка, видимая только вместе с футером -->
    <div class="qr-widget" @click="showQR = true">
      <div class="qr-icon">
        <svg viewBox="0 0 24 24" class="qr-svg">
          <path d="M3 3h6v6H3V3zm2 2v2h2V5H5zm10-2h6v6h-6V3zm2 2v2h2V5h-2zM3 15h6v6H3v-6zm2 2v2h2v-2H5zm10 2h2v2h-2v-2zm4-4h2v2h-2v-2zm-4 0h2v2h-2v-2zm4 4h2v2h-2v-2zm-4-8h2v2h-2v-2zm0 4h2v2h-2v-2z"/>
        </svg>
      </div>
      <span class="qr-label">@whitelCasper</span>
    </div>
    
    <p>© 2025 Шаурвист. Все права защищены.</p>
  </div>
</footer>



    <!-- Modal QR -->
    <div v-if="showQR" class="qr-modal-overlay" @click.self="showQR = false">
      <div class="qr-modal">
        <img :src="qrCodeImage" class="qr-image" alt="QR Code">
        <button class="qr-close" @click="showQR = false">Закрыть</button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { qrCodeImage } from './refactor/ScriptWelcome.js'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import logo from '../assets/img/logo.png'


// --- Состояние футера ---
const footerOpen = ref(false)
const isSmallScreen = ref(false)

const checkScreenHeight = () => {
  isSmallScreen.value = window.innerHeight < 1101
  if (!isSmallScreen.value) footerOpen.value = false // сброс при больших экранах
}

onMounted(() => {
  checkScreenHeight()
  window.addEventListener('resize', checkScreenHeight)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', checkScreenHeight)
})

// --- Остальной код (языки, города, модалка) ---
const showQR = ref(false) 

// ===== Языки =====
const languages = [
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
  { code: 'kz', label: 'Қазақша' },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
]

const currentLang = ref(localStorage.getItem('lang') || 'ru')
const langOpen = ref(false)
const cityTranslations = {
  ru: { 'Москва': 'Москва', 'Санкт-Петербург': 'Санкт-Петербург', 'Казань': 'Казань', 'Новосибирск': 'Новосибирск', 'Екатеринбург': 'Екатеринбург', 'Краснодар': 'Краснодар', 'Самара': 'Самара', 'Тюмень': 'Тюмень', 'Ростов-на-Дону': 'Ростов-на-Дону', 'Воронеж': 'Воронеж' },
  en: { 'Москва': 'Moscow', 'Санкт-Петербург': 'Saint Petersburg', 'Казань': 'Kazan', 'Новосибирск': 'Novosibirsk', 'Екатеринбург': 'Yekaterinburg', 'Краснодар': 'Krasnodar', 'Самара': 'Samara', 'Тюмень': 'Tyumen', 'Ростов-на-Дону': 'Rostov-on-Don', 'Воронеж': 'Voronezh' },
  kz: { 'Москва': 'Мәскеу', 'Санкт-Петербург': 'Санкт-Петербург', 'Казань': 'Қазан', 'Новосибирск': 'Новосибирск', 'Екатеринбург': 'Екатеринбург', 'Краснодар': 'Краснодар', 'Самара': 'Самара', 'Тюмень': 'Түмен', 'Ростов-на-Дону': 'Ростов-на-Дону', 'Воронеж': 'Воронеж' },
  de: { 'Москва': 'Moskau', 'Санкт-Петербург': 'Sankt Petersburg', 'Казань': 'Kasan', 'Новосибирск': 'Nowosibirsk', 'Екатеринбург': 'Jekaterinburg', 'Краснодар': 'Krasnodar', 'Самара': 'Samara', 'Тюмень': 'Tjumen', 'Ростов-на-Дону': 'Rostow am Don', 'Воронеж': 'Woronesch' },
  fr: { 'Москва': 'Moscou', 'Санкт-Петербург': 'Saint-Pétersbourg', 'Казань': 'Kazan', 'Новосибирск': 'Novossibirsk', 'Екатеринбург': 'Ekaterinbourg', 'Краснодар': 'Krasnodar', 'Самара': 'Samara', 'Тюмень': 'Tioumen', 'Ростов-на-Дону': 'Rostov-sur-le-Don', 'Воронеж': 'Voronej' },
  es: { 'Москва': 'Moscú', 'Санкт-Петербург': 'San Petersburgo', 'Казань': 'Kazan', 'Новосибирск': 'Novosibirsk', 'Екатеринбург': 'Ekaterimburgo', 'Краснодар': 'Krasnodar', 'Самара': 'Samara', 'Тюмень': 'Tiumén', 'Ростов-на-Дону': 'Rostov del Don', 'Воронеж': 'Vorónezh' }
}

const translationsData = {
  ru: { welcome: 'Добро пожаловать в', subtitle: 'Ваше приложение для заказа и просмотра меню — выберите город, чтобы продолжить.', chooseCity: 'Выберите город', goToApp: 'Перейти в приложение', selectCity: 'Выберите город', save: 'Сохранить', cancel: 'Отмена' },
  en: { welcome: 'Welcome to', subtitle: 'Your app for ordering and viewing the menu — select a city to continue.', chooseCity: 'Choose city', goToApp: 'Go to app', selectCity: 'Select city', save: 'Save', cancel: 'Cancel' },
  kz: { welcome: 'Қош келдіңіз', subtitle: 'Тапсырыс беру және мәзірді қарау үшін қала таңдаңыз.', chooseCity: 'Қаланы таңдаңыз', goToApp: 'Қолданбаға өту', selectCity: 'Қаланы таңдаңыз', save: 'Сақтау', cancel: 'Болдырмау' },
  de: { welcome: 'Willkommen bei', subtitle: 'Ihre App zum Bestellen und Ansehen des Menüs – wählen Sie eine Stadt, um fortzufahren.', chooseCity: 'Stadt auswählen', goToApp: 'Zur App', selectCity: 'Stadt auswählen', save: 'Speichern', cancel: 'Abbrechen' },
  fr: { welcome: 'Bienvenue à', subtitle: 'Votre application pour commander et consulter le menu — sélectionnez une ville pour continuer.', chooseCity: 'Choisir une ville', goToApp: 'Aller à l’application', selectCity: 'Choisir une ville', save: 'Enregistrer', cancel: 'Annuler' },
  es: { welcome: 'Bienvenido a', subtitle: 'Tu aplicación para pedir y ver el menú — selecciona una ciudad para continuar.', chooseCity: 'Elegir ciudad', goToApp: 'Ir a la aplicación', selectCity: 'Elegir ciudad', save: 'Guardar', cancel: 'Cancelar' }
}

const translations = computed(() => translationsData[currentLang.value])
const setLanguage = (lang) => { currentLang.value = lang; localStorage.setItem('lang', lang); langOpen.value = false }

// ===== Города и модалка =====
const router = useRouter()
const cities = ['Москва','Санкт-Петербург','Казань','Новосибирск','Екатеринбург','Краснодар','Самара','Тюмень','Ростов-на-Дону','Воронеж']
const selectedCity = ref(localStorage.getItem('userCity') || '')
const isModalOpen = ref(false)
const modalStage = ref('cities')
const currentCity = ref('')
const districtsMap = { 'Москва': ['ЦАО (Центральный)','САО (Северный)','СВАО (Северо-Восточный)','ВАО (Восточный)','ЮВАО (Юго-Восточный)','ЮАО (Южный)','ЮЗАО (Юго-Западный)','ЗАО (Западный)','СЗАО (Северо-Западный)','ЗелАО (Зеленоградский)','НАО (Новомосковский)','ТАО (Троицкий)'] }
const districtsForCurrentCity = computed(() => districtsMap[currentCity.value] || [])
const selectedDistrict = ref('')
const isDistrictSelected = computed(() => modalStage.value === 'districts' && selectedDistrict.value !== '')

const saveCity = () => { if (!selectedCity.value) return; localStorage.setItem('userCity', selectedCity.value); isModalOpen.value = false; router.push('/main') }
const goToMain = () => { if (!selectedCity.value) return; router.push('/main') }
const onCityClick = (city) => { if (districtsMap[city]) { currentCity.value = city; modalStage.value = 'districts' } else { selectedCity.value = city; localStorage.setItem('userCity', city); isModalOpen.value = false } }
const onDistrictClick = (district) => { selectedDistrict.value = district; selectedCity.value = `${currentCity.value} — ${district}` }
const backToCities = () => { modalStage.value = 'cities'; currentCity.value = '' }

</script>
<style scoped>
@import './refactor/css/WelcomeStyle.css';
@import './refactor/css/footer.css';
@import './refactor/css/language.css';
@import './refactor/css/qr.css';
@import './refactor/css/contact.css';
@import './refactor/css/social.css';
@import './refactor/css/icon.css';
@import './refactor/css/modal.css';
@import './refactor/css/button.css';
</style>
