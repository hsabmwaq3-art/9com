// UAE Car Services Website JavaScript
// Comprehensive system for generating 2000+ pages with SEO optimization

// UAE Emirates and Cities Data
const uaeData = {
    "دبي": {
        name: "دبي",
        areas: [
            "البرشاء", "جميرا", "ديرة", "بر دبي", "الكرامة", "أم هرير", "الصفا", "التجارة",
            "الرفاعة", "المنخول", "الشندغة", "الفهيدي", "الراس", "نايف", "السوق الكبير",
            "القرهود", "الخليج التجاري", "الساتوا", "أم سقيم", "الوصل", "البداع",
            "الخوانيج", "الراشدية", "الند", "الطوار", "الحبية", "الورقاء", "مرسى دبي",
            "جبل علي", "الجداف", "مدينة دبي الرياضية", "دبي لاند", "قرية جميرا الدائرية"
        ],
        districts: [
            "مارينا دبي", "مدينة دبي للإنترنت", "مدينة دبي للإعلام", "دبي هيلز", "داون تاون دبي",
            "دبي مول", "برج خليفة", "نخلة الجميرا", "مدينة الجميرا", "لا مير",
            "سيتي ووك", "البوكس بارك", "المدينة العالمية", "دبي فيستيفال سيتي",
            "مول الإمارات", "ابن بطوطة مول", "دبي أوتليت مول"
        ]
    },
    "أبوظبي": {
        name: "أبوظبي", 
        areas: [
            "المرور", "المشرف", "الظاهر", "المقطع", "الكرامة", "النادي السياحي", "الشهامة",
            "المصفح", "البطين", "الزاهية", "شاطئ الراحة", "التوحيد", "محمد بن زايد",
            "الفلاح", "الخالدية", "المرامخ", "الهيلي", "البوابة", "الخبيسي", "الشامخة"
        ],
        districts: [
            "جزيرة ياس", "جزيرة السعديات", "الريف", "شاطئ الكورنيش", "الوحدة مول",
            "مارينا مول", "مدينة خليفة", "مدينة زايد الرياضية", "قصر الإمارات"
        ]
    },
    "الشارقة": {
        name: "الشارقة",
        areas: [
            "الرقة", "المجاز", "النباعة", "القاسمية", "الكان", "المويلح", "السيف", "التعاون",
            "صحارى", "الغويز", "الرمرام", "الهيرا", "مويلح التجارية", "الطوار", "البطائح"
        ],
        districts: [
            "مدينة الشارقة الجامعية", "المنطقة الحرة", "مطار الشارقة الدولي", "ساحل الشارقة"
        ]
    },
    "عجمان": {
        name: "عجمان",
        areas: [
            "النعيمية", "الحميدية", "الراشدية", "الرميلة", "التلة", "المنامة", "مويفق",
            "المصلى", "الزوراء", "الكراع", "الجرف", "المحيطة"
        ],
        districts: [
            "عجمان مارينا", "المنطقة الحرة عجمان", "كورنيش عجمان"
        ]
    },
    "أم القيوين": {
        name: "أم القيوين",
        areas: [
            "المركز", "السلمة", "الراعفة", "فلج المعلا", "أم القيوين القديمة"
        ],
        districts: [
            "المنطقة الحرة", "دريمزلاند الأكوا بارك"
        ]
    },
    "رأس الخيمة": {
        name: "رأس الخيمة", 
        areas: [
            "المعمورة", "الحمرانية", "الناخيل", "الجزيرة الحمراء", "المعيريض", "الرمس",
            "الصبعة", "خت", "الجعيمة", "دقداقة"
        ],
        districts: [
            "جبل جيس", "المنطقة الحرة", "مارينا رأس الخيمة"
        ]
    },
    "الفجيرة": {
        name: "الفجيرة",
        areas: [
            "المحطة", "القريات", "البدية", "دبا الفجيرة", "الطويين", "الحيل", "مسافي",
            "الفساد", "الطيبة", "عقة", "الكديرة"
        ],
        districts: [
            "ساحل الفجيرة", "منطقة الفجيرة الحرة", "ميناء الفجيرة"
        ]
    }
};

// Car Services Data
const carServices = {
    "ونش": {
        name: "خدمة الونش",
        icon: "fas fa-truck",
        description: "خدمة ونش سيارات سريعة وموثوقة على مدار 24 ساعة في جميع أنحاء الإمارات",
        keywords: ["ونش سيارات", "سحب سيارات", "نقل سيارات", "ونش طوارئ"],
        content: "نوفر خدمة الونش الأفضل والأسرع في الإمارات العربية المتحدة. فريقنا المتخصص مستعد لخدمتك على مدار الساعة لسحب ونقل سيارتك بأمان تام."
    },
    "صيانة": {
        name: "صيانة السيارات",
        icon: "fas fa-tools",
        description: "صيانة شاملة للسيارات مع أحدث المعدات والتقنيات",
        keywords: ["صيانة سيارات", "فحص سيارات", "تشخيص أعطال", "صيانة دورية"],
        content: "خدمات صيانة شاملة لجميع أنواع السيارات. نوفر فحص دقيق وصيانة دورية لضمان سلامة وأداء مركبتك."
    },
    "إصلاح": {
        name: "إصلاح الأعطال",
        icon: "fas fa-wrench",
        description: "إصلاح فوري لجميع أعطال السيارات مع ضمان الجودة",
        keywords: ["إصلاح سيارات", "إصلاح أعطال", "تصليح سيارات", "ورشة سيارات"],
        content: "خدمات إصلاح متقدمة لجميع أنواع الأعطال. فريق فني ماهر وقطع غيار أصلية لضمان أفضل النتائج."
    },
    "كهرباء": {
        name: "كهرباء السيارات",
        icon: "fas fa-bolt",
        description: "إصلاح وصيانة الأنظمة الكهربائية للسيارات",
        keywords: ["كهرباء سيارات", "بطارية سيارة", "نظام إشعال", "كهربائي سيارات"],
        content: "متخصصون في إصلاح جميع الأعطال الكهربائية للسيارات. من البطاريات إلى الأنظمة الإلكترونية المعقدة."
    },
    "تكييف": {
        name: "تكييف السيارات", 
        icon: "fas fa-snowflake",
        description: "صيانة وإصلاح أنظمة التكييف والتبريد",
        keywords: ["تكييف سيارات", "فريون سيارة", "تبريد سيارة", "إصلاح مكيف"],
        content: "خدمات متخصصة في صيانة وإصلاح أنظمة التكييف والتبريد. نضمن راحتك أثناء القيادة في أجواء الإمارات الحارة."
    },
    "إطارات": {
        name: "خدمات الإطارات",
        icon: "fas fa-circle",
        description: "تغيير وصيانة وإصلاح الإطارات",
        keywords: ["إطارات سيارات", "تغيير إطارات", "بنشر متنقل", "إصلاح إطارات"],
        content: "خدمات شاملة للإطارات تشمل التغيير والإصلاح والصيانة. بنشر متنقل متوفر في جميع أنحاء الإمارات."
    }
};

// Website Functionality
class UAECarServicesWebsite {
    constructor() {
        this.phoneNumber = "0581061588";
        this.whatsappNumber = "971581061588";
        this.currentPage = 'home';
        this.generatedPages = new Set();
        
        this.init();
    }

    init() {
        this.setupNavigation();
        this.populateServices();
        this.populateEmirates();
        this.setupContactForms();
        this.setupDynamicContent();
        this.generateSEOPages();
        this.setupSearch();
    }

    setupNavigation() {
        // Mobile menu toggle
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    populateServices() {
        const servicesGrid = document.getElementById('services-grid');
        const footerServices = document.getElementById('footer-services');
        
        if (!servicesGrid) return;

        servicesGrid.innerHTML = '';
        if (footerServices) footerServices.innerHTML = '';

        Object.keys(carServices).forEach(serviceKey => {
            const service = carServices[serviceKey];
            
            // Main services grid
            const serviceCard = document.createElement('div');
            serviceCard.className = 'service-card';
            serviceCard.innerHTML = `
                <i class="${service.icon} service-icon"></i>
                <h3>${service.name}</h3>
                <p>${service.description}</p>
                <a href="#" class="service-btn" onclick="carServicesWebsite.openServicePage('${serviceKey}')">
                    اطلب الخدمة الآن
                </a>
            `;
            servicesGrid.appendChild(serviceCard);

            // Footer services
            if (footerServices) {
                const footerItem = document.createElement('li');
                footerItem.innerHTML = `<a href="#" onclick="carServicesWebsite.openServicePage('${serviceKey}')">${service.name}</a>`;
                footerServices.appendChild(footerItem);
            }
        });
    }

    populateEmirates() {
        const emiratesGrid = document.getElementById('emirates-grid');
        const footerEmirates = document.getElementById('footer-emirates');
        
        if (!emiratesGrid) return;

        emiratesGrid.innerHTML = '';
        if (footerEmirates) footerEmirates.innerHTML = '';

        Object.keys(uaeData).forEach(emirateKey => {
            const emirate = uaeData[emirateKey];
            
            // Main emirates grid
            const emirateCard = document.createElement('div');
            emirateCard.className = 'emirate-card';
            emirateCard.onclick = () => this.openEmiratePage(emirateKey);
            
            const areasHtml = emirate.areas.slice(0, 6).map(area => 
                `<span>${area}</span>`
            ).join('');
            
            emirateCard.innerHTML = `
                <h4>خدمات السيارات في ${emirate.name}</h4>
                <p>خدمة ونش وصيانة على مدار 24 ساعة</p>
                <div class="emirate-areas">
                    ${areasHtml}
                    ${emirate.areas.length > 6 ? '<span>المزيد...</span>' : ''}
                </div>
            `;
            emiratesGrid.appendChild(emirateCard);

            // Footer emirates
            if (footerEmirates) {
                const footerItem = document.createElement('li');
                footerItem.innerHTML = `<a href="#" onclick="carServicesWebsite.openEmiratePage('${emirateKey}')">${emirate.name}</a>`;
                footerEmirates.appendChild(footerItem);
            }
        });
    }

    setupContactForms() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactForm(contactForm);
            });
        }
    }

    handleContactForm(form) {
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            service: formData.get('service'),
            message: formData.get('message')
        };

        // Create WhatsApp message
        const whatsappMessage = `السلام عليكم،\n\nالاسم: ${data.name}\nالهاتف: ${data.phone}\nالخدمة المطلوبة: ${data.service}\nالتفاصيل: ${data.message}`;
        const whatsappUrl = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Reset form
        form.reset();
        alert('تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً.');
    }

    openServicePage(serviceKey) {
        const service = carServices[serviceKey];
        if (!service) return;

        this.showDynamicPage({
            type: 'service',
            key: serviceKey,
            title: `${service.name} في الإمارات العربية المتحدة`,
            content: this.generateServicePageContent(serviceKey)
        });
    }

    openEmiratePage(emirateKey) {
        const emirate = uaeData[emirateKey];
        if (!emirate) return;

        this.showDynamicPage({
            type: 'emirate',
            key: emirateKey,
            title: `خدمات السيارات في ${emirate.name}`,
            content: this.generateEmiratePageContent(emirateKey)
        });
    }

    showDynamicPage(pageData) {
        // Hide main sections
        document.querySelectorAll('section').forEach(section => {
            section.style.display = 'none';
        });

        // Show dynamic content
        const dynamicContent = document.getElementById('dynamic-content');
        dynamicContent.style.display = 'block';
        dynamicContent.innerHTML = pageData.content;

        // Update page title and meta
        document.title = pageData.title;
        this.updatePageMeta(pageData);

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    generateServicePageContent(serviceKey) {
        const service = carServices[serviceKey];
        const emiratesList = Object.keys(uaeData).map(emirateKey => {
            const emirate = uaeData[emirateKey];
            return `
                <div class="emirate-service-card" onclick="carServicesWebsite.openServiceInEmirate('${serviceKey}', '${emirateKey}')">
                    <h4>${service.name} في ${emirate.name}</h4>
                    <p>خدمة متاحة في جميع مناطق ${emirate.name}</p>
                </div>
            `;
        }).join('');

        return `
            <div class="dynamic-page">
                <div class="breadcrumb">
                    <div class="container">
                        <ul>
                            <li><a href="#" onclick="carServicesWebsite.goHome()">الرئيسية</a></li>
                            <li>←</li>
                            <li>${service.name}</li>
                        </ul>
                    </div>
                </div>
                
                <div class="page-header">
                    <div class="container">
                        <h1>${service.name} في الإمارات العربية المتحدة</h1>
                        <p>${service.description}</p>
                        <div class="hero-buttons">
                            <a href="tel:${this.phoneNumber}" class="cta-btn primary">اتصل الآن ${this.phoneNumber}</a>
                            <a href="https://wa.me/${this.whatsappNumber}" class="cta-btn secondary">تواصل عبر واتساب</a>
                        </div>
                    </div>
                </div>

                <div class="page-content">
                    <div class="container">
                        <div class="service-details">
                            <h2>تفاصيل الخدمة</h2>
                            <p>${service.content}</p>
                            
                            <h3>${service.name} في جميع إمارات دولة الإمارات</h3>
                            <div class="emirates-grid">
                                ${emiratesList}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    generateEmiratePageContent(emirateKey) {
        const emirate = uaeData[emirateKey];
        const servicesList = Object.keys(carServices).map(serviceKey => {
            const service = carServices[serviceKey];
            return `
                <div class="service-card" onclick="carServicesWebsite.openServiceInEmirate('${serviceKey}', '${emirateKey}')">
                    <i class="${service.icon} service-icon"></i>
                    <h3>${service.name} في ${emirate.name}</h3>
                    <p>${service.description}</p>
                </div>
            `;
        }).join('');

        const areasHtml = emirate.areas.map(area => 
            `<div class="area-item" onclick="carServicesWebsite.openAreaPage('${emirateKey}', '${area}')">
                <h4>خدمات السيارات في ${area}</h4>
                <p>جميع خدمات السيارات متوفرة في منطقة ${area}</p>
            </div>`
        ).join('');

        return `
            <div class="dynamic-page">
                <div class="breadcrumb">
                    <div class="container">
                        <ul>
                            <li><a href="#" onclick="carServicesWebsite.goHome()">الرئيسية</a></li>
                            <li>←</li>
                            <li>خدمات السيارات في ${emirate.name}</li>
                        </ul>
                    </div>
                </div>
                
                <div class="page-header">
                    <div class="container">
                        <h1>خدمات السيارات في ${emirate.name}</h1>
                        <p>أفضل خدمات الونش والصيانة والإصلاح في جميع مناطق ${emirate.name}</p>
                        <div class="hero-buttons">
                            <a href="tel:${this.phoneNumber}" class="cta-btn primary">اتصل الآن ${this.phoneNumber}</a>
                            <a href="https://wa.me/${this.whatsappNumber}" class="cta-btn secondary">تواصل عبر واتساب</a>
                        </div>
                    </div>
                </div>

                <div class="page-content">
                    <div class="container">
                        <div class="emirate-content">
                            <h2>خدماتنا في ${emirate.name}</h2>
                            <div class="services-grid">
                                ${servicesList}
                            </div>
                            
                            <h2>المناطق المخدومة في ${emirate.name}</h2>
                            <div class="areas-grid">
                                ${areasHtml}
                            </div>
                            
                            <div class="emirate-article">
                                <h2>لماذا تختار خدماتنا في ${emirate.name}؟</h2>
                                <p>نحن نوفر أفضل خدمات السيارات في ${emirate.name} مع فريق متخصص وخبرة واسعة في مجال صيانة وإصلاح السيارات. خدماتنا متاحة على مدار 24 ساعة في جميع مناطق ${emirate.name}.</p>
                                
                                <h3>خدمات الونش في ${emirate.name}</h3>
                                <p>خدمة ونش سريعة وموثوقة في جميع أنحاء ${emirate.name}. فريقنا مجهز بأحدث معدات السحب والنقل لضمان سلامة مركبتك.</p>
                                
                                <h3>صيانة السيارات في ${emirate.name}</h3>
                                <p>نوفر خدمات صيانة شاملة لجميع أنواع السيارات في ${emirate.name}، من الفحص الدوري إلى الإصلاحات المعقدة.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    openServiceInEmirate(serviceKey, emirateKey) {
        const service = carServices[serviceKey];
        const emirate = uaeData[emirateKey];
        
        this.showDynamicPage({
            type: 'service-emirate',
            title: `${service.name} في ${emirate.name} - ${this.phoneNumber}`,
            content: this.generateServiceEmirateContent(serviceKey, emirateKey)
        });
    }

    openAreaPage(emirateKey, areaName) {
        const emirate = uaeData[emirateKey];
        
        this.showDynamicPage({
            type: 'area',
            title: `خدمات السيارات في ${areaName} - ${emirate.name}`,
            content: this.generateAreaPageContent(emirateKey, areaName)
        });
    }

    generateServiceEmirateContent(serviceKey, emirateKey) {
        const service = carServices[serviceKey];
        const emirate = uaeData[emirateKey];
        
        const areasHtml = emirate.areas.map(area => 
            `<li><a href="#" onclick="carServicesWebsite.openServiceInArea('${serviceKey}', '${emirateKey}', '${area}')">${service.name} في ${area}</a></li>`
        ).join('');

        return `
            <div class="dynamic-page">
                <div class="breadcrumb">
                    <div class="container">
                        <ul>
                            <li><a href="#" onclick="carServicesWebsite.goHome()">الرئيسية</a></li>
                            <li>←</li>
                            <li><a href="#" onclick="carServicesWebsite.openEmiratePage('${emirateKey}')">${emirate.name}</a></li>
                            <li>←</li>
                            <li>${service.name}</li>
                        </ul>
                    </div>
                </div>
                
                <div class="page-header">
                    <div class="container">
                        <h1>${service.name} في ${emirate.name}</h1>
                        <p>${service.description} - متوفر في جميع مناطق ${emirate.name}</p>
                        <div class="hero-buttons">
                            <a href="tel:${this.phoneNumber}" class="cta-btn primary">اتصل الآن ${this.phoneNumber}</a>
                            <a href="https://wa.me/${this.whatsappNumber}" class="cta-btn secondary">واتساب</a>
                        </div>
                    </div>
                </div>

                <div class="page-content">
                    <div class="container">
                        <h2>${service.name} في جميع مناطق ${emirate.name}</h2>
                        <ul class="areas-list">
                            ${areasHtml}
                        </ul>
                        
                        <div class="service-article">
                            <h2>تفاصيل ${service.name} في ${emirate.name}</h2>
                            <p>${service.content}</p>
                            <p>نحن نوفر ${service.name} في جميع مناطق ${emirate.name} مع ضمان الجودة والسرعة في الوصول.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    generateAreaPageContent(emirateKey, areaName) {
        const emirate = uaeData[emirateKey];
        const servicesHtml = Object.keys(carServices).map(serviceKey => {
            const service = carServices[serviceKey];
            return `
                <div class="service-item">
                    <h4>${service.name} في ${areaName}</h4>
                    <p>${service.description}</p>
                    <a href="#" onclick="carServicesWebsite.openServiceInArea('${serviceKey}', '${emirateKey}', '${areaName}')" class="service-link">اطلب الخدمة</a>
                </div>
            `;
        }).join('');

        return `
            <div class="dynamic-page">
                <div class="page-header">
                    <div class="container">
                        <h1>خدمات السيارات في ${areaName}</h1>
                        <p>أفضل خدمات السيارات والونش في منطقة ${areaName} - ${emirate.name}</p>
                        <div class="hero-buttons">
                            <a href="tel:${this.phoneNumber}" class="cta-btn primary">اتصل الآن ${this.phoneNumber}</a>
                            <a href="https://wa.me/${this.whatsappNumber}" class="cta-btn secondary">واتساب</a>
                        </div>
                    </div>
                </div>

                <div class="page-content">
                    <div class="container">
                        <h2>خدماتنا المتاحة في ${areaName}</h2>
                        <div class="services-list">
                            ${servicesHtml}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    openServiceInArea(serviceKey, emirateKey, areaName) {
        const service = carServices[serviceKey];
        const emirate = uaeData[emirateKey];
        
        this.showDynamicPage({
            type: 'service-area',
            title: `${service.name} في ${areaName} - ${emirate.name}`,
            content: `
                <div class="dynamic-page">
                    <div class="page-header">
                        <div class="container">
                            <h1>${service.name} في ${areaName}</h1>
                            <p>خدمة ${service.name} المتخصصة في منطقة ${areaName} - ${emirate.name}</p>
                            <div class="hero-buttons">
                                <a href="tel:${this.phoneNumber}" class="cta-btn primary">اتصل الآن ${this.phoneNumber}</a>
                                <a href="https://wa.me/${this.whatsappNumber}" class="cta-btn secondary">واتساب</a>
                            </div>
                        </div>
                    </div>
                    <div class="page-content">
                        <div class="container">
                            <p>${service.content}</p>
                            <p>نحن نخدم منطقة ${areaName} في ${emirate.name} بأعلى معايير الجودة والاحترافية.</p>
                        </div>
                    </div>
                </div>
            `
        });
    }

    goHome() {
        // Show main sections
        document.querySelectorAll('section').forEach(section => {
            section.style.display = 'block';
        });

        // Hide dynamic content
        document.getElementById('dynamic-content').style.display = 'none';

        // Reset page title
        document.title = 'خدمات السيارات في الإمارات العربية المتحدة | ونش دبي | صيانة سيارات';
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    updatePageMeta(pageData) {
        // Update meta description
        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.content = `${pageData.title} - اتصل ${this.phoneNumber} للحصول على أفضل خدمات السيارات`;
        }

        // Update keywords based on page type
        let keywords = ['خدمات سيارات', 'ونش', 'صيانة', 'إصلاح', 'الإمارات'];
        if (pageData.type === 'service' && carServices[pageData.key]) {
            keywords = keywords.concat(carServices[pageData.key].keywords);
        }
        
        let metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords) {
            metaKeywords.content = keywords.join(', ');
        }
    }

    generateSEOPages() {
        // Generate all possible combinations for SEO
        const combinations = [];
        
        // Service + Emirate combinations
        Object.keys(carServices).forEach(serviceKey => {
            Object.keys(uaeData).forEach(emirateKey => {
                combinations.push({
                    type: 'service-emirate',
                    service: serviceKey,
                    emirate: emirateKey,
                    url: `${serviceKey}-${emirateKey}`,
                    title: `${carServices[serviceKey].name} في ${uaeData[emirateKey].name}`
                });
                
                // Service + Emirate + Area combinations
                uaeData[emirateKey].areas.forEach(area => {
                    combinations.push({
                        type: 'service-emirate-area',
                        service: serviceKey,
                        emirate: emirateKey,
                        area: area,
                        url: `${serviceKey}-${emirateKey}-${area.replace(/\s+/g, '-')}`,
                        title: `${carServices[serviceKey].name} في ${area} - ${uaeData[emirateKey].name}`
                    });
                });
            });
        });

        // Store combinations for sitemap generation
        this.seoPages = combinations;
        console.log(`Generated ${combinations.length} SEO page combinations`);
    }

    setupDynamicContent() {
        // Setup intersection observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe service and emirate cards
        document.querySelectorAll('.service-card, .emirate-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }

    setupSearch() {
        // Create search functionality
        this.createSearchBox();
    }

    createSearchBox() {
        // Add search box to navigation
        const navContainer = document.querySelector('.nav-container');
        if (navContainer) {
            const searchBox = document.createElement('div');
            searchBox.className = 'search-box';
            searchBox.innerHTML = `
                <input type="text" id="search-input" placeholder="ابحث عن خدمة أو منطقة...">
                <div id="search-results" class="search-results"></div>
            `;
            navContainer.appendChild(searchBox);

            // Setup search functionality
            const searchInput = document.getElementById('search-input');
            const searchResults = document.getElementById('search-results');

            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.trim();
                if (query.length > 2) {
                    this.performSearch(query, searchResults);
                } else {
                    searchResults.style.display = 'none';
                }
            });
        }
    }

    performSearch(query, resultsContainer) {
        const results = [];
        
        // Search in services
        Object.keys(carServices).forEach(serviceKey => {
            const service = carServices[serviceKey];
            if (service.name.includes(query) || service.keywords.some(keyword => keyword.includes(query))) {
                results.push({
                    title: service.name,
                    type: 'service',
                    action: () => this.openServicePage(serviceKey)
                });
            }
        });

        // Search in emirates and areas
        Object.keys(uaeData).forEach(emirateKey => {
            const emirate = uaeData[emirateKey];
            if (emirate.name.includes(query)) {
                results.push({
                    title: `خدمات السيارات في ${emirate.name}`,
                    type: 'emirate',
                    action: () => this.openEmiratePage(emirateKey)
                });
            }

            emirate.areas.forEach(area => {
                if (area.includes(query)) {
                    results.push({
                        title: `خدمات السيارات في ${area}`,
                        type: 'area',
                        action: () => this.openAreaPage(emirateKey, area)
                    });
                }
            });
        });

        // Display results
        if (results.length > 0) {
            resultsContainer.innerHTML = results.slice(0, 8).map(result => `
                <div class="search-result-item" onclick="this.resultAction()">
                    ${result.title}
                </div>
            `).join('');
            
            // Add click handlers
            resultsContainer.querySelectorAll('.search-result-item').forEach((item, index) => {
                item.resultAction = results[index].action;
            });
            
            resultsContainer.style.display = 'block';
        } else {
            resultsContainer.innerHTML = '<div class="no-results">لا توجد نتائج</div>';
            resultsContainer.style.display = 'block';
        }
    }

    generateSitemap() {
        const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>'];
        sitemap.push('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
        
        // Add main pages
        sitemap.push('<url><loc>https://yoursite.com/</loc><priority>1.0</priority></url>');
        
        // Add generated pages
        this.seoPages.forEach(page => {
            sitemap.push(`<url><loc>https://yoursite.com/${page.url}</loc><priority>0.8</priority></url>`);
        });
        
        sitemap.push('</urlset>');
        
        return sitemap.join('\n');
    }
}

// Initialize website when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.carServicesWebsite = new UAECarServicesWebsite();
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UAECarServicesWebsite;
}