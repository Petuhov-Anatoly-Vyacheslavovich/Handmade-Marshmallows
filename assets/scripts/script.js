// ===== ПЕРЕМЕННЫЕ =====
const preloader = document.getElementById('preloader')
const navbar = document.getElementById('navbar')
const navMenu = document.getElementById('navMenu')
const navToggle = document.getElementById('navToggle')
const scrollTopBtn = document.getElementById('scrollTopBtn')
const toastContainer = document.getElementById('toastContainer')
const orderBtn = document.getElementById('orderBtn')
const orderBtn2 = document.getElementById('orderBtn2')
const orderModal = document.getElementById('orderModal')
const closeModalBtn = document.getElementById('closeModalBtn')
const contactForm = document.getElementById('contactForm')
const orderForm = document.getElementById('orderForm')

// ===== СИСТЕМА УВЕДОМЛЕНИЙ =====
function showToast(message, type = 'info', duration = 3000) {
  const toast = document.createElement('div')
  toast.className = `toast ${type}`
  toast.textContent = message
  
  toastContainer.appendChild(toast)
  
  setTimeout(() => {
    toast.style.animation = 'toast-slide 0.4s ease reverse'
    setTimeout(() => toast.remove(), 400)
  }, duration)
}

// ===== АНИМИРОВАННЫЙ ФОН =====
class BackgroundAnimation {
  constructor() {
    this.canvas = document.getElementById('bg-canvas')
    this.ctx = this.canvas.getContext('2d')
    this.particles = []
    this.resize()
    this.init()
    this.animate()
    
    window.addEventListener('resize', () => this.resize())
  }
  
  resize() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }
  
  init() {
    const particleCount = Math.min(30, Math.floor(window.innerWidth / 40))
    const colors = ['#ffb6c1', '#87ceeb', '#ffe4ec', '#e0f4ff']
    
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 15 + 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.3 + 0.1
      })
    }
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    
    this.particles.forEach(particle => {
      particle.x += particle.vx
      particle.y += particle.vy
      
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1
      
      this.ctx.beginPath()
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      this.ctx.fillStyle = particle.color
      this.ctx.globalAlpha = particle.opacity
      this.ctx.fill()
    })
    
    this.ctx.globalAlpha = 1
    requestAnimationFrame(() => this.animate())
  }
}

// ===== НАВИГАЦИЯ =====
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active')
})

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active')
  })
})

// Скролл навигации
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled')
  } else {
    navbar.classList.remove('scrolled')
  }
  
  // Кнопка наверх
  if (window.scrollY > 600) {
    scrollTopBtn.classList.add('visible')
  } else {
    scrollTopBtn.classList.remove('visible')
  }
})

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

// ===== СЛАЙДЕР =====
const slides = document.querySelectorAll('.slide')
const sliderDots = document.getElementById('sliderDots')
const sliderPrev = document.getElementById('sliderPrev')
const sliderNext = document.getElementById('sliderNext')
let currentSlide = 0
let slideInterval = null

// Создание точек
slides.forEach((_, index) => {
  const dot = document.createElement('div')
  dot.className = `slider-dot ${index === 0 ? 'active' : ''}`
  dot.addEventListener('click', () => goToSlide(index))
  sliderDots.appendChild(dot)
})

function goToSlide(index) {
  slides[currentSlide].classList.remove('active')
  sliderDots.children[currentSlide].classList.remove('active')
  
  currentSlide = index
  
  slides[currentSlide].classList.add('active')
  sliderDots.children[currentSlide].classList.add('active')
}

function nextSlide() {
  const next = (currentSlide + 1) % slides.length
  goToSlide(next)
}

function prevSlide() {
  const prev = (currentSlide - 1 + slides.length) % slides.length
  goToSlide(prev)
}

sliderNext.addEventListener('click', () => {
  nextSlide()
  resetSlideInterval()
})

sliderPrev.addEventListener('click', () => {
  prevSlide()
  resetSlideInterval()
})

function resetSlideInterval() {
  clearInterval(slideInterval)
  slideInterval = setInterval(nextSlide, 5000)
}

slideInterval = setInterval(nextSlide, 5000)

// ===== МОДАЛЬНОЕ ОКНО =====
function openModal() {
  orderModal.classList.add('active')
  document.body.style.overflow = 'hidden'
}

function closeModal() {
  orderModal.classList.remove('active')
  document.body.style.overflow = ''
}

orderBtn.addEventListener('click', openModal)
orderBtn2.addEventListener('click', openModal)
closeModalBtn.addEventListener('click', closeModal)

orderModal.querySelector('.modal-backdrop').addEventListener('click', closeModal)

// ===== ФОРМЫ =====
contactForm.addEventListener('submit', (e) => {
  e.preventDefault()
  
  const name = document.getElementById('formName').value
  const phone = document.getElementById('formPhone').value
  const message = document.getElementById('formMessage').value
  
  if (name && phone && message) {
    showToast('✅ Заявка отправлена! Я свяжусь с вами в ближайшее время', 'success')
    contactForm.reset()
  } else {
    showToast('❌ Пожалуйста, заполните все поля', 'error')
  }
})

orderForm.addEventListener('submit', (e) => {
  e.preventDefault()
  
  const name = document.getElementById('orderName').value
  const phone = document.getElementById('orderPhone').value
  const product = document.getElementById('orderProduct').value
  
  if (name && phone && product) {
    showToast('✅ Заказ оформлен! Я свяжусь с вами для уточнения деталей', 'success')
    orderForm.reset()
    setTimeout(closeModal, 1500)
  } else {
    showToast('❌ Пожалуйста, заполните обязательные поля', 'error')
  }
})

// ===== АНИМАЦИИ ПРИ СКРОЛЛЕ =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in')
    }
  })
}, observerOptions)

document.querySelectorAll('.section').forEach(section => {
  observer.observe(section)
})

// ===== ИНИЦИАЛИЗАЦИЯ =====
window.addEventListener('load', () => {
  // Запуск анимации фона
  new BackgroundAnimation()
  
  // Скрытие прелоадера
  setTimeout(() => {
    preloader.classList.add('hidden')
    setTimeout(() => preloader.remove(), 600)
  }, 1500)
})

// ===== ПЛАВНАЯ ПРОКРУТКА =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute('href'))
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  })
})
