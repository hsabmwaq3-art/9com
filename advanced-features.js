// Advanced Features and Page Generation System
// This file extends the main script.js with additional functionality

class AdvancedSEOGenerator {
    constructor() {
        this.phoneNumber = "0581061588";
        this.whatsappNumber = "971581061588";
        this.baseURL = "https://yoursite.com";
        this.setupAdvancedFeatures();
    }

    setupAdvancedFeatures() {
        this.setupScrollProgress();
        this.setupBackToTop();
        this.setupEmergencyBanner();
        this.setupFAQSystem();
        this.setupTestimonials();
        this.setupStatsCounter();
        this.generateAdvancedPages();
    }

    setupScrollProgress() {
        // Create scroll progress bar
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const winHeight = window.innerHeight;
            const docHeight = document.documentElement.scrollHeight - winHeight;
            const scrollTop = window.pageYOffset;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    setupBackToTop() {
        const backToTopBtn = document.createElement('button');
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        document.body.appendChild(backToTopBtn);

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    setupEmergencyBanner() {
        const emergencyBanner = document.createElement('div');
        emergencyBanner.className = 'emergency-banner';
        emergencyBanner.innerHTML = `
            <h4>طوارئ 24/7</h4>
            <a href="tel:${this.phoneNumber}">اتصل الآن: ${this.phoneNumber}</a>
        `;
        document.body.appendChild(emergencyBanner);
    }

    setupFAQSystem() {
        const faqData = [
            {
                question: "ما هي أوقات عمل خدمة الونش؟",
                answer: "نحن نوفر خدمة الونش على مدار 24 ساعة، 7 أيام في الأسبوع في جميع أنحاء الإمارات العربية المتحدة."
            },
            {
                question: "كم يستغرق وصول الونش؟",
                answer: "نضمن وصول فريقنا خلال 15-30 دقيقة في المناطق الحضرية، و30-45 دقيقة في المناطق النائية."
            },
            {
                question: "هل تغطون جميع إمارات دولة الإمارات؟",
                answer: "نعم، نحن نغطي جميع الإمارات السبع: دبي، أبوظبي، الشارقة، عجمان، أم القيوين، رأس الخيمة، والفجيرة."
            },
            {
                question: "ما هي أسعار خدمة الونش؟",
                answer: "أسعارنا تنافسية ومتغيرة حسب المسافة ونوع السيارة. اتصل بنا للحصول على عرض سعر فوري."
            },
            {
                question: "هل تقدمون ضمان على الخدمة؟",
                answer: "نعم، نقدم ضمان كامل على جميع خدماتنا ونضمن رضا العملاء 100%."
            }
        ];

        // Add FAQ to relevant pages
        this.faqData = faqData;
    }

    setupTestimonials() {
        const testimonialsData = [
            {
                name: "أحمد محمد",
                location: "دبي",
                text: "خدمة ممتازة وسريعة! وصلوا خلال 20 دقيقة وحلوا المشكلة بمهنية عالية.",
                rating: 5
            },
            {
                name: "فاطمة أحمد",
                location: "أبوظبي", 
                text: "أفضل خدمة ونش في الإمارات. فريق محترف وأسعار معقولة.",
                rating: 5
            },
            {
                name: "محمد علي",
                location: "الشارقة",
                text: "متوفرون على مدار الساعة وخدمة عملاء رائعة. أنصح بهم بشدة.",
                rating: 5
            }
        ];

        this.testimonialsData = testimonialsData;
    }

    setupStatsCounter() {
        const statsData = [
            { number: "15000+", label: "عميل راضي" },
            { number: "24/7", label: "خدمة مستمرة" },
            { number: "7", label: "إمارات نخدمها" },
            { number: "5", label: "سنوات خبرة" }
        ];

        this.statsData = statsData;
    }

    generateAdvancedPages() {
        // Generate service combinations for better SEO
        this.generateServiceCombinations();
        this.generateLocationSpecificContent();
        this.generateBlogPosts();
    }

    generateServiceCombinations() {
        const serviceCombinations = [
            {
                title: "ونش وصيانة السيارات في دبي",
                description: "خدمة شاملة تجمع بين الونش والصيانة الفورية",
                services: ["ونش", "صيانة"],
                emirate: "دبي"
            },
            {
                title: "إصلاح وكهرباء السيارات في أبوظبي", 
                description: "حلول متكاملة للإصلاح والأعطال الكهربائية",
                services: ["إصلاح", "كهرباء"],
                emirate: "أبوظبي"
            },
            {
                title: "تكييف وإطارات السيارات في الشارقة",
                description: "خدمات التكييف والإطارات بأعلى جودة",
                services: ["تكييف", "إطارات"],
                emirate: "الشارقة"
            }
        ];

        this.serviceCombinations = serviceCombinations;
    }

    generateLocationSpecificContent() {
        // Generate content for specific areas within emirates
        const specificAreas = {
            "دبي": [
                {
                    area: "مارينا دبي",
                    landmarks: ["مرسى دبي", "شاطئ الجميرا بيتش ريزيدنس", "العنوان مارينا"],
                    traffic: "منطقة مزدحمة تتطلب خدمة سريعة",
                    specialNotes: "نوفر خدمة ونش متخصصة للمناطق الضيقة في المارينا"
                },
                {
                    area: "داون تاون دبي",
                    landmarks: ["برج خليفة", "دبي مول", "دبي فاونتن"],
                    traffic: "منطقة حيوية مع حركة مرور كثيفة",
                    specialNotes: "خدمة ونش احترافية مع مراعاة القوانين المرورية الصارمة"
                }
            ],
            "أبوظبي": [
                {
                    area: "الكورنيش",
                    landmarks: ["قصر الإمارات", "مارينا مول", "حديقة الكورنيش"],
                    traffic: "منطقة سياحية مهمة",
                    specialNotes: "خدمة متاحة للسياح والزوار على مدار الساعة"
                }
            ]
        };

        this.specificAreas = specificAreas;
    }

    generateBlogPosts() {
        const blogPosts = [
            {
                title: "دليل شامل لصيانة السيارة في الإمارات",
                excerpt: "نصائح مهمة للحفاظ على سيارتك في المناخ الحار",
                content: `
                    <h2>أهمية الصيانة الدورية في مناخ الإمارات</h2>
                    <p>المناخ الحار في دولة الإمارات العربية المتحدة يتطلب عناية خاصة بالسيارات...</p>
                    <h3>نصائح للصيانة في الصيف</h3>
                    <ul>
                        <li>فحص نظام التبريد بانتظام</li>
                        <li>تغيير زيت المحرك كل 5000 كم</li>
                        <li>فحص ضغط الإطارات أسبوعياً</li>
                    </ul>
                `,
                keywords: ["صيانة سيارات الإمارات", "نصائح صيانة", "مناخ حار"],
                emirate: "عام"
            },
            {
                title: "أفضل خدمات الونش في دبي 2025",
                excerpt: "مقارنة شاملة لخدمات الونش المتاحة في دبي",
                content: `
                    <h2>معايير اختيار خدمة الونش المناسبة</h2>
                    <p>عند اختيار خدمة ونش في دبي، يجب مراعاة عدة عوامل مهمة...</p>
                `,
                keywords: ["ونش دبي", "خدمات طوارئ", "سحب سيارات"],
                emirate: "دبي"
            }
        ];

        this.blogPosts = blogPosts;
    }

    createFAQSection() {
        const faqSection = document.createElement('section');
        faqSection.className = 'faq-section';
        faqSection.innerHTML = `
            <div class="container">
                <div class="section-header">
                    <h2>الأسئلة الشائعة</h2>
                    <p>إجابات على أهم الأسئلة حول خدماتنا</p>
                </div>
                <div class="faq-container">
                    ${this.faqData.map((faq, index) => `
                        <div class="faq-item">
                            <div class="faq-question" onclick="advancedSEO.toggleFAQ(${index})">
                                ${faq.question}
                                <i class="fas fa-chevron-down faq-toggle" id="faq-toggle-${index}"></i>
                            </div>
                            <div class="faq-answer" id="faq-answer-${index}">
                                ${faq.answer}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        return faqSection;
    }

    toggleFAQ(index) {
        const answer = document.getElementById(`faq-answer-${index}`);
        const toggle = document.getElementById(`faq-toggle-${index}`);
        
        answer.classList.toggle('active');
        toggle.classList.toggle('active');
    }

    createTestimonialsSection() {
        const testimonialsSection = document.createElement('section');
        testimonialsSection.className = 'testimonials';
        testimonialsSection.innerHTML = `
            <div class="container">
                <div class="section-header">
                    <h2>آراء عملائنا</h2>
                    <p>ما يقوله العملاء عن خدماتنا المتميزة</p>
                </div>
                <div class="testimonials-grid">
                    ${this.testimonialsData.map(testimonial => `
                        <div class="testimonial-card">
                            <div class="testimonial-text">${testimonial.text}</div>
                            <div class="testimonial-author">
                                <div class="author-avatar">${testimonial.name.charAt(0)}</div>
                                <div class="author-info">
                                    <h5>${testimonial.name}</h5>
                                    <span>${testimonial.location}</span>
                                    <div class="rating">
                                        ${'★'.repeat(testimonial.rating)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        return testimonialsSection;
    }

    createStatsSection() {
        const statsSection = document.createElement('section');
        statsSection.className = 'stats-counter';
        statsSection.innerHTML = `
            <div class="container">
                <div class="stats-grid">
                    ${this.statsData.map(stat => `
                        <div class="stat-item">
                            <span class="stat-number" data-target="${stat.number}">${stat.number}</span>
                            <span class="stat-label">${stat.label}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        return statsSection;
    }

    generateAreaSpecificPage(emirateKey, areaData) {
        return `
            <div class="dynamic-page">
                <div class="page-header">
                    <div class="container">
                        <h1>خدمات السيارات في ${areaData.area}</h1>
                        <p>خدمة متخصصة في منطقة ${areaData.area} مع مراعاة خصوصية المنطقة</p>
                    </div>
                </div>
                
                <div class="page-content">
                    <div class="container">
                        <div class="area-info">
                            <h2>معلومات عن المنطقة</h2>
                            <p><strong>المعالم الرئيسية:</strong> ${areaData.landmarks.join('، ')}</p>
                            <p><strong>حالة المرور:</strong> ${areaData.traffic}</p>
                            <p><strong>ملاحظات خاصة:</strong> ${areaData.specialNotes}</p>
                        </div>
                        
                        <div class="services-in-area">
                            <h2>خدماتنا المتاحة في ${areaData.area}</h2>
                            <div class="services-grid">
                                ${Object.keys(carServices).map(serviceKey => {
                                    const service = carServices[serviceKey];
                                    return `
                                        <div class="service-card">
                                            <i class="${service.icon} service-icon"></i>
                                            <h3>${service.name} في ${areaData.area}</h3>
                                            <p>خدمة ${service.name} متاحة في ${areaData.area} مع مراعاة خصوصية المنطقة</p>
                                            <a href="tel:${this.phoneNumber}" class="service-btn">اتصل الآن</a>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                        
                        ${this.createFAQSection().outerHTML}
                    </div>
                </div>
            </div>
        `;
    }

    generateServiceGuide(serviceKey) {
        const service = carServices[serviceKey];
        return `
            <div class="service-guide">
                <h2>دليل ${service.name} الشامل</h2>
                
                <div class="guide-sections">
                    <div class="guide-section">
                        <h3>متى تحتاج ${service.name}؟</h3>
                        <ul>
                            ${this.getServiceIndicators(serviceKey).map(indicator => 
                                `<li>${indicator}</li>`
                            ).join('')}
                        </ul>
                    </div>
                    
                    <div class="guide-section">
                        <h3>خطوات الحصول على الخدمة</h3>
                        <ol>
                            <li>اتصل على ${this.phoneNumber}</li>
                            <li>حدد موقعك بدقة</li>
                            <li>اشرح المشكلة بالتفصيل</li>
                            <li>انتظر وصول فريقنا المتخصص</li>
                        </ol>
                    </div>
                    
                    <div class="guide-section">
                        <h3>نصائح وقائية</h3>
                        <ul>
                            ${this.getPreventiveTips(serviceKey).map(tip => 
                                `<li>${tip}</li>`
                            ).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    getServiceIndicators(serviceKey) {
        const indicators = {
            "ونش": [
                "تعطل السيارة في الطريق",
                "نفاد الوقود في مكان بعيد",
                "عطل في البطارية",
                "انقطاع في إطار السيارة",
                "حادث مرور بسيط"
            ],
            "صيانة": [
                "أصوات غريبة من المحرك",
                "ارتفاع درجة حرارة المحرك",
                "انخفاض أداء السيارة",
                "ظهور لمبة تحذير في التابلوه"
            ],
            "إصلاح": [
                "توقف السيارة فجأة",
                "صعوبة في التشغيل",
                "اهتزازات غير طبيعية",
                "تسريب سوائل"
            ],
            "كهرباء": [
                "ضعف في الإضاءة",
                "مشاكل في التكييف الكهربائي",
                "عطل في الإشارات",
                "مشاكل في النوافذ الكهربائية"
            ],
            "تكييف": [
                "ضعف التبريد",
                "أصوات من نظام التكييف",
                "رائحة كريهة من المكيف",
                "عدم عمل المروحة"
            ],
            "إطارات": [
                "انقطاع الإطار",
                "تآكل غير منتظم",
                "فقدان هواء مستمر",
                "اهتزاز أثناء القيادة"
            ]
        };

        return indicators[serviceKey] || [];
    }

    getPreventiveTips(serviceKey) {
        const tips = {
            "ونش": [
                "احرص على صيانة دورية منتظمة",
                "تأكد من مستوى الوقود قبل الرحلات الطويلة",
                "احتفظ بأرقام الطوارئ في هاتفك"
            ],
            "صيانة": [
                "اتبع جدول الصيانة الموصى به",
                "استخدم قطع غيار أصلية",
                "راقب مستويات السوائل بانتظام"
            ],
            "إصلاح": [
                "لا تتجاهل الأصوات الغريبة",
                "توقف فوراً عند ظهور مشاكل",
                "اطلب المساعدة من المختصين"
            ]
        };

        return tips[serviceKey] || [];
    }

    // Generate comprehensive sitemap with all pages
    generateCompleteSitemap() {
        const urls = [];
        
        // Main pages
        urls.push(this.createSitemapURL('/', '1.0', 'daily'));
        
        // Service pages
        Object.keys(carServices).forEach(serviceKey => {
            urls.push(this.createSitemapURL(`/service/${serviceKey}`, '0.9', 'weekly'));
            
            // Service + Emirate combinations
            Object.keys(uaeData).forEach(emirateKey => {
                urls.push(this.createSitemapURL(`/service/${serviceKey}/${emirateKey}`, '0.8', 'weekly'));
                
                // Service + Emirate + Area combinations
                uaeData[emirateKey].areas.forEach((area, index) => {
                    if (index < 10) { // Limit to prevent too many URLs
                        const areaSlug = area.replace(/\s+/g, '-').toLowerCase();
                        urls.push(this.createSitemapURL(`/service/${serviceKey}/${emirateKey}/${areaSlug}`, '0.7', 'monthly'));
                    }
                });
            });
        });

        // Emirate pages
        Object.keys(uaeData).forEach(emirateKey => {
            urls.push(this.createSitemapURL(`/emirate/${emirateKey}`, '0.8', 'weekly'));
            
            // Area pages within emirates
            uaeData[emirateKey].areas.forEach((area, index) => {
                if (index < 15) {
                    const areaSlug = area.replace(/\s+/g, '-').toLowerCase();
                    urls.push(this.createSitemapURL(`/area/${emirateKey}/${areaSlug}`, '0.6', 'monthly'));
                }
            });
        });

        return this.createSitemapXML(urls);
    }

    createSitemapURL(path, priority, changefreq) {
        return {
            loc: this.baseURL + path,
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: changefreq,
            priority: priority
        };
    }

    createSitemapXML(urls) {
        let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
        
        urls.forEach(url => {
            xml += '  <url>\n';
            xml += `    <loc>${url.loc}</loc>\n`;
            xml += `    <lastmod>${url.lastmod}</lastmod>\n`;
            xml += `    <changefreq>${url.changefreq}</changefreq>\n`;
            xml += `    <priority>${url.priority}</priority>\n`;
            xml += '  </url>\n';
        });
        
        xml += '</urlset>';
        return xml;
    }

    // Analytics and tracking
    trackPageView(pageType, pageData) {
        // Google Analytics 4 event
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_view', {
                page_title: pageData.title,
                page_location: window.location.href,
                page_type: pageType
            });
        }

        // Custom analytics
        console.log(`Page View: ${pageType}`, pageData);
    }

    trackServiceRequest(service, emirate, area = null) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'service_request', {
                service_type: service,
                emirate: emirate,
                area: area,
                phone_number: this.phoneNumber
            });
        }
    }
}

// Initialize advanced features
document.addEventListener('DOMContentLoaded', function() {
    window.advancedSEO = new AdvancedSEOGenerator();
    
    // Add additional sections to main page
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        const faqSection = advancedSEO.createFAQSection();
        const testimonialsSection = advancedSEO.createTestimonialsSection(); 
        const statsSection = advancedSEO.createStatsSection();
        
        aboutSection.parentNode.insertBefore(faqSection, aboutSection.nextSibling);
        aboutSection.parentNode.insertBefore(testimonialsSection, faqSection.nextSibling);
        aboutSection.parentNode.insertBefore(statsSection, testimonialsSection.nextSibling);
    }
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AdvancedSEOGenerator;
}