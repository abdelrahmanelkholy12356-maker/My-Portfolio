document.addEventListener('DOMContentLoaded', () => {

    // ... الكود الحالي لتأثير الكتابة (Typing Effect) ...

    // ... الكود الحالي لتبديل القائمة المنسدلة (Menu Toggle) ...
    
    // =======================================================
    // تأثير ظهور الأقسام عند التمرير (Fade-in Sections)
    // =======================================================
    const faders = document.querySelectorAll('.fade-in-section');

    const appearOptions = {
        threshold: 0.3, // يظهر القسم عندما يصبح 30% منه مرئيًا
        rootMargin: "0px 0px -50px 0px" // يظهر أبكر بـ 50 بكسل من الأسفل
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('is-visible');
                appearOnScroll.unobserve(entry.target); // إيقاف المراقبة بعد الظهور لمرة واحدة
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
    // =======================================================
    // كود تغيير الجمل (Typing Effect)
    // =======================================================
    const typingElement = document.getElementById('typing-text');
    
    // قائمة الجمل التي تريد تدويرها (المحدثة)
    const sentences = [
        "I use HTML",
        "I use CSS",
        "I use JavaScript",
        "I use Bootstrap Library",
        "I use React.js",
        "I use Tailwind CSS"
    ];

    let sentenceIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100; // سرعة الكتابة بالمللي ثانية
    const deletingSpeed = 50; // سرعة المسح
    const pauseTime = 1500; // وقت التوقف بين الجمل

    function type() {
        const currentSentence = sentences[sentenceIndex];
        
        if (isDeleting) {
            // حالة المسح
            typingElement.textContent = currentSentence.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // حالة الكتابة
            typingElement.textContent = currentSentence.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentSentence.length) {
            // التوقف عند الانتهاء من كتابة الجملة
            speed = pauseTime;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // الانتهاء من المسح، الانتقال للجملة التالية
            isDeleting = false;
            sentenceIndex++;
            if (sentenceIndex >= sentences.length) {
                sentenceIndex = 0; // العودة إلى الجملة الأولى
            }
        }

        // استدعاء الدالة مجدداً بعد زمن محدد
        setTimeout(type, speed);
    }

    // بدء تأثير الكتابة بعد التأكد من وجود العنصر
    if (typingElement) {
        type();
    }


    // =======================================================
    // كود تبديل القائمة المنسدلة (الـ Menu Toggle)
    // =======================================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // إغلاق القائمة عند النقر على أي رابط فيها في وضع الجوال
                navMenu.classList.remove('open');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // =======================================================
    // تأثير التحميل (Initial Load Animation)
    // =======================================================
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    if (heroContent && heroImage) {
        // إخفاء العناصر مبدئياً وتعيين بداية الحركة
        heroContent.style.opacity = '0';
        heroImage.style.opacity = '0';
        heroContent.style.transform = 'translateY(20px)';
        heroImage.style.transform = 'translateY(20px)';
        
        // إظهار العناصر تدريجياً
        setTimeout(() => {
            heroContent.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            heroImage.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateY(0)';
        }, 100);
    }
});
// =======================================================
// كود إظهار المهارات عند التمرير (Reveal Skills on Scroll)
// =======================================================

let progressSpans = document.querySelectorAll(".the-progress span");
let section = document.querySelector(".our-skills");

let nums = document.querySelectorAll(".stats .number");
let statsSection = document.querySelector(".stats");
let started = false; // Function Started ? No

window.onscroll = function () {
  // Skills Animate Width
if (window.scrollY >= section.offsetTop - 250) {
    progressSpans.forEach((span) => {
        span.style.width = span.dataset.width;
    });
}
  // Stats Increase Number
if (window.scrollY >= statsSection.offsetTop) {
    if (!started) {
        nums.forEach((num) => startCount(num));
    }
    started = true;
}
};
function startCount(el) {
    let goal = el.dataset.goal;
    let count = setInterval(() => {
    el.textContent++;
    if (el.textContent == goal) {
        clearInterval(count);
    }
}, 2000 / goal);
}
// =======================================================
    // كود معالجة نموذج الاتصال (Contact Form Handling)
    // =======================================================
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // منع الإرسال الافتراضي للصفحة

            formStatus.style.color = 'var(--color-primary)';
            formStatus.textContent = 'Sending message...';
            
            // محاكاة إرسال بيانات (في التطبيق الحقيقي، ستضع هنا طلب fetch/XHR للسيرفر)
            setTimeout(() => {
                // محاكاة استجابة ناجحة
                formStatus.style.color = '#39FF14'; // الأخضر النيوني
                formStatus.textContent = 'Message sent successfully! Thank you for connecting.';
                contactForm.reset(); // تفريغ النموذج بعد الإرسال
                
                // إخفاء رسالة الحالة بعد 5 ثوانٍ
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);

            }, 2000); // محاكاة وقت تأخير 2 ثانية للإرسال
        });
    }

    // ... تأكد من أن هذا الكود الجديد يسبق الأقواس النهائية المغلقة }});;