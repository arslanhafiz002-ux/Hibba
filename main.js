// Custom Cursor Logic
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.custom-cursor-follower');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function moveCursor() {
    // Smoother interpolation
    cursorX = mouseX;
    cursorY = mouseY;
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;

    cursor.style.transform = `translate3d(${cursorX - 10}px, ${cursorY - 10}px, 0)`;
    follower.style.transform = `translate3d(${followerX - 20}px, ${followerY - 20}px, 0)`;

    requestAnimationFrame(moveCursor);
}
moveCursor();

document.addEventListener('mousedown', () => {
    cursor.style.width = '15px'; cursor.style.height = '15px';
    follower.style.width = '60px'; follower.style.height = '60px';
});

document.addEventListener('mouseup', () => {
    cursor.style.width = '20px'; cursor.style.height = '20px';
    follower.style.width = '40px'; follower.style.height = '40px';
});

// Cursor Hover Effects (Dynamic Delegation)
document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('a, button, .glass-card, .terrain-btn, #admin-toggle, #cart-toggle');
    if (target) {
        follower.style.width = '80px';
        follower.style.height = '80px';
        follower.style.background = 'rgba(0, 242, 255, 0.1)';
        cursor.style.opacity = '0.5';
    }
});

document.addEventListener('mouseout', (e) => {
    const target = e.target.closest('a, button, .glass-card, .terrain-btn, #admin-toggle, #cart-toggle');
    if (target) {
        follower.style.width = '40px';
        follower.style.height = '40px';
        follower.style.background = 'transparent';
        cursor.style.opacity = '1';
    }
});

// Initializing Lucide Icons
if (window.lucide) {
    window.lucide.createIcons();
}

// "Slow Sliding" Product Slider Logic
const slider = document.getElementById('slider');
let isDown = false;
let startX;
let scrollLeft;

// Auto-sliding logic
let scrollAmount = 0;
const step = 0.5; // Controls the "Slow" speed

function autoSlide() {
    if (!isDown) { // Only auto-slide when user is not interacting
        slider.scrollLeft += step;

        // Wrap around logic for infinite feel
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
            slider.scrollLeft = 0;
        }
    }
    requestAnimationFrame(autoSlide);
}

// Start auto-sliding
autoSlide();

// Interaction Logic
slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
    isDown = false;
    slider.classList.remove('active');
});

slider.addEventListener('mouseup', () => {
    isDown = false;
    slider.classList.remove('active');
});

slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; // scroll-fast
    slider.scrollLeft = scrollLeft - walk;
});

// Parallax effect for Hero Image
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.05;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.05;

    const heroImage = document.querySelector('.hero-visual img');
    if (heroImage) {
        heroImage.style.transform = `rotate(-25deg) translate(${moveX}px, ${moveY}px)`;
    }
});

// Step-Sync Logic
const terrainBtns = document.querySelectorAll('.terrain-btn');
const terrainBg = document.getElementById('terrain-bg');
const terrainShoe = document.getElementById('terrain-shoe');

const terrainData = {
    cyber: {
        bg: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f',
        shoe: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
    },
    volcanic: {
        bg: 'https://images.unsplash.com/photo-1501854140801-50d01698950b',
        shoe: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa'
    },
    lunar: {
        bg: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa',
        shoe: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86'
    }
};

terrainBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        terrainBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const terrain = btn.dataset.terrain;

        // Change Body Theme
        document.body.className = `terrain-${terrain}`;

        // Change Visuals
        terrainBg.style.opacity = '0';
        setTimeout(() => {
            terrainBg.style.backgroundImage = `url('${terrainData[terrain].bg}')`;
            terrainShoe.src = terrainData[terrain].shoe;
            terrainBg.style.opacity = '0.3';
        }, 500);
    });
});

// E-commerce State
// Check if localStorage needs migration (if products are missing specs)
let storedProducts = JSON.parse(localStorage.getItem('aura_products'));
if (storedProducts && storedProducts.length > 0 && !storedProducts[0].specs) {
    localStorage.removeItem('aura_products'); // Reset to ensure all fields are present
}

let products = JSON.parse(localStorage.getItem('aura_products')) || [
    {
        id: 1,
        name: 'Nebula-X',
        price: 299,
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a',
        desc: 'Engineered for high-intensity urban gravity. Detailed with micro-mesh for ultimate breathability.',
        specs: { weight: '220g', material: 'Bio-Polymer', sole: 'Aura-Grip' }
    },
    {
        id: 2,
        name: 'Solar Glide',
        price: 249,
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa',
        desc: 'Harness the power of the sun. Lightweight materials and reflective surfaces.',
        specs: { weight: '180g', material: 'Photon-Fiber', sole: 'Heat-Sync' }
    },
    {
        id: 3,
        name: 'Lunar Trek',
        price: 320,
        image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86',
        desc: 'Designed for the silence of the moon. Maximum cushioning for harsh landscapes.',
        specs: { weight: '310g', material: 'Moon-Rock Composite', sole: 'Craters-Edge' }
    },
    {
        id: 4,
        name: 'Cyber Pulse',
        price: 275,
        image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77',
        desc: 'Stay ahead of the loop. Neon integrated aesthetics with fast-response soles.',
        specs: { weight: '245g', material: 'Nano-Silk', sole: 'Pulse-React' }
    }
];

let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];

// UI Elements
const adminModal = document.getElementById('admin-modal');
const adminToggle = document.getElementById('admin-toggle');
const uploadForm = document.getElementById('upload-form');
const cartSidebar = document.getElementById('cart-sidebar');
const cartToggle = document.getElementById('cart-toggle');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutBtn = document.getElementById('checkout-btn');

// --- Product Management ---
function renderProducts() {
    if (!slider) return;
    slider.innerHTML = '';
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'glass-card';
        card.style.cssText = 'min-width: 300px; height: 400px; padding: 20px;';
        card.innerHTML = `
            <a href="product-details.html?id=${p.id}" style="text-decoration: none; color: inherit;">
                <img src="${p.image}" style="width: 100%; height: 250px; object-fit: contain;">
                <h3 style="margin-top: 20px;">${p.name}</h3>
            </a>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                <p style="color: var(--accent-cyan);">$${p.price}</p>
                <button onclick="addToCart(${p.id})" class="glass" style="padding: 5px 15px; color: white; cursor: pointer; border: 1px solid var(--accent-cyan); border-radius: 20px;">Add</button>
            </div>
        `;
        slider.appendChild(card);
    });
}

uploadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fileInput = document.getElementById('p-image-file');
    const file = fileInput.files[0];

    if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
            const newProduct = {
                id: Date.now(),
                name: document.getElementById('p-name').value,
                price: parseInt(document.getElementById('p-price').value),
                image: event.target.result, // Base64 string
                desc: document.getElementById('p-desc').value,
                specs: {
                    weight: document.getElementById('p-weight').value || 'N/A',
                    material: document.getElementById('p-material').value || 'N/A',
                    sole: document.getElementById('p-sole').value || 'N/A'
                }
            };
            products.push(newProduct);
            localStorage.setItem('aura_products', JSON.stringify(products));
            renderProducts();
            adminModal.classList.remove('active');
            uploadForm.reset();
        };
        reader.readAsDataURL(file);
    }
});

// --- Cart Management ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartUI();
    cartSidebar.classList.add('active');
}

function updateCartUI() {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
    cartCount.innerText = cart.length;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">Your cart is void.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div style="display: flex; gap: 15px; margin-bottom: 20px; align-items: center;">
                <img src="${item.image}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                <div style="flex: 1;">
                    <h4 style="font-size: 0.9rem;">${item.name}</h4>
                    <p style="color: var(--accent-cyan);">$${item.price}</p>
                </div>
                <i data-lucide="trash-2" onclick="removeFromCart(${index})" style="cursor: pointer; color: #ff4d4d; width: 18px;"></i>
            </div>
        `).join('');
        if (window.lucide) window.lucide.createIcons();
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.innerText = `$${total}`;
}

window.removeFromCart = (index) => {
    cart.splice(index, 1);
    updateCartUI();
};

// --- Localization System ---
const translations = {
    en: {
        'nav-collection': 'Collection',
        'nav-innovation': 'Innovation',
        'nav-aura-scan': 'Aura-Scan',
        'hero-title': 'Step into<br><span style="color: transparent; -webkit-text-stroke: 1px var(--accent-cyan);">Eternity</span>',
        'hero-desc': 'Experience the first footwear ecosystem integrated with Biometric Sync and Terrain Shifting technology.',
        'hero-cta': 'Explore Collection',
        'section-collection': 'The Core Series',
        'scan-title': 'Aura-Scan AI',
        'scan-desc': "The world's first biometric visualizer. Our proprietary AI analyzes your foot's pressure points in real-time to suggest the perfect architecture for your stride.",
        'scan-stat-1': 'Fit Accuracy',
        'scan-stat-2': 'Comfort Grade',
        'sync-title': 'Step-Sync™ Terrain Shifter',
        'sync-desc': 'Observe how Aura Footwear adapts its atomic structure to different planetary terrains. Click a terrain to sync.',
        'admin-title': 'Aura-Admin Portal',
        'admin-label-name': 'Product Name',
        'admin-label-price': 'Price ($)',
        'admin-label-image': 'Shoe Image (Local File)',
        'admin-btn-submit': 'Initialize Design',
        'admin-btn-abort': 'Abort Connection',
        'cart-title': 'Your Arsenal',
        'cart-empty': 'Your cart is void.',
        'cart-total-label': 'Total Credits:',
        'cart-btn-checkout': 'Initiate Checkout',
        'footer-quick-links': 'Quick Links',
        'footer-support': 'Support',
        'footer-contact': 'Contact Us',
        'link-home': 'Home',
        'link-about': 'About Us',
        'link-privacy': 'Privacy Policy',
        'link-terms': 'Terms of Service',
        'link-refund': 'Refund Policy',
        'link-contact': 'Contact Us',
        'about-title': 'About Aura Footwear',
        'about-content': 'Aura Footwear, a division of Hafiz Shoes Elite, is at the forefront of kinetic innovation. We don\'t just make shoes; we engineer wearable ecosystems that adapt to your every move.',
        'privacy-title': 'Privacy Policy',
        'privacy-content': 'Your data privacy is paramount at Aura. We collect only what\'s necessary for biometric synchronization and order fulfillment, ensuring your digital footprint is as secure as your physical one.',
        'terms-title': 'Terms of Service',
        'terms-content': 'By accessing Aura Footwear, you agree to our terms of kinetic engagement. All designs are proprietary and protected by quantum encryption.',
        'refund-title': 'Refund Policy',
        'refund-content': 'If your sync isn\'t perfect, we offer a 30-day materialization reversal. Items must be in original condition with all neural tags intact.',
        'contact-title': 'Connect with Aura',
        'contact-desc': 'Reach out to our support nexus for any inquiries regarding your footwear sync or technical issues.',
        'spec-weight-label': 'Weight',
        'spec-material-label': 'Material',
        'spec-sole-label': 'Sole Tech',
        'btn-add-arsenal': 'Add to Arsenal',
        'btn-buy-now': 'Buy Now'
    },
    ur: {
        'nav-collection': 'کولیکشن',
        'nav-innovation': 'جدت',
        'nav-aura-scan': 'اورا اسکین',
        'hero-title': 'ہمیشہ کے لیے<br><span style="color: transparent; -webkit-text-stroke: 1px var(--accent-cyan);">قدم بڑھائیں</span>',
        'hero-desc': 'بایومیٹرک سنک اور خطہ بدلنے والی ٹیکنالوجی کے ساتھ پہلے جوتوں کے ماحولیاتی نظام کا تجربہ کریں۔',
        'hero-cta': 'کولیکشن دیکھیں',
        'section-collection': 'بنیادی سیریز',
        'scan-title': 'اورا اسکین AI',
        'scan-desc': 'دنیا کی پہلی بایومیٹرک ویژولائزر۔ ہماری AI آپ کے پاؤں کے پریشر پوائنٹس کا تجزیہ کر کے بہترین فٹنگ تجویز کرتی ہے۔',
        'scan-stat-1': 'فٹنگ کی درستگی',
        'scan-stat-2': 'آرام کا درجہ',
        'sync-title': 'اسٹیپ سنک ٹیرین شفٹر',
        'sync-desc': 'دیکھیں کہ کس طرح اورا کے جوتے اپنی ایٹمی ساخت کو مختلف سیاروں کے خطوں کے مطابق ڈھالتے ہیں۔',
        'admin-title': 'اورا ایڈمن پورٹل',
        'admin-label-name': 'پروڈکٹ کا نام',
        'admin-label-price': 'قیمت ($)',
        'admin-label-image': 'تصویر (لوکل فائل)',
        'admin-btn-submit': 'ڈیزائن تیار کریں',
        'admin-btn-abort': 'رابطہ توڑ دیں',
        'cart-title': 'آپ کا اسلحہ خانہ',
        'cart-empty': 'آپ کا کارٹ خالی ہے۔',
        'cart-total-label': 'کل کریڈٹ:',
        'cart-btn-checkout': 'چیک آؤٹ شروع کریں',
        'footer-quick-links': 'فوری لنکس',
        'footer-support': 'سپورٹ',
        'footer-contact': 'رابطہ کریں',
        'link-home': 'ہوم',
        'link-about': 'ہمارے بارے میں',
        'link-privacy': 'پرائیویسی پالیسی',
        'link-terms': 'شرائط و ضوابط',
        'link-refund': 'ریفنڈ پالیسی',
        'link-contact': 'رابطہ کریں',
        'about-title': 'اورا فٹ ویئر کے بارے میں',
        'about-content': 'اورا فٹ ویئر، حافظ شوز ایلٹ کا ایک ذیلی ادارہ، جدت کی بلندیوں پر ہے۔ ہم صرف جوتے نہیں بناتے؛ ہم ایسے پہننے والے ماحولیاتی نظام تیار کرتے ہیں جو آپ کی ہر حرکت کے مطابق ڈھل جاتے ہیں۔',
        'privacy-title': 'پرائیویسی پالیسی',
        'privacy-content': 'آپ کے ڈیٹا کی رازداری ہمارے لیے مقدم ہے۔ ہم صرف بایومیٹرک سنکرونائزیشن اور آرڈر کی تکمیل کے لیے ضروری معلومات جمع کرتے ہیں۔',
        'terms-title': 'شرائط و ضوابط',
        'terms-content': 'اورا فٹ ویئر تک رسائی حاصل کر کے، آپ ہماری شرائط سے اتفاق کرتے ہیں۔ تمام ڈیزائن ملکیت ہیں اور محفوظ ہیں۔',
        'refund-title': 'ریفنڈ پالیسی',
        'refund-content': 'اگر آپ کا سنک مکمل نہیں ہے، تو ہم 30 دن کی واپسی کی پیشکش کرتے ہیں۔ اشیاء اصل حالت میں ہونی چاہئیں۔',
        'contact-title': 'اورا سے رابطہ کریں',
        'contact-desc': 'کسی بھی سوال یا تکنیکی مسائل کے لیے ہمارے سپورٹ نیکسس سے رابطہ کریں۔',
        'spec-weight-label': 'وزن',
        'spec-material-label': 'مواد',
        'spec-sole-label': 'سول ٹیکنالوجی',
        'btn-add-arsenal': 'اسلحہ خانے میں شامل کریں',
        'btn-buy-now': 'ابھی خریدیں'
    },
    ar: {
        'nav-collection': 'مجموعة',
        'nav-innovation': 'ابتكار',
        'nav-aura-scan': 'أورا سكان',
        'hero-title': 'خطوة إلى<br><span style="color: transparent; -webkit-text-stroke: 1px var(--accent-cyan);">الأبدية</span>',
        'hero-desc': 'اختبر أول نظام بيئي للأحذية متكامل مع تقنية المزامنة الحيوية وتحويل التضاريس.',
        'hero-cta': 'استكشف المجموعة',
        'section-collection': 'سلسلة الأساس',
        'scan-title': 'أورا سكان AI',
        'scan-desc': 'أول مصور حيوي في العالم. يقوم الذكاء الاصطناعي الخاص بنا بتحليل نقاط ضغط قدمك لاقتراح البنية المثالية.',
        'scan-stat-1': 'دقة الملاءمة',
        'scan-stat-2': 'درجة الراحة',
        'sync-title': 'مغير التضاريس ستيب سينك',
        'sync-desc': 'لاحظ كيف تكيف أحذية أورا هيكلها الذري مع تضاريس الكواكب المختلفة. انقر للمزامنة.',
        'admin-title': 'بوابة أورا للمسؤول',
        'admin-label-name': 'اسم المنتج',
        'admin-label-price': 'السعر ($)',
        'admin-label-image': 'صورة الحذاء (ملف محلي)',
        'admin-btn-submit': 'بدء التصميم',
        'admin-btn-abort': 'إلغاء الاتصال',
        'cart-title': 'ترسانتك',
        'cart-empty': 'عربتك فارغة.',
        'cart-total-label': 'إجمالي الرصيد:',
        'cart-btn-checkout': 'بدء الدفع',
        'footer-quick-links': 'روابط سريعة',
        'footer-support': 'الدعم',
        'footer-contact': 'اتصل بنا',
        'link-home': 'الرئيسية',
        'link-about': 'معلومات عنا',
        'link-privacy': 'سياسة الخصوصية',
        'link-terms': 'شروط الخدمة',
        'link-refund': 'سياسة الاسترداد',
        'link-contact': 'اتصل بنا',
        'about-title': 'حول أورا فوتوير',
        'about-content': 'أورا فوتوير، فرع من حافظ شوز إليت، في طليعة الابتكار الحركي. نحن لا نصنع الأحذية فحسب؛ نحن نصمم أنظمة بيئية قابلة للارتداء تتكيف مع كل حركاتك.',
        'privacy-title': 'سياسة الخصوصية',
        'privacy-content': 'خصوصية بياناتك هي الأهم في أورا. نحن نجمع فقط ما هو ضروري للمزامنة الحيوية وتلبية الطلبات.',
        'terms-title': 'شروط الخدمة',
        'terms-content': 'من خلال الوصول إلى أورا فوتوير، فإنك توافق على شروطنا. جميع التصاميم مملوكة ومحمية.',
        'refund-title': 'سياسة الاسترداد',
        'refund-content': 'إذا لم يكن التزامن مثاليًا، فنحن نقدم إمكانية الإرجاع لمدة 30 يومًا. يجب أن تكون المنتجات في حالتها الأصلية.',
        'contact-title': 'تواصل مع أورا',
        'contact-desc': 'تواصل مع مركز الدعم الخاص بنا لأي استفسارات تتعلق بمزامنة الأحذية أو المشكلات الفنية.',
        'spec-weight-label': 'الوزن',
        'spec-material-label': 'المادة',
        'spec-sole-label': 'تقنية النعل',
        'btn-add-arsenal': 'أضف إلى الترسانة',
        'btn-buy-now': 'اشتري الآن'
    }
};

function setLanguage(lang) {
    localStorage.setItem('aura_lang', lang);
    document.querySelectorAll('.i18n').forEach(el => {
        const key = el.dataset.key;
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
    // Adjust RTL/LTR
    document.body.dir = (lang === 'ur' || lang === 'ar') ? 'rtl' : 'ltr';
    document.body.style.fontFamily = (lang === 'ur' || lang === 'ar') ? 'Inter, "Orbitron", sans-serif' : '"Inter", "Orbitron", sans-serif';
}

document.getElementById('lang-switcher').addEventListener('change', (e) => {
    setLanguage(e.target.value);
});

// Initial Language load
const savedLang = localStorage.getItem('aura_lang') || 'en';
document.getElementById('lang-switcher').value = savedLang;
setLanguage(savedLang);

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}
// --- Toggles ---
document.getElementById('admin-toggle').addEventListener('click', () => adminModal.classList.add('active'));
document.getElementById('cart-toggle').addEventListener('click', () => cartSidebar.classList.add('active'));
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return alert(savedLang === 'ur' ? "پہلے اپنا اسلحہ خانہ بھریں!" : "Select your arsenal first!");
    checkoutModal.classList.add('active');
});

document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = {
        en: "ORDER SYNCED! Your Aura footwear is being materialized.",
        ur: "آرڈر سنک ہو گیا! آپ کے اورا جوتے تیار کیے جا رہے ہیں۔",
        ar: "تم مزامنة الطلب! يجري تصنيع أحذية أورا الخاصة بك."
    };
    alert(msg[localStorage.getItem('aura_lang') || 'en']);
    cart = [];
    updateCartUI();
    checkoutModal.classList.remove('active');
    cartSidebar.classList.remove('active');
});

// --- Product Details Initialization ---
function initProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        if (document.getElementById('product-detail-container')) {
            document.getElementById('product-detail-container').innerHTML = '<h1>Product Not Found</h1>';
        }
        return;
    }

    // Populate Data
    const nameEl = document.getElementById('p-detail-name');
    const priceEl = document.getElementById('p-detail-price');
    const descEl = document.getElementById('p-detail-desc');
    const imgEl = document.getElementById('p-detail-image');
    const weightEl = document.getElementById('spec-weight');
    const materialEl = document.getElementById('spec-material');
    const soleEl = document.getElementById('spec-sole');
    const addBtn = document.getElementById('p-detail-add');

    if (nameEl) nameEl.innerText = product.name;
    if (priceEl) priceEl.innerText = `$${product.price}`;
    if (descEl) descEl.innerText = product.desc;
    if (imgEl) imgEl.src = product.image;
    if (weightEl) weightEl.innerText = product.specs.weight;
    if (materialEl) materialEl.innerText = product.specs.material;
    if (soleEl) soleEl.innerText = product.specs.sole;

    if (addBtn) {
        addBtn.onclick = () => addToCart(product.id);
    }
}

// Scroll Reveal Observer
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Initial Renders
renderProducts();
updateCartUI();
initProductDetails();

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 1s ease-out';
    observer.observe(section);
});
