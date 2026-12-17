const WA_NUMBER = "201123511459";
const WA_LINK = `https://wa.me/${WA_NUMBER}`;

// Helper for Admin Dashboard content selection
window.updateCountryStages = function (countryId, stageId, gradeId) {
    const stageSelect = document.getElementById(stageId);
    if (!stageSelect) return;
    stageSelect.innerHTML = '<option value="">اختر المرحلة</option>';
    stageSelect.innerHTML += '<option value="ALL">كل المراحل</option>';
    GRADE_SYSTEMS.forEach((stage, idx) => {
        let opt = document.createElement('option');
        opt.value = idx;
        opt.textContent = stage.title;
        stageSelect.appendChild(opt);
    });
};

window.updateGrades = function (countryId, stageId, gradeId) {
    const stageIdx = document.getElementById(stageId).value;
    const gradeSelect = document.getElementById(gradeId);
    if (!gradeSelect) return;
    gradeSelect.innerHTML = '<option value="">اختر الصف</option>';
    if (stageIdx === 'ALL' || stageIdx === "") {
        gradeSelect.innerHTML += '<option value="ALL">كل الصفوف</option>';
    } else if (GRADE_SYSTEMS[stageIdx]) {
        GRADE_SYSTEMS[stageIdx].grades.forEach(g => {
            let opt = document.createElement('option');
            opt.value = g.val;
            opt.textContent = g.name;
            gradeSelect.appendChild(opt);
        });
    }
};

const GRADE_SYSTEMS = [
    { title: 'المرحلة الابتدائية', grades: [{ name: 'الرابع الابتدائي', val: 4, num: 1 }, { name: 'الخامس الابتدائي', val: 5, num: 2 }, { name: 'السادس الابتدائي', val: 6, num: 3 }] },
    { title: 'المرحلة الإعدادية', grades: [{ name: 'الأول الإعدادي', val: 7, num: 1 }, { name: 'الثاني الإعدادي', val: 8, num: 2 }, { name: 'الثالث الإعدادي', val: 9, num: 3 }] },
    { title: 'المرحلة الثانوية', grades: [{ name: 'الأول الثانوي', val: 10, num: 1 }, { name: 'الثاني الثانوي', val: 11, num: 2 }] }
];

const RATES = {
    EG: { cur: 'ج.م', rate: 1, dialect: { hero_sub: 'أهلاً بك في منصة علاء الدين التعليمية لتعلم اللغة العربية.', hero_t1: 'الخبرة مش بس رقم', hero_t2: 'دي حكايتنا في التعليم', discover: 'اكتشف المواد', login: 'تسجيل الدخول', stat_vid: 'فيديو تعليمي تفاعلي', stat_stu: 'طالب مسجل متفوق', stat_qa: 'سؤال وجواب محلول', smart1: 'تعرف إن كتبنا', smart2: 'بتتكلم؟', smart_desc: 'أقوى المذكرات لتأهيل الأوائل، مبسطة ومصممة بأحدث الأساليب.', suc1: 'انضم لآلاف الطلاب', suc2: 'المتفوقين وابدأ التميز!', hero_btn: 'استكشف الكورسات', req: 'اطلب دلوقتي', academy_name: 'منصة علاء الدين', hero_pill_left: 'طريقك للقمة', hero_pill_right_title: 'أفضل المعلمين', hero_pill_right_sub: 'شرح احترافي بجد', hero_quality: 'شرح ممتاز', success_student: 'الطالب المتفوق', private_lesson_title: 'حصة خصوصي', private_lesson_sub: 'انت دلوقتي VIP اسأل براحتك خالص', order_lesson: 'اطلب حصتك', live_students: 'الطلبة', live_teacher: 'المدرس', live_title: 'شرح مباشر مع نخبة من المدرسين', live_sub: 'شارك مع مدرسك انت وصحابك' } }
};

window.getDialect = function (key, code) { return (RATES[code] && RATES[code].dialect[key]) ? RATES[code].dialect[key] : (RATES['EG'].dialect[key] || ''); };

window.forceFakeData = function () {
    let codes = JSON.parse(localStorage.getItem('spedia_codes') || '[]');
    let needUpdateCodes = false;
    if (!codes.find(c => c.code === '1234')) { codes.push({ code: '1234', isUsed: true }); needUpdateCodes = true; }
    if (needUpdateCodes) localStorage.setItem('spedia_codes', JSON.stringify(codes));

    let users = JSON.parse(localStorage.getItem('spedia_users') || '[]');
    let needUpdateUsers = false;
    if (!users.find(u => u.code === '1234')) { users.push({ code: '1234', name: 'أحمد محمود', phone: '01012345678', grade: '10', role: 'student' }); needUpdateUsers = true; }
    if (needUpdateUsers) localStorage.setItem('spedia_users', JSON.stringify(users));

    let content = JSON.parse(localStorage.getItem('spedia_content') || '[]');
    let fakeBooksAndCourses = [
        { id: 101, type: 'book', grade: '10', title: 'كتاب الرياضيات - متقدم', priceBase: 120, image: 'https://cdni.iconscout.com/illustration/premium/thumb/book-4113220-3406254.png' },
        { id: 102, type: 'course', grade: '10', title: 'الكيمياء الشامل الممتع', priceBase: 500, image: 'https://cdni.iconscout.com/illustration/premium/thumb/online-learning-3462295-2895977.png' },
        { id: 103, type: 'book', grade: '11', title: 'مذكرة الفيزياء الذهبية', priceBase: 150, image: 'https://cdni.iconscout.com/illustration/premium/thumb/book-4113220-3406254.png' },
        { id: 104, type: 'course', grade: '11', title: 'دورة القدرات كمي ولفظي', priceBase: 800, image: 'https://cdni.iconscout.com/illustration/premium/thumb/online-education-3414902-2868846.png' },
        { id: 105, type: 'course', grade: '12', title: 'المراجعة النهائية', priceBase: 650, image: 'https://cdni.iconscout.com/illustration/premium/thumb/online-learning-3462291-2895973.png' },
        { id: 106, type: 'book', grade: '1', title: 'تأسيس القراءة والكتابة', priceBase: 90, image: 'https://cdni.iconscout.com/illustration/premium/thumb/book-4113220-3406254.png' },
        { id: 107, type: 'course', grade: '7', title: 'العلوم العامة المكثفة', priceBase: 300, image: 'https://cdni.iconscout.com/illustration/premium/thumb/online-education-3414902-2868846.png' }
    ];
    let needUpdateContent = false;
    fakeBooksAndCourses.forEach(fc => { if (!content.find(c => c.id === fc.id)) { content.push(fc); needUpdateContent = true; } });
    if (needUpdateContent) localStorage.setItem('spedia_content', JSON.stringify(content));

    let exams = JSON.parse(localStorage.getItem('spedia_exams') || '[]');
    if (exams.length > 0 && !exams[0].questionsList) exams = [];
    if (exams.length === 0) {
        exams.push({
            id: 201, grade: '10', title: 'امتحان تجريبي شامل (للتقييم)', durationMinutes: 60, type: 'exam', typeName: 'امتحان نهائي',
            questionsList: [
                { type: 'mcq', text: 'ما هي أهمية بناء بنية تحتية قوية للبرمجيات؟', options: ['تسهيل التوسع مستقبلاً', 'زيادة الألوان بالموقع', 'تقليل سرعة النت', 'لا شيء مما سبق'], answer: 'تسهيل التوسع مستقبلاً', correctIndex: 0 },
                { type: 'tf', text: 'الجافاسكريبت هي لغة برمجة تعمل على الخوادم والمتصفحات معاً.', answer: 'true' },
                { type: 'essay', text: 'اشرح باختصار كيف تعمل أنظمة إدارة قواعد البيانات العلائقية.' }
            ]
        });
        exams.push({ id: 202, grade: '11', title: 'اختبار قصير - الوحدة الأولى', durationMinutes: 20, type: 'quiz', typeName: 'اختبار قصير', questionsList: [{ type: 'tf', text: 'الأرض مسطحة.', answer: 'false' }] });
        exams.push({ id: 203, grade: '10', title: 'تسميع فيزياء - قوانين نيوتن', durationMinutes: 120, type: 'homework', typeName: 'تسميع', questionsList: [{ type: 'essay', text: 'اكتب نص قانون نيوتن الثالث.' }] });
        localStorage.setItem('spedia_exams', JSON.stringify(exams));
    }
};



window.injectGlobalAnimations = function () {
    const icons = ['fas fa-book-open', 'fas fa-graduation-cap', 'fas fa-flask', 'fas fa-atom', 'fas fa-microscope', 'fas fa-calculator', 'fas fa-square-root-alt', 'fas fa-globe-americas', 'fas fa-pencil-ruler', 'fas fa-dna', 'far fa-lightbulb'];
    const colors = ['rgba(18, 184, 197, 0.6)', 'rgba(230, 126, 34, 0.5)', 'rgba(232, 28, 255, 0.5)', 'rgba(19, 38, 68, 0.4)'];

    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes gentleFloat {
            0% { transform: translateY(0) scale(0.9) rotate(0deg); opacity: 0.15; }
            50% { transform: translateY(-30px) scale(1.05) rotate(10deg); opacity: 0.3; filter: drop-shadow(0 5px 10px rgba(0,0,0,0.05)); }
            100% { transform: translateY(0) scale(0.9) rotate(0deg); opacity: 0.15; }
        }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
        let maxH = window.innerHeight;
        for (let i = 0; i < 12; i++) {
            let el = document.createElement('i');
            el.className = icons[Math.floor(Math.random() * icons.length)];
            let size = Math.random() * 30 + 20;
            let color = colors[Math.floor(Math.random() * colors.length)];
            el.style.cssText = `
                position: fixed;
                top: ${Math.random() * 80 + 10}vh;
                left: ${Math.random() * 90 + 5}vw;
                font-size: ${size}px;
                color: ${color};
                z-index: -1;
                pointer-events: none;
                animation: gentleFloat ${Math.random() * 5 + 5}s ease-in-out infinite;
                filter: blur(0.5px);
            `;
            document.body.appendChild(el);
        }
    }, 1500);
};

window.injectBookTransition = function () {
    let loader = document.createElement('div');
    loader.id = 'book-transition';
    loader.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        z-index: 999999; display: flex; justify-content: center; align-items: center;
        background-color: transparent; pointer-events: none; transition: 0.5s;
    `;
    loader.innerHTML = `
        <div style="position:absolute; top:0; left:0; width:50%; height:100%; background:var(--primary-color); transform-origin: left; transition: transform 0.8s cubic-bezier(0.77, 0, 0.175, 1);" class="book-left"></div>
        <div style="position:absolute; top:0; right:0; width:50%; height:100%; background:var(--primary-color); transform-origin: right; transition: transform 0.8s cubic-bezier(0.77, 0, 0.175, 1);" class="book-right"></div>
        <div style="position:absolute; font-family:'Tajawal'; color:#fff; font-size:40px; font-weight:900; z-index:2; transition: opacity 0.5s;" class="book-logo">علاء الدين</div>
    `;
    document.body.appendChild(loader);

    setTimeout(() => {
        document.querySelector('.book-left').style.transform = 'perspective(1500px) rotateY(-90deg)';
        document.querySelector('.book-right').style.transform = 'perspective(1500px) rotateY(90deg)';
        document.querySelector('.book-logo').style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 800);
    }, 100);

    document.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', function (e) {
            let target = this.getAttribute('href');
            let isBlank = this.getAttribute('target') === '_blank';
            if (target && !target.startsWith('#') && !target.startsWith('javascript') && !isBlank) {
                e.preventDefault();
                loader.style.display = 'flex';
                document.querySelector('.book-left').style.transform = 'perspective(1500px) rotateY(0deg)';
                document.querySelector('.book-right').style.transform = 'perspective(1500px) rotateY(0deg)';
                document.querySelector('.book-logo').style.opacity = '1';
                setTimeout(() => window.location.href = target, 800);
            }
        });
    });
};

window.injectCartModal = function () {
    if (!document.getElementById('cart-modal')) {
        let modal = document.createElement('div');
        modal.id = 'cart-modal';
        modal.style.cssText = 'display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:100000; justify-content:center; align-items:center; backdrop-filter:blur(5px);';
        modal.innerHTML = `
            <div style="background:#fff; border-radius:20px; padding:30px; width:90%; max-width:500px; box-shadow:0 20px 50px rgba(0,0,0,0.2);">
                <h3 style="font-size:24px; color:var(--primary-color); margin-bottom:20px; text-align:center;"><i class="fas fa-shopping-cart"></i> سلة المشتريات</h3>
                <ul id="cart-items-list" style="list-style:none; padding:0; margin-bottom:20px; font-weight:bold; color:#121e33;"></ul>
                <form id="cart-form" onsubmit="window.submitCartOrder(event)">
                    <div style="margin-bottom:15px;">
                        <input id="cart-name" type="text" placeholder="الاسم كامل" required style="width:100%; padding:10px; border:1px solid #ccc; border-radius:10px;">
                    </div>
                    <div style="margin-bottom:15px;">
                        <input id="cart-code" type="text" placeholder="الكود (إن وجد)" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:10px;">
                    </div>
                    <div style="margin-bottom:15px;">
                        <select id="cart-country" required style="width:100%; padding:10px; border:1px solid #ccc; border-radius:10px;">
                            <option value="">اختر الدولة</option>
                            <option value="مصر" selected>مصر</option>
                        </select>
                    </div>
                    <div style="margin-bottom:15px;">
                        <select id="cart-payment" required style="width:100%; padding:10px; border:1px solid #ccc; border-radius:10px;">
                            <option value="">طريقة الدفع</option>
                            <option value="تحويل بنكي">تحويل بنكي</option>
                            <option value="دفع إلكتروني">دفع إلكتروني</option>
                            <option value="نقدي">نقدي (عند التوصيل)</option>
                        </select>
                    </div>
                    <div style="margin-bottom:15px;">
                        <input id="cart-phone" type="text" placeholder="رقم الهاتف للتواصل (واتساب)" required style="width:100%; padding:10px; border:1px solid #ccc; border-radius:10px;">
                    </div>
                    <div style="display:flex; gap:10px;">
                        <button type="button" class="btn-primary" style="flex:1; background:#f44336;" onclick="document.getElementById('cart-modal').style.display='none'">إلغاء</button>
                        <button type="submit" class="btn-primary" style="flex:1;">تأكيد وتواصل واتساب</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
    }
};

window.renderMegaMenu = function () {
    const grid = document.querySelector('.mega-menu-grid');
    if (!grid) return;

    let structure = GRADE_SYSTEMS;
    grid.innerHTML = structure.map(stage => `
        <div class="mega-column">
            <h4>${stage.title}</h4>
            ${stage.grades.map(g => `<a href="grade.html?g=${g.val}&name=${encodeURIComponent(g.name)}">${g.name}</a>`).join('')}
        </div>
    `).join('');
};

function injectFloatingAdmin() {
    if (document.getElementById('floating-admin-btn-static')) return; // Already in HTML
    if (!document.getElementById('floating-admin-btn')) {
        let btn = document.createElement('button');
        btn.id = 'floating-admin-btn';
        btn.innerHTML = '<i class="fas fa-user-shield"></i>';
        btn.title = "لوحة الإدارة";
        btn.style.cssText = 'position:fixed; bottom:20px; left:20px; z-index:99999; background:linear-gradient(135deg, #121e33, #1e3c72); color:#fff; border:none; width:65px; height:65px; border-radius:50%; font-family:"Tajawal"; font-weight:800; box-shadow:0 10px 20px rgba(0,0,0,0.4); cursor:pointer; font-size:25px; transition:0.3s; display:flex; align-items:center; justify-content:center; border:2px solid rgba(255,255,255,0.2);';
        btn.onclick = () => { if (typeof promptAdmin === 'function') promptAdmin(); else if (window.promptAdmin) window.promptAdmin(); };
        btn.onmouseover = () => btn.style.transform = 'scale(1.1)';
        btn.onmouseout = () => btn.style.transform = 'scale(1)';
        document.body.appendChild(btn);
    }
}
window.openCountryModal = function (e) {
    if (e) e.preventDefault();
};

window.closeCountryModal = function () {
    const modal = document.getElementById('country-modal');
    if (modal) modal.style.display = 'none';
};

window.injectCountryModal = function () {
    if (document.getElementById('country-modal')) return;
    const modal = document.createElement('div');
    modal.id = 'country-modal';
    modal.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(18,30,51,0.95); z-index:999999; display:none; justify-content:center; align-items:center; backdrop-filter:blur(15px); transition:0.3s;';

    modal.innerHTML = `
        <div style="background:#fff; width:90%; max-width:600px; border-radius:30px; padding:40px; position:relative; box-shadow:0 30px 60px rgba(0,0,0,0.5); text-align:center;">
            <button onclick="closeCountryModal()" style="position:absolute; top:20px; right:20px; background:none; border:none; font-size:30px; cursor:pointer; color:#132644;"><i class="fas fa-times"></i></button>
            <h2 style="font-size:32px; font-weight:900; color:#132644; margin-bottom:30px;">اختر الدولة <span style="color:#12b8c5;">علاء الدين</span></h2>
            <div style="display:grid; grid-template-columns:repeat(1, 1fr); gap:20px;">
                <div onclick="selectCountry('EG')" style="cursor:pointer; padding:20px; border:2px solid #f0f4f8; border-radius:20px; transition:0.3s;" onmouseover="this.style.borderColor='#12b8c5';this.style.background='#f0fcfd';" onmouseout="this.style.borderColor='#f0f4f8';this.style.background='#fff';">
                    <img src="https://flagcdn.com/eg.svg" style="width:70px; height:70px; border-radius:50%; object-fit:cover; margin-bottom:10px; border:3px solid #eee;">
                    <div style="font-size:20px; font-weight:800; color:#132644;">مصر</div>
                </div>
            </div>
        </div>
    `;
    modal.onclick = (e) => { if (e.target === modal) closeCountryModal(); };
    document.body.appendChild(modal);
};

window.selectCountry = function (code) {
    localStorage.setItem('spedia_country', code);
    window.location.reload();
};

window.injectFloatingAdmin = injectFloatingAdmin;



window.attachGlobalEvents = function () {
    const btnDiscover = document.querySelector('.btn-rocket');
    if (btnDiscover) {
        btnDiscover.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'explore.html';
        });
    }
    const scrollBtn = document.querySelector('.scroll-top-btn');
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) scrollBtn.classList.add('visible');
            else scrollBtn.classList.remove('visible');
        });
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
};

window.applyCountryRules = function () {
    const cCode = 'EG';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        let text = window.getDialect(key, cCode);
        if (text) el.innerHTML = text;
    });
};

window.renderPrice = function (priceBase) {
    const cCode = localStorage.getItem('spedia_country') || 'EG';
    const info = RATES[cCode] || RATES['EG'];
    const converted = (priceBase * info.rate).toFixed(2);
    let txt = converted.endsWith('.00') ? converted.slice(0, -3) : converted;
    return `${txt} ${info.cur}`;
};

window.renderCurrentPage = async function () {
    const path = window.location.pathname;

    if (path.includes('grade.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const g = urlParams.get('g') || 10;
        const name = urlParams.get('name') || `الصف ${g}`;
        if (document.getElementById('grade-title')) document.getElementById('grade-title').innerText = name;

        const cCode = localStorage.getItem('spedia_country') || 'EG';
        let content = JSON.parse(localStorage.getItem('spedia_content') || '[]');
        if (window.fsData) {
            try {
                let fsContent = await window.fsData.getAllContent();
                content = [...content, ...fsContent];
            } catch (e) { console.warn(e); }
        }

        // Filter by grade
        let filteredContent = content.filter(c => c.grade == g);

        let books = filteredContent.filter(c => c.type == 'book');
        let courses = filteredContent.filter(c => c.type == 'course');

        const courseCont = document.getElementById('courses-list') || document.getElementById('courses-grid');
        const bookCont = document.getElementById('books-list') || document.getElementById('books-grid');

        if (bookCont) window.renderCards(bookCont.id, books, "أريد طلب الكتاب", window.getDialect('req', cCode) || "الطلب الآن");
        if (courseCont) window.renderCards(courseCont.id, courses, "أريد الاشتراك في", window.getDialect('req', cCode) || "الاشتراك الآن");
    }
    else if (path.includes('my-subscriptions.html')) {
        let code = localStorage.getItem('spedia_my_sub_code');
        if (!code) {
            alert('يرجى الدخول بكود اشتراكك (من خلال رز الكورسات بالأعلى).');
            window.location.href = 'index.html';
            return;
        }

        let content = JSON.parse(localStorage.getItem('spedia_content') || '[]');
        if (window.fsData) {
            try {
                let fsContent = await window.fsData.getAllContent();
                content = [...content, ...fsContent];
            } catch (e) { console.warn(e); }
        }

        let subCodesList = [];
        if (window.fsData && window.fsData.getSubscriptionsByCode) {
            try {
                subCodesList = await window.fsData.getSubscriptionsByCode(code);
            } catch (e) { console.warn(e); }
        } else {
            let subs = JSON.parse(localStorage.getItem('spedia_sub_codes') || '[]');
            subCodesList = subs.filter(s => s.code === code);
        }

        let subscribedTitles = subCodesList.map(s => s.title);
        let unlockedLocal = JSON.parse(localStorage.getItem('spedia_unlocked') || '[]');
        let allowedTitles = [...new Set([...subscribedTitles, ...unlockedLocal])];
        let filteredContent = content.filter(c => allowedTitles.includes(c.title));

        let books = filteredContent.filter(c => c.type == 'book');
        let courses = filteredContent.filter(c => c.type == 'course');

        const courseCont = document.getElementById('courses-grid');
        const bookCont = document.getElementById('books-grid');

        if (bookCont) window.renderCards(bookCont.id, books, "", "إدخال كود القفل السري", true);
        if (courseCont) window.renderCards(courseCont.id, courses, "", "إدخال كود القفل السري", true);
    }
    else if (path.includes('dashboard.html')) {
        let user = JSON.parse(localStorage.getItem('spedia_currentUser'));
        if (!user) { window.location.href = 'login.html'; return; }

        const elName = document.getElementById('dash-name');
        if (elName) elName.innerText = user.name;

        const elGrade = document.getElementById('dash-grade');
        if (elGrade) elGrade.innerText = `طالب مسجل كود: ${user.code}`;

        await window.loadStudentData(user);
    }
    else if (path.includes('admin.html')) {
        if (sessionStorage.getItem('isAdmin') !== 'yes') {
            window.location.href = 'index.html';
        }
    }

    // Auto-populate stage dropdowns since we removed country
    ['ct-stage', 'ex-stage', 'lnk-stage', 'af-stage', 'reg-stage'].forEach(id => {
        if (document.getElementById(id)) {
            window.updateCountryStages(null, id, null);
        }
    });

    // Observer Details
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('animated');
        });
    });
    document.querySelectorAll('.animate-on-scroll, .subject-card').forEach(el => observer.observe(el));
};

window.formatPdfUrl = function (url) {
    if (!url || typeof url !== 'string' || url === '#') return '#';
    let clean = url.trim();

    // Use PDF_Viewer.html to bypass Cloudinary's native 401 blocking
    if (clean.toLowerCase().includes('.pdf') && clean.includes('cloudinary.com')) {
        return 'pdf_viewer.html?file=' + encodeURIComponent(clean);
    }

    if (clean.includes('drive.google.com') && clean.match(/\/document\/d\/([a-zA-Z0-9_-]+)/)) {
        let match = clean.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
        return `https://docs.google.com/document/d/${match[1]}/preview`;
    }
    if (clean.includes('drive.google.com') && clean.includes('/d/')) {
        let match = clean.match(/\/d\/([a-zA-Z0-9_-]+)/);
        if (match && match[1]) return `https://drive.google.com/file/d/${match[1]}/preview`;
    } else if (clean.includes('drive.google.com')) {
        clean = clean.replace('/view', '/preview');
    }
    if (!clean.startsWith('http') && !clean.startsWith('//')) clean = 'https://' + clean;
    if (!clean.includes('drive.google.com') && !clean.includes('#toolbar=0') && !clean.includes('docs.google.com')) {
        clean += '#toolbar=0';
    }
    return clean;
};

window.renderCards = function (containerId, items, whatsappPrefix, btnText, isMySubscriptions = false) {
    let cont = document.getElementById(containerId);
    if (!cont) return;
    cont.innerHTML = '';
    if (items.length === 0) {
        cont.innerHTML = '<p style="text-align:center;width:100%;color:#888;font-weight:bold;padding:40px;">لا يوجد محتوى. الإدارة ستضيفه قريباً.</p>';
        return;
    }
    items.forEach(item => {
        let div = document.createElement('div');
        div.className = 'subject-card animate-on-scroll';

        let btnHtml = '';
        let unlocked = JSON.parse(localStorage.getItem('spedia_unlocked') || '[]');
        let isUnlocked = true; // تم إزالة قفل الكود وأصبحت الكورسات والمذكرات متاحة للفتح مباشرة

        if (isUnlocked) {
            if (item.type === 'course') {
                let ytLink = item.videoUrl ? item.videoUrl : (item.youtubeId ? `https://www.youtube.com/watch?v=${item.youtubeId}` : '#');
                btnHtml = `<button onclick="window.open('${ytLink}', '_blank')" class="btn-primary w-100" style="width:100%; padding:15px; border-radius:12px; font-size:18px; background:linear-gradient(135deg, #4caf50, #2e7d32);"><i class="fas fa-play-circle" style="font-size:24px;"></i> شاهد الفيديو الآن </button>`;
            } else {
                let pdfLink = window.formatPdfUrl(item.pdfUrl);

                btnHtml = `<div style="display:flex; gap:10px; width:100%;">
                    <a href="${pdfLink}" target="_blank" rel="noopener noreferrer" class="btn-primary w-100" style="text-align:center; padding:15px; border-radius:12px; font-size:18px; background:linear-gradient(135deg, #4caf50, #2e7d32); text-decoration:none;"><i class="fas fa-book-open"></i> تصفح المذكرة </a>
                </div>`;
            }
        } else {
            if (isMySubscriptions) {
                btnHtml = `<div style="display:flex; flex-direction:column; gap:10px; width:100%;">
                    <button onclick="window.unlockCourse('${item.title}', '${item.courseCode || ''}')" class="btn-primary w-100" style="width:100%; padding:15px; border-radius:12px; font-size:16px; background:linear-gradient(135deg, #f44336, #e53935);"><i class="fas fa-lock"></i> إدخال كود القفل من الإدارة</button>
                    <a href="#" onclick="window.sendWhatsApp('أريد طلب كود فتح المحتوى لـ: ${item.title}'); return false;" style="display:block; text-align:center; color:#f44336; font-size:15px; font-weight:800; text-decoration:underline;">طلب كود فتح المحتوى</a>
                </div>`;
            } else {
                let cartAction = `window.initiatePurchase('${item.title}', '${window.renderPrice(item.priceBase)}', '${item.type === 'course' ? 'كورس' : 'كتاب'}')`;
                let unlockBtn = item.courseCode ? `<button onclick="window.unlockCourse('${item.title}', '${item.courseCode}')" class="btn-primary" style="flex:1; padding:15px; border-radius:12px; font-size:16px; background:linear-gradient(135deg, #FF9800, #F57C00);"><i class="fas fa-key"></i> لدي كود</button>` : '';
                btnHtml = `<div style="display:flex; gap:5px; width:100%;">
                    <button onclick="${cartAction}" class="btn-primary w-100" style="flex:2; padding:15px; border-radius:12px; font-size:16px;"><i class="fas fa-shopping-cart"></i> ${btnText}</button>
                    ${unlockBtn}
                </div>`;
            }
        }

        let imgStyle = item.type === 'course'
            ? 'object-fit:cover; width:100%; height:100%; position:absolute; top:0; left:0;'
            : 'object-fit:contain; height:80%; position:absolute; top:10%; left:0; right:0; margin:auto; filter:drop-shadow(0 15px 15px rgba(0,0,0,0.15));';
        let ytOverlay = item.type === 'course'
            ? '<div style="position:absolute; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.4); display:flex; justify-content:center; align-items:center; pointer-events:none;"><i class="fab fa-youtube" style="color:red; font-size:60px; filter:drop-shadow(0 5px 10px rgba(0,0,0,0.5));"></i></div>'
            : '';

        div.innerHTML = `
            <div class="subject-cover" style="background:linear-gradient(135deg, #e8fbff, #f4f7fa); height:180px; position:relative; overflow:hidden;">
                <img src="${item.image}" style="${imgStyle} transition:0.3s;" class="hover-scale">
                ${ytOverlay}
            </div>
            <div class="subject-body" style="text-align:center; padding:25px;">
                <h3 style="font-size:20px; font-weight:800; color:var(--text-dark); margin-bottom:10px;">${item.title}</h3>
                <h4 class="highlight mt-10" style="font-size:26px; font-weight:900; margin-bottom:20px;">${window.renderPrice(item.priceBase)}</h4>
                ${btnHtml}
            </div>
        `;
        cont.appendChild(div);
    });
};

window.sendWhatsApp = function (msg) {
    let finalMsg = "أهلاً بك في منصة علاء الدين التعليمية.\n\n" + msg;
    window.open(`${WA_LINK}?text=${encodeURIComponent(finalMsg)}`, '_blank');
};

function openCart(e) {
    if (e) e.preventDefault();
    let cart = JSON.parse(localStorage.getItem('spedia_cart') || '[]');
    if (cart.length === 0) {
        alert("سلة المشتريات فارغة. اختر الكورس أو الكتاب أولاً.");
        return;
    }
    document.getElementById('cart-modal').style.display = 'flex';
    document.getElementById('cart-items-list').innerHTML = cart.map(c => `<li>${c.title} - ${c.price}</li>`).join('');
}
window.openCart = openCart;

window.initiatePurchase = function (title, price, typeText) {
    if (!document.getElementById('sub-code-modal')) {
        let modal = document.createElement('div');
        modal.id = 'sub-code-modal';
        modal.style.cssText = 'display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.7); z-index:100005; justify-content:center; align-items:center; backdrop-filter:blur(5px);';
        modal.innerHTML = `
            <div style="background:#fff; border-radius:20px; padding:30px; width:90%; max-width:500px; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.2);">
                <h3 style="margin-bottom:20px; color:#1e3c72;">كود الاشتراك</h3>
                <p style="margin-bottom:20px; color:#555;">أدخل كودك المكون من 4 أرقام إذا كنت مسجلاً من قبل لإضافة المحتوى إلى حسابك.</p>
                <input type="text" id="sub-exist-code" placeholder="مثال: 1234" maxlength="4" style="width:100%; padding:15px; margin-bottom:15px; font-size:20px; text-align:center; border:2px solid #ccc; border-radius:10px;">
                <button id="btn-sub-continue" class="btn-primary w-100" style="margin-bottom:20px;">متابعة الشراء بهذا الكود</button>
                <hr style="border:none; border-top:1px solid #eee; margin:20px 0;">
                <p style="margin-bottom:15px; color:#555;font-weight:bold;">مستخدم جديد؟ قم بإنشاء كود مكون من 4 أرقام</p>
                <button id="btn-sub-generate" class="btn-primary w-100" style="background:linear-gradient(135deg, #FF9800, #F57C00);">توليد كود تلقائي ومتابعة</button>
                <button onclick="document.getElementById('sub-code-modal').style.display='none'" class="btn-secondary w-100 mt-10" style="background:none; color:#888; border:none; margin-top:15px;">إلغاء</button>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById('btn-sub-continue').onclick = () => {
            let code = document.getElementById('sub-exist-code').value.trim();
            if (code.length < 4) return alert('الرجاء إدخال كود صحيح من 4 أرقام');
            window.continuePurchaseWithCode(code);
        };
        document.getElementById('btn-sub-generate').onclick = () => {
            let code = Math.floor(1000 + Math.random() * 9000).toString();
            alert("تم توليد الكود الخاص بك: " + code + "\\nيرجى حفظه للدخول به لاحقاً.");
            window.continuePurchaseWithCode(code);
        };
    }
    document.getElementById('sub-code-modal').dataset.title = title;
    document.getElementById('sub-code-modal').dataset.price = price;
    document.getElementById('sub-code-modal').dataset.type = typeText;
    document.getElementById('sub-exist-code').value = localStorage.getItem('spedia_my_sub_code') || '';
    document.getElementById('sub-code-modal').style.display = 'flex';
};

window.continuePurchaseWithCode = async function (code) {
    let modal = document.getElementById('sub-code-modal');
    modal.style.display = 'none';
    let title = modal.dataset.title;
    let price = modal.dataset.price;
    let typeText = modal.dataset.type;

    localStorage.setItem('spedia_my_sub_code', code);

    let subItem = { code: code, title: title, type: typeText === 'كورس' ? 'course' : 'book', date: new Date().toLocaleDateString('ar-EG') };

    let fbSuccess = false;
    if (window.fsData && window.fsData.addSubscriptionCode) {
        try {
            await window.fsData.addSubscriptionCode(subItem);
            fbSuccess = true;
        } catch (e) {
            console.warn("Saving subscription to Firebase failed. Falling back to local storage.", e);
        }
    }

    if (!fbSuccess) {
        let subs = JSON.parse(localStorage.getItem('spedia_sub_codes') || '[]');
        if (!subs.some(s => s.code === code && s.title === title)) {
            subs.push(subItem);
        }
        localStorage.setItem('spedia_sub_codes', JSON.stringify(subs));
    }

    window.addToCart(title, price, typeText, code);
};

window.addToCart = function (title, price, typeText, code = '') {
    let cart = JSON.parse(localStorage.getItem('spedia_cart') || '[]');
    cart.push({ title: title, price: price, type: typeText, code: code });
    localStorage.setItem('spedia_cart', JSON.stringify(cart));
    alert("تم الإضافة إلى السلة! ومحتوياتك الآن مرتبطة بالكود: " + code);
    if (window.renderCards) window.location.reload();
};

window.handleLogin = async function (e) {
    if (e) e.preventDefault();
    let code = document.getElementById('code-input').value.trim().toUpperCase();
    if (!code) return alert("الرجاء إدخال كود الاشتراك");

    let allUsers = [];
    if (window.fsData && window.fsData.getAllUsers) {
        try { allUsers = await window.fsData.getAllUsers(); } catch (e) { }
    }
    // Fallback to local
    if (!allUsers || allUsers.length === 0) {
        allUsers = JSON.parse(localStorage.getItem('spedia_users') || '[]');
    }

    let user = allUsers.find(u => u.code === code);
    if (!user) {
        let allCodes = [];
        if (window.fsData && window.fsData.getAllCodes) {
            try { allCodes = await window.fsData.getAllCodes(); } catch (e) { }
        }
        if (!allCodes || allCodes.length === 0) {
            allCodes = JSON.parse(localStorage.getItem('spedia_codes') || '[]');
        }

        let codeObj = allCodes.find(c => c.code === code);
        if (codeObj) {
            if (codeObj.isUsed) {
                alert("للأسف، الكود مستخدم بالفعل وبيانات الحساب غير موجودة.");
            } else {
                document.getElementById('register-modal').style.display = 'flex';
                document.getElementById('register-modal').dataset.code = code;
                if (codeObj.fsId) {
                    document.getElementById('register-modal').dataset.fsId = codeObj.fsId;
                }
            }
        } else {
            alert("كود الاشتراك غير صحيح أو غير مفعل. يرجى التواصل مع الإدارة.");
        }
        return;
    }

    localStorage.setItem('spedia_currentUser', JSON.stringify(user));
    window.location.href = 'dashboard.html';
};

window.requestCode = function () {
    let msg = "أريد طلب كود اشتراك جديد لمنصة علاء الدين التعليمية";
    window.open(`${WA_LINK}?text=${encodeURIComponent(msg)}`, '_blank');
};

window.finishRegister = async function (e) {
    if (e) e.preventDefault();
    let code = document.getElementById('register-modal').dataset.code;
    let name = document.getElementById('reg-name').value;
    let phone = document.getElementById('reg-phone').value;
    let grade = document.getElementById('reg-grade').value;

    if (!code || !name || !phone || !grade) return alert("الرجاء إكمال كافة البيانات");

    let newUser = { code, name, phone, grade, id: Date.now(), role: 'student' };

    if (window.fsData && window.fsData.addUser) {
        try {
            await window.fsData.addUser(newUser);
        } catch (e) { }
    }

    // Mark code as used in Firebase
    if (window.fsData && window.fsData.updateCode) {
        let fsId = document.getElementById('register-modal').dataset.fsId;
        if (fsId) {
            try { await window.fsData.updateCode(fsId, { isUsed: true }); } catch (er) { }
        } else {
            try {
                let allC = await window.fsData.getAllCodes();
                let cObj = allC.find(c => c.code === code);
                if (cObj && cObj.fsId) await window.fsData.updateCode(cObj.fsId, { isUsed: true });
            } catch (er) { }
        }
    }

    // Always fallback to LocalStorage for offline usability
    let users = JSON.parse(localStorage.getItem('spedia_users') || '[]');
    users.push(newUser);
    localStorage.setItem('spedia_users', JSON.stringify(users));

    let codes = JSON.parse(localStorage.getItem('spedia_codes') || '[]');
    let cIndex = codes.findIndex(c => c.code === code);
    if (cIndex > -1) {
        codes[cIndex].isUsed = true;
        localStorage.setItem('spedia_codes', JSON.stringify(codes));
    }

    localStorage.setItem('spedia_currentUser', JSON.stringify(newUser));
    alert("تم التسجيل بنجاح!");
    window.location.href = 'dashboard.html';
};

window.closeRegisterModal = function () {
    if (document.getElementById('register-modal')) document.getElementById('register-modal').style.display = 'none';
};

window.submitCartOrder = function (e) {
    e.preventDefault();
    let cart = JSON.parse(localStorage.getItem('spedia_cart') || '[]');
    let name = document.getElementById('cart-name').value;
    let code = document.getElementById('cart-code').value;
    let payment = document.getElementById('cart-payment').value;
    let phone = document.getElementById('cart-phone').value;

    let itemsStr = cart.map(c => c.title).join(' , ');
    let msg = `طلب جديد:\nالاسم: ${name}\nالكود: ${code || 'لا يوجد'}\nطريقة الدفع: ${payment}\nللتواصل: ${phone}\nالمطلوب: ${itemsStr}`;

    localStorage.removeItem('spedia_cart');
    document.getElementById('cart-modal').style.display = 'none';
    window.sendWhatsApp(msg);
}

window.openMySubscriptions = async function () {
    if (!document.getElementById('my-subs-login-modal')) {
        let modal = document.createElement('div');
        modal.id = 'my-subs-login-modal';
        modal.style.cssText = 'display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.7); z-index:100005; justify-content:center; align-items:center; backdrop-filter:blur(5px);';
        modal.innerHTML = `
            <div style="background:#fff; border-radius:20px; padding:30px; width:90%; max-width:500px; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.2);">
                <h3 style="margin-bottom:20px; color:#1e3c72;"><i class="fas fa-book-reader"></i> كورساتي وكتبي</h3>
                <p style="margin-bottom:20px; color:#555;">الرجاء إدخال كود الاشتراك الخاص بك (4 أرقام) للوصول إلى محتوياتك المسجلة.</p>
                <input type="text" id="my-subs-code-input" placeholder="أدخل الكود... مثال: 1234" maxlength="4" style="width:100%; padding:15px; margin-bottom:15px; font-size:20px; text-align:center; border:2px solid #ccc; border-radius:10px;">
                <button id="btn-my-subs-login" class="btn-primary w-100" style="margin-bottom:15px; background:linear-gradient(135deg, #12b8c5, #1e3c72);">دخول للمحتوى</button>
                <a href="#" onclick="window.sendWhatsApp('أهلاً، نسيت كود الاشتراك الخاص بي لمنصة علاء الدين، هل يمكنكم مساعدتي؟'); return false;" style="color:#f44336; font-weight:bold; text-decoration:underline;">هل نسيت الكود؟</a>
                <button onclick="document.getElementById('my-subs-login-modal').style.display='none'" class="btn-secondary w-100" style="background:none; color:#888; border:none; margin-top:20px;">إلغاء</button>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById('btn-my-subs-login').onclick = async () => {
            let code = document.getElementById('my-subs-code-input').value.trim();
            if (code.length < 4) return alert('الرجاء إدخال كود صحيح من 4 أرقام');

            let btn = document.getElementById('btn-my-subs-login');
            btn.innerText = 'جاري التحقق...';

            let subCodes = [];
            let fbSuccess = false;
            if (window.fsData && window.fsData.getSubscriptionsByCode) {
                try {
                    subCodes = await window.fsData.getSubscriptionsByCode(code);
                    fbSuccess = true;
                } catch (e) { console.warn("Firebase fetch failed, fallback to local:", e); }
            }
            if (!fbSuccess) {
                let subs = JSON.parse(localStorage.getItem('spedia_sub_codes') || '[]');
                subCodes = subs.filter(s => s.code === code);
            }

            btn.innerText = 'دخول للمحتوى';

            if (subCodes.length === 0) {
                alert("لا يوجد محتوى مرتبط بهذا الكود حالياً.");
                return;
            }

            localStorage.setItem('spedia_my_sub_code', code);

            document.getElementById('my-subs-login-modal').style.display = 'none';

            // Redirect to the dedicated subscripton page
            window.location.href = "my-subscriptions.html";
        };
    }
    document.getElementById('my-subs-code-input').value = localStorage.getItem('spedia_my_sub_code') || '';
    document.getElementById('my-subs-login-modal').style.display = 'flex';
};

window.injectMySubscriptionsBtn = function () {
    let navActions = document.querySelector('.nav-actions');
    if (navActions && !document.getElementById('my-subs-btn')) {
        let btn = document.createElement('a');
        btn.id = 'my-subs-btn';
        btn.href = '#';
        btn.onclick = (e) => { e.preventDefault(); window.openMySubscriptions(); };
        btn.style.cssText = 'padding:10px 15px; font-size:14px; border-radius:20px; background:#fff; color:#FF9800; border:2px solid #FF9800; font-weight:800; text-decoration:none; display:flex; align-items:center; gap:5px; box-shadow:0 4px 10px rgba(0,0,0,0.05); transition:0.3s;';
        btn.innerHTML = '<i class="fas fa-book-reader"></i> <span data-i18n="my_subs">كورساتي وكتبي</span>';

        let cart = document.querySelector('.cart-icon');
        if (cart) navActions.insertBefore(btn, cart);
    }
};

window.submitExam = async function (title) {
    let user = JSON.parse(localStorage.getItem('spedia_currentUser'));
    if (!user) return alert("الرجاء تسجيل الدخول أولاً");

    let allExams = [];
    if (window.fsData && window.fsData.getAllExams) {
        try { allExams = await window.fsData.getAllExams(); }
        catch (e) { console.warn("Failed fetching exams", e); }
    }
    let localExamsList = JSON.parse(localStorage.getItem('spedia_exams') || '[]');
    localExamsList.forEach(le => {
        if (!allExams.find(fe => (fe.id && le.id && String(fe.id) === String(le.id)) || fe.title === le.title)) {
            allExams.push(le);
        }
    });
    if (allExams.length) {
        localStorage.setItem('spedia_exams', JSON.stringify(allExams));
    }

    let currentExam = allExams.find(ex => ex.title === title);

    // Fallback if exam object not found
    if (!currentExam) {
        currentExam = { questionsList: [], durationMinutes: 15 };
    }

    let modal = document.getElementById('quiz-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'quiz-modal';
        modal.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); z-index:100000; display:flex; justify-content:center; align-items:center; backdrop-filter:blur(10px); opacity:0; transition:0.3s; pointer-events:none;';
        document.body.appendChild(modal);
    }

    let questionsHtml = '';

    if (currentExam.questionsList && currentExam.questionsList.length > 0) {
        questionsHtml = currentExam.questionsList.map((q, idx) => {
            let innerHtml = '';

            if (typeof q === 'string') {
                // Backward compatibility for old exams
                innerHtml = `
                    <div style="display:flex; flex-direction:column; gap:12px;">
                        <textarea rows="3" placeholder="اكتب إجابتك..." style="width:100%; padding:15px; border-radius:10px; border:1px solid #ccc; font-family:'Tajawal'; resize:vertical; outline:none; font-size:16px;"></textarea>
                    </div>
                `;
                return `
                <div class="question-block" style="background:#fff; padding:25px; border-radius:15px; margin-bottom:20px; box-shadow:0 5px 15px rgba(0,0,0,0.05);">
                    <h3 style="font-size:20px; color:#132644; margin-bottom:20px; font-weight:800;">${idx + 1}. ${q}</h3>
                    ${innerHtml}
                </div>`;
            }

            if (q.type === 'mcq') {
                let optionsHtml = '';
                let shuffledOpts = [...q.options].sort(() => Math.random() - 0.5);
                shuffledOpts.forEach((opt) => {
                    let safeOpt = String(opt).replace(/"/g, '&quot;');
                    optionsHtml += `<label class="quiz-option"><input type="radio" name="qans_${idx}" value="${safeOpt}"> <span class="custom-radio"></span> <span>${opt}</span></label>`;
                });
                innerHtml = `<div style="display:flex; flex-direction:column; gap:12px;">${optionsHtml}</div>`;
            } else if (q.type === 'tf') {
                innerHtml = `
                    <div style="display:flex; flex-direction:column; gap:12px;">
                        <label class="quiz-option"><input type="radio" name="qans_${idx}" value="true"> <span class="custom-radio"></span> العبارة صحيحة</label>
                        <label class="quiz-option"><input type="radio" name="qans_${idx}" value="false"> <span class="custom-radio"></span> العبارة خاطئة</label>
                    </div>
                `;
            } else if (q.type === 'essay') {
                innerHtml = `
                    <div style="display:flex; flex-direction:column; gap:12px;">
                        <textarea id="qans_${idx}" rows="4" placeholder="اكتب إجابتك هنا بوضوح مفصل..." style="width:100%; padding:15px; border-radius:10px; border:1px solid #ccc; font-family:'Tajawal'; resize:vertical; outline:none; font-size:16px;"></textarea>
                    </div>
                `;
            }

            return `
                <div class="question-block" style="background:#fff; padding:25px; border-radius:15px; margin-bottom:20px; box-shadow:0 5px 15px rgba(0,0,0,0.05);">
                    <h3 style="font-size:20px; color:#132644; margin-bottom:20px; font-weight:800;">${idx + 1}. ${q.text}</h3>
                    ${innerHtml}
                </div>
            `;
        }).join('');
    } else {
        questionsHtml = '<p style="text-align:center; color:#888;">لم يتم إضافة أسئلة لهذا الاختبار بعد.</p>';
    }

    modal.innerHTML = `
        <div class="quiz-modal-card" style="background:#fff; width:94%; max-width:700px; border-radius:22px; overflow:hidden; box-shadow:0 25px 60px rgba(0,0,0,0.3); transform:translateY(30px); transition:0.4s; display:flex; flex-direction:column; max-height:92vh;">
            <div class="quiz-modal-header" style="background:linear-gradient(135deg, #12b8c5, #1e3c72); padding:22px 20px; text-align:center; color:#fff; position:relative;">
                <i class="fas fa-times" onclick="closeQuizSystem()" style="position:absolute; top:16px; right:16px; font-size:22px; cursor:pointer; opacity:0.85; transition:0.3s; padding:5px;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.85"></i>
                <h2 style="margin:0; font-weight:900; font-size:clamp(20px, 4.5vw, 28px); padding:0 28px;">${title}</h2>
                <div style="margin-top:8px; font-size:15px; opacity:0.95;"><i class="fas fa-clock"></i> الوقت المتبقي: <span id="quiz-timer">${currentExam.durationMinutes || 15}:00</span></div>
            </div>
            <div id="quiz-modal-body" style="padding:22px 18px; overflow-y:auto; background:#f4f7fa; flex:1;">
                ${questionsHtml}
            </div>
            <div id="quiz-modal-footer" style="padding:15px 18px; background:#fff; border-top:1px solid #eee; text-align:center;">
                <button onclick="window.finishQuiz(this.dataset.title)" data-title="${title.replace(/"/g, '&quot;')}" class="btn-primary" style="background:linear-gradient(135deg, #4caf50, #2e7d32); width:100%; max-width:100%; font-size:clamp(16px, 4vw, 20px); padding:14px; margin:0;">تسليم الإجابات وعرض النتيجة <i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;

    if (!document.getElementById('quiz-dynamic-styles')) {
        let st = document.createElement('style');
        st.id = 'quiz-dynamic-styles';
        st.innerHTML = `
            .quiz-option { display:flex; align-items:center; gap:12px; cursor:pointer; padding:13px 14px; border-radius:10px; border:1px solid #eeeeee; transition:0.3s; font-weight:600; color:#6a7c92; background:#fafafa; font-size:15px; }
            .quiz-option:hover { background:#f4f7fa; border-color:#12b8c5; }
            .quiz-option input { display:none; }
            .custom-radio { width:22px; height:22px; min-width:22px; border:2px solid #ccc; border-radius:50%; display:inline-block; position:relative; }
            .quiz-option input:checked + .custom-radio { border-color:#12b8c5; background:#12b8c5; }
            .quiz-option input:checked + .custom-radio::after { content:''; position:absolute; top:5px; left:5px; width:8px; height:8px; background:#fff; border-radius:50%; }
            .quiz-option input:checked ~ span { color:#12b8c5; font-weight:800; }
            @media (max-width: 576px) {
                .question-block { padding: 16px !important; margin-bottom: 14px !important; }
                .question-block h3 { font-size: 16px !important; margin-bottom: 14px !important; }
            }
        `;
        document.head.appendChild(st);
    }

    modal.style.display = 'flex';
    requestAnimationFrame(() => {
        modal.style.opacity = '1';
        modal.style.pointerEvents = 'auto';
        modal.firstElementChild.style.transform = 'translateY(0)';
    });
}

window.closeQuizSystem = function () {
    let modal = document.getElementById('quiz-modal');
    if (modal) {
        modal.style.opacity = '0';
        modal.style.pointerEvents = 'none';
        modal.firstElementChild.style.transform = 'translateY(30px)';
        setTimeout(() => modal.style.display = 'none', 300);
    }
}

function normalizeQuizText(str) {
    return String(str || '')
        .trim()
        .toLowerCase()
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/\s+/g, ' ');
}

window.finishQuiz = async function (title) {
    let user = JSON.parse(localStorage.getItem('spedia_currentUser'));
    if (!user) return;

    let allExams = JSON.parse(localStorage.getItem('spedia_exams') || '[]');
    if ((!allExams || !allExams.length) && window.fsData && window.fsData.getAllExams) {
        try { allExams = await window.fsData.getAllExams(); } catch (e) { }
    }
    let currentExam = allExams.find(ex => ex.title === title);
    let answers = {};
    let qList = (currentExam && currentExam.questionsList) ? currentExam.questionsList : [];

    let totalQuestions = qList.length;
    let correctCount = 0;
    let hasManualEssay = false;
    let breakdownHtml = '';

    qList.forEach((q, idx) => {
        let studentAns = '';
        if (q.type === 'essay' || typeof q === 'string') {
            let ta = document.getElementById(`qans_${idx}`);
            studentAns = ta ? ta.value.trim() : '';
        } else {
            let checked = document.querySelector(`input[name="qans_${idx}"]:checked`);
            studentAns = checked ? checked.value.trim() : '';
        }
        answers[idx] = studentAns;

        let qText = typeof q === 'string' ? q : (q.text || '');
        let correctAns = '';
        let isCorrect = false;
        let isManual = false;

        if (q.type === 'mcq') {
            correctAns = q.answer || (q.options && q.options[q.correctIndex || 0]) || '';
            isCorrect = studentAns !== '' && normalizeQuizText(studentAns) === normalizeQuizText(correctAns);
            if (isCorrect) correctCount++;
        } else if (q.type === 'tf') {
            correctAns = String(q.answer || '');
            isCorrect = studentAns !== '' && studentAns === correctAns;
            if (isCorrect) correctCount++;
        } else {
            correctAns = (typeof q === 'object' && q.answer) ? q.answer.trim() : '';
            if (correctAns !== '') {
                isCorrect = studentAns !== '' && normalizeQuizText(studentAns) === normalizeQuizText(correctAns);
                if (isCorrect) correctCount++;
            } else {
                isManual = true;
                hasManualEssay = true;
            }
        }

        let displayStudent = studentAns === 'true' ? 'صح' : (studentAns === 'false' ? 'خطأ' : (studentAns || 'لم تتم الإجابة'));
        let displayCorrect = correctAns === 'true' ? 'صح' : (correctAns === 'false' ? 'خطأ' : correctAns);

        let badgeHtml = isManual
            ? `<span style="background:#fff3e0; color:#e65100; padding:3px 10px; border-radius:8px; font-size:12px; font-weight:800;">بانتظار المراجعة</span>`
            : (isCorrect
                ? `<span style="background:#e8f5e9; color:#2e7d32; padding:3px 10px; border-radius:8px; font-size:12px; font-weight:800;"><i class="fas fa-check"></i> إجابة صحيحة</span>`
                : `<span style="background:#ffebee; color:#c62828; padding:3px 10px; border-radius:8px; font-size:12px; font-weight:800;"><i class="fas fa-times"></i> إجابة خاطئة</span>`);

        breakdownHtml += `
            <div style="background:#fff; padding:15px; border-radius:12px; margin-bottom:12px; border-right:4px solid ${isManual ? '#ff9800' : (isCorrect ? '#4caf50' : '#f44336')}; box-shadow:0 3px 10px rgba(0,0,0,0.04);">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
                    <div style="font-weight:800; color:#132644; font-size:15px;">${idx + 1}. ${qText}</div>
                    ${badgeHtml}
                </div>
                <div style="font-size:14px; color:#5a6c82; margin-bottom:4px;"><b>إجابتك:</b> <span style="color:${isManual ? '#e65100' : (isCorrect ? '#2e7d32' : '#c62828')}; font-weight:700;">${displayStudent}</span></div>
                ${(!isManual && !isCorrect && displayCorrect) ? `<div style="font-size:14px; color:#12b8c5; font-weight:800;"><b>الإجابة الصحيحة:</b> ${displayCorrect}</div>` : ''}
            </div>
        `;
    });

    let safeTotal = totalQuestions > 0 ? totalQuestions : 1;
    let gradeText = `${correctCount}/${safeTotal}`;
    let percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    let statusText = hasManualEssay ? "بانتظار مراجعة المقالي" : "تم التصحيح تلقائياً";

    let submission = {
        code: user.code,
        name: user.name,
        examTitle: title,
        date: new Date().toLocaleDateString('ar-EG'),
        status: statusText,
        grade: gradeText,
        answers: answers
    };

    if (window.fsData && window.fsData.addSubmission) {
        try { await window.fsData.addSubmission(submission); } catch (e) { }
    }

    let subs = JSON.parse(localStorage.getItem('spedia_submissions') || '[]');
    let existsIndex = subs.findIndex(s => s.code === user.code && s.examTitle === title);
    if (existsIndex >= 0) subs.splice(existsIndex, 1);
    subs.push(submission);
    localStorage.setItem('spedia_submissions', JSON.stringify(subs));

    // Save result automatically
    let newResult = {
        code: user.code,
        examTitle: title,
        grade: gradeText,
        percentage: percentage,
        date: new Date().toLocaleDateString('ar-EG')
    };
    let results = JSON.parse(localStorage.getItem('spedia_results') || '[]');
    let resIdx = results.findIndex(r => r.code === user.code && r.examTitle === title);
    if (resIdx >= 0) results[resIdx] = newResult;
    else results.push(newResult);
    localStorage.setItem('spedia_results', JSON.stringify(results));

    if (window.fsData && window.fsData.addResult) {
        try { await window.fsData.addResult(newResult); } catch (e) { }
    }

    // Show immediate auto-graded result inside the modal
    let modalBody = document.getElementById('quiz-modal-body');
    let modalFooter = document.getElementById('quiz-modal-footer');
    let statusColor = percentage >= 75 ? '#4caf50' : (percentage >= 50 ? '#ff9800' : '#f44336');
    let encouragement = percentage >= 85 ? 'أداء ممتاز! استمر في التفوق 🌟' : (percentage >= 60 ? 'أداء جيد جداً! 👏' : 'تحتاج لمزيد من المراجعة، بالتوفيق! 💪');

    if (modalBody && modalFooter) {
        modalBody.innerHTML = `
            <div style="background:#fff; padding:22px 18px; border-radius:18px; text-align:center; margin-bottom:18px; box-shadow:0 8px 25px rgba(0,0,0,0.06);">
                <div style="width:70px; height:70px; border-radius:50%; background:${statusColor}1a; color:${statusColor}; display:flex; align-items:center; justify-content:center; font-size:32px; margin:0 auto 12px;">
                    <i class="fas ${percentage >= 50 ? 'fa-trophy' : 'fa-book-open'}"></i>
                </div>
                <h3 style="margin:0 0 6px; font-size:22px; font-weight:900; color:#132644;">تم التصحيح التلقائي بنجاح!</h3>
                <p style="margin:0 0 15px; color:#5a6c82; font-weight:700; font-size:15px;">${encouragement}</p>
                <div style="display:flex; justify-content:center; gap:15px; flex-wrap:wrap;">
                    <div style="background:#f4f7fa; padding:12px 22px; border-radius:14px;">
                        <div style="font-size:13px; color:#6a7c92; font-weight:700;">الدرجة</div>
                        <div style="font-size:26px; font-weight:900; color:${statusColor};">${gradeText}</div>
                    </div>
                    <div style="background:#f4f7fa; padding:12px 22px; border-radius:14px;">
                        <div style="font-size:13px; color:#6a7c92; font-weight:700;">النسبة المئوية</div>
                        <div style="font-size:26px; font-weight:900; color:#12b8c5;">${percentage}%</div>
                    </div>
                </div>
                ${hasManualEssay ? '<p style="margin-top:12px; font-size:13px; color:#e65100; font-weight:700;">ملاحظة: يحتوي الاختبار على أسئلة مقالية سيتم مراجعتها من المعلم.</p>' : ''}
            </div>
            <h4 style="margin:0 0 12px; font-size:16px; font-weight:900; color:#132644;">تفاصيل الإجابات:</h4>
            ${breakdownHtml}
        `;
        modalFooter.innerHTML = `
            <button onclick="closeQuizSystem(); if(window.loadStudentData){ let u = JSON.parse(localStorage.getItem('spedia_currentUser')); if(u) window.loadStudentData(u); } if(window.location.pathname.includes('grade.html') || window.location.pathname.includes('explore.html')){ window.location.reload(); }" class="btn-primary" style="background:linear-gradient(135deg, #12b8c5, #1e3c72); width:100%; max-width:100%; font-size:18px; padding:14px; margin:0;">إغلاق وحفظ النتيجة <i class="fas fa-check-circle"></i></button>
        `;
    } else {
        alert(`تم إنهاء الاختبار وتصحيحه تلقائياً! نتيجتك: ${gradeText} (${percentage}%)`);
        closeQuizSystem();
        if (window.loadStudentData) window.loadStudentData(user);
    }
}



/* DASHBOARD LOGIC */
window.loadStudentData = async function (user) {
    let profileImg = user.profileImg || localStorage.getItem('spedia_profile_img_' + user.code);
    if (profileImg) {
        let sideImg = document.getElementById('sidebar-profile-img');
        if (sideImg) sideImg.src = profileImg;
        localStorage.setItem('spedia_profile_img_' + user.code, profileImg);
    }

    const cCode = localStorage.getItem('spedia_country') || 'EG';

    let fsExams = [];
    if (window.fsData && window.fsData.getAllExams) {
        try { fsExams = await window.fsData.getAllExams(); } catch (e) { }
    }
    let localExams = JSON.parse(localStorage.getItem('spedia_exams') || '[]');
    let exams = [...fsExams];
    localExams.forEach(le => {
        if (!exams.find(fe => (fe.id && le.id && String(fe.id) === String(le.id)) || fe.title === le.title)) {
            exams.push(le);
        }
    });
    if (exams.length) {
        localStorage.setItem('spedia_exams', JSON.stringify(exams));
    }

    let myExams = exams.filter(ex => String(ex.grade) === String(user.grade) || String(ex.grade) === 'ALL');
    let homeAlertEl = document.getElementById('dash-home-alerts');
    if (homeAlertEl) {
        if (myExams.length) {
            homeAlertEl.innerHTML = `
                <div style="background:#fff; border-right:5px solid #12b8c5; border-radius:15px; padding:18px; box-shadow:0 8px 20px rgba(0,0,0,0.05); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
                    <div>
                        <div style="font-weight:900; color:#121e33; font-size:17px; margin-bottom:4px;">لديك ${myExams.length} ${myExams.length === 1 ? 'امتحان متاح' : 'امتحانات متاحة'} الآن! 📝</div>
                        <div style="color:#6a7c92; font-size:14px; font-weight:600;">اضغط لعرض الامتحانات والبدء بالحل فوراً.</div>
                    </div>
                    <button type="button" class="btn-primary" style="padding:10px 18px !important; font-size:14px !important; margin:0;" onclick="showDashTab('dash-required', document.querySelector('[onclick*=\\'dash-required\\']'))">عرض الامتحانات</button>
                </div>
            `;
        } else {
            homeAlertEl.innerHTML = '<p style="color:#6a7c92; font-weight:bold;">لا توجد تنبيهات جديدة من الإدارة حالياً.</p>';
        }
    }

    let listExams = document.getElementById('student-exams');
    if (listExams) {
        if (myExams.length) {
            listExams.innerHTML = myExams.map(ex => `
                <div class="subject-mini-card animate-on-scroll" style="animation-delay:0.1s; border:1px solid #eee; border-radius:15px; margin-bottom:15px; background:#fff;">
                    <div class="icon-box" style="background:linear-gradient(135deg, #f44336, #ff1744);color:#fff; padding:15px; border-radius:15px;"><i class="fas fa-file-signature"></i></div>
                    <div class="info" style="padding:0 15px; flex:1; min-width:0;">
                        <h4 style="margin-bottom:5px; font-weight:800;">${ex.title}</h4>
                        <div style="display:flex; gap:10px; margin-top:5px; flex-wrap:wrap;">
                            <span style="font-size:12px; background:#e8fbff; color:var(--primary-color); padding:3px 10px; border-radius:10px; font-weight:bold;">${ex.typeName || 'امتحان'}</span>
                            <span style="font-size:12px; color:#6a7c92; font-weight:700;"><i class="fas fa-clock"></i> وقت الحل: ${ex.durationMinutes || 60} دقيقة</span>
                        </div>
                    </div>
                    <button class="btn-icon exam-start-btn" style="margin-left:15px; background:#e8f5e9; color:#4caf50; border:none; flex-shrink:0;" onclick="window.submitExam(this.dataset.title)" data-title="${ex.title.replace(/"/g, '&quot;')}"><i class="fas fa-play"></i></button>
                </div>
            `).join('');
        } else {
            listExams.innerHTML = '<p style="color:#888; font-weight:600;">لا يوجد لديك امتحانات مطروحة أو واجبات حالياً.</p>';
        }
    }

    let results = [];
    if (window.fsData) {
        results = await window.fsData.getUserResults(user.code);
    } else {
        results = JSON.parse(localStorage.getItem('spedia_results') || '[]');
        results = results.filter(r => r.code === user.code);
    }

    let listResults = document.getElementById('student-results');
    if (listResults) {
        if (results.length) {
            listResults.innerHTML = results.map(r => `
                <div class="animate-on-scroll" style="background:#fff; border-right:6px solid #9c27b0; border-radius:15px; padding:20px; margin-bottom:15px; box-shadow:0 8px 25px rgba(0,0,0,0.06); display:flex; gap:15px; align-items:center;">
                    <i class="fas fa-check-circle" style="color:#9c27b0; font-size:36px; background:#f3e5f5; padding:15px; border-radius:50%;"></i> 
                    <div class="res-content">
                        <div class="res-title" style="font-weight:900; color:#121e33; font-size:18px; margin-bottom:5px;">${r.examTitle}</div>
                        <div style="font-size:16px;color:#4caf50; font-weight:900;">النتيجة: ${r.grade}</div>
                        <div style="font-size:14px;color:#888; font-weight:600; margin-top:5px;"><i class="far fa-calendar-alt"></i> ${r.date}</div>
                    </div>
                    <div style="margin-right:auto; padding-left:10px;">
                        <input type="checkbox" onchange="toggleResultStrike(this)" title="حفظ/إخفاء" style="width:24px; height:24px; cursor:pointer; accent-color: #9c27b0;">
                    </div>
                </div>
            `).join('');
        } else {
            listResults.innerHTML = '<p style="color:#888; font-weight:600;">لم يتم إرسال أي نتائج اختبارات لك بعد.</p>';
        }
    }

    let evals = [];
    if (window.fsData && window.fsData.getAllEvals) {
        try { evals = await window.fsData.getAllEvals(); localStorage.setItem('spedia_evals', JSON.stringify(evals)); } catch (e) { }
    }
    if (!evals || !evals.length) {
        evals = JSON.parse(localStorage.getItem('spedia_evals') || localStorage.getItem('spedia_evaluations') || '[]');
    }

    let myEvals = evals.filter(ev => ev.code == user.code);
    let listEvals = document.getElementById('student-evals');
    if (listEvals) {
        if (myEvals.length) {
            listEvals.innerHTML = myEvals.map(ev => `
                <div class="animate-on-scroll" style="background:#fff; border-left:6px solid #ff9800; border-radius:15px; padding:20px; margin-bottom:15px; box-shadow:0 8px 25px rgba(0,0,0,0.06); display:flex; gap:15px; align-items:center;">
                    <i class="fas fa-award" style="color:#ff9800; font-size:36px; background:#fff3e0; padding:15px; border-radius:50%;"></i> 
                    <div>
                        <div style="font-weight:900; color:#121e33; font-size:18px; margin-bottom:5px;">${ev.note}</div>
                        <div style="font-size:14px;color:#888; font-weight:600;"><i class="far fa-calendar-alt"></i> ${ev.date}</div>
                    </div>
                </div>
            `).join('');
        } else {
            listEvals.innerHTML = '<p style="color:#888; font-weight:600;">لم يُضف لك فريق الإدارة أي تقييمات استثنائية بعد.</p>';
        }
    }

    // Set attendance days count
    let attendance = [];
    if (window.fsData) {
        try { attendance = await window.fsData.getAttendance(); } catch (e) { }
    } else {
        attendance = JSON.parse(localStorage.getItem('spedia_attendance') || '[]');
    }

    let myAtt = attendance.filter(a => a.code === user.code);
    let attCard = document.getElementById('stat-attendance-days');
    if (attCard) {
        attCard.innerText = myAtt.length;
    }

    let lnkContainer = document.getElementById('student-links-container');
    if (lnkContainer) {
        let allLinks = [];
        if (window.fsData && window.fsData.getAllClassLinks) {
            try { allLinks = await window.fsData.getAllClassLinks(); localStorage.setItem('spedia_class_links', JSON.stringify(allLinks)); } catch (e) { }
        }
        if (!allLinks || !allLinks.length) {
            allLinks = JSON.parse(localStorage.getItem('spedia_class_links') || '[]');
        }
        let myLinks = allLinks.filter(l => l.grade === String(user.grade) || l.grade === "ALL");
        if (myLinks.length) {
            lnkContainer.innerHTML = myLinks.map(l => `
                <div class="animate-on-scroll" style="background:#fff; border-right:5px solid var(--primary-color); border-radius:12px; padding:20px; display:flex; justify-content:space-between; align-items:center; box-shadow:0 5px 15px rgba(0,0,0,0.05);">
                    <div>
                        <h4 style="font-weight:800; font-size:18px; color:var(--text-dark);">${l.title}</h4>
                        <div style="font-size:14px; color:#888; font-weight:600;"><i class="far fa-calendar-alt"></i> ${l.date}</div>
                    </div>
                    <a href="${l.url}" target="_blank" class="btn-primary" style="padding:10px 20px; font-size:16px; border-radius:10px;">دخول الحصة <i class="fas fa-video"></i></a>
                </div>
            `).join('');
        } else {
            lnkContainer.innerHTML = '<p style="color:#888; font-weight:600;">لا توجد حصص مباشرة متاحة لك حالياً.</p>';
        }
    }

    let adminFilesCont = document.getElementById('admin-files-container');
    if (adminFilesCont) {
        let aFiles = [];
        if (window.fsData && window.fsData.getAllAdminFiles) {
            try { aFiles = await window.fsData.getAllAdminFiles(); localStorage.setItem('spedia_admin_files', JSON.stringify(aFiles)); } catch (e) { }
        }
        if (!aFiles || !aFiles.length) {
            aFiles = JSON.parse(localStorage.getItem('spedia_admin_files') || '[]');
        }
        let myFiles = aFiles.filter(a => a.grade === String(user.grade));
        if (myFiles.length) {
            adminFilesCont.innerHTML = myFiles.map(f => {
                let dUrl = window.formatPdfUrl(f.url);
                return `
                <div class="animate-on-scroll" style="background:#f4f7fa; border:1px solid #ccc; border-radius:12px; padding:15px; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h4 style="font-weight:700; color:#444;">${f.title}</h4>
                        <span style="font-size:12px; color:#888;">${f.date}</span>
                    </div>
                    <a href="${dUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="background:var(--primary-dark); padding:8px 15px; font-size:14px;"><i class="fas fa-eye"></i> تصفح/معاينة</a>
                </div>
            `}).join('');
        } else {
            adminFilesCont.innerHTML = '<p style="color:#888; font-weight:600;">لا توجد ملفات جديدة من الإدارة.</p>';
        }
    }

    // Custom Content (Directed to user code)
    let customCont = document.getElementById('student-custom-container');
    if (customCont) {
        let cFiles = [];
        if (window.fsData && window.fsData.getCustomContentByUser) {
            try { cFiles = await window.fsData.getCustomContentByUser(user.code); } catch (e) { }
        }
        if (!cFiles || !cFiles.length) {
            let localCC = JSON.parse(localStorage.getItem('spedia_custom_content') || '[]');
            cFiles = localCC.filter(c => c.studentCode === user.code);
        }
        if (cFiles.length) {
            customCont.innerHTML = cFiles.map(c => {
                let attachUrl = window.formatPdfUrl(c.fileUrl);

                return `
                <div class="animate-on-scroll" style="background:#fff; border-right:5px solid #12b8c5; border-radius:12px; padding:20px; display:flex; flex-direction:column; gap:10px; box-shadow:0 5px 15px rgba(0,0,0,0.05);">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <h4 style="font-weight:800; font-size:18px; color:#121e33;">${c.title}</h4>
                        <span style="font-size:12px; background:#e8fbff; color:#12b8c5; padding:5px 10px; border-radius:5px; font-weight:bold;">${c.type}</span>
                    </div>
                    ${c.url ? (c.url.includes('http') || c.url.includes('www.') || c.url.includes('.com') ? `<a href="${window.formatPdfUrl(c.url)}" target="_blank" rel="noopener noreferrer" style="color:#f44336; font-weight:bold; text-decoration:underline; font-size:14px;"><i class="fas fa-external-link-alt"></i> فتح الرابط المرفق</a>` : `<p style="font-size:15px; color:#444; background:#f4f7fa; padding:10px; border-radius:8px; border-right:3px solid #ff9800; font-weight:bold;">${c.url}</p>`) : ''}
                    ${attachUrl && attachUrl !== '#' ? `<a href="${attachUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="align-self:flex-start; padding:8px 15px; font-size:14px;"><i class="fas fa-eye"></i> معاينة المرفق</a>` : ''}
                    <div style="font-size:12px; color:#888; font-weight:bold; margin-top:5px;"><i class="far fa-calendar-alt"></i> ${c.date}</div>
                </div>
            `}).join('');
        } else {
            customCont.innerHTML = '<p style="color:#888; font-weight:600;">لا يوجد محتوى مخصص لك حالياً.</p>';
        }
    }
}

window.showDashTab = function (tabId, el) {
    document.querySelectorAll('.dash-tab-section').forEach(t => t.style.display = 'none');
    const targetTab = document.getElementById(tabId);
    if (targetTab) targetTab.style.display = 'block';
    if (el) {
        document.querySelectorAll('.sidebar-menu li').forEach(li => li.classList.remove('active'));
        if (el.parentElement) el.parentElement.classList.add('active');
    }
    if (window.innerWidth <= 991) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.remove('open');
    }
}

window.registerAttendance = async function () {
    let user = JSON.parse(localStorage.getItem('spedia_currentUser'));
    if (!user) return;
    const todayDate = new Date().toLocaleDateString('ar-EG');
    let attObj = {
        code: user.code,
        name: user.name,
        date: todayDate,
        time: new Date().toLocaleTimeString('ar-EG')
    };

    let attendance = [];
    if (window.fsData) {
        try { attendance = await window.fsData.getAttendance(); } catch (e) {
            attendance = JSON.parse(localStorage.getItem('spedia_attendance') || '[]');
        }
    } else {
        attendance = JSON.parse(localStorage.getItem('spedia_attendance') || '[]');
    }

    if (attendance.find(a => a.code === user.code && a.date === todayDate)) {
        alert("تم تسجيل حضورك مسبقاً لهذا اليوم. استمر في المذاكرة! 👍");
        return;
    }

    if (window.fsData && window.fsData.addAttendance) {
        try { await window.fsData.addAttendance(attObj); } catch (e) { }
    }

    attendance.push(attObj);
    localStorage.setItem('spedia_attendance', JSON.stringify(attendance));
    alert("ممتاز! تم تسجيل حضورك بنجاح في سجلات منصة علاء الدين للإدارة 🎓");
}

window.logout = function () {
    localStorage.removeItem('spedia_currentUser');
    window.location.href = 'index.html';
}

window.toggleSidebar = function () {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.toggle('open');
}

window.promptAdmin = async function () {
    let pass = prompt("بوابة علاء الدين للإدارة - يرجى كتابة الرقم السري (الأساسي أو المساعد):");

    if (pass === "135700" || pass === "246800") {
        const isAdmin1 = (pass === "135700");
        const adminEmail = isAdmin1 ? "admin1@admin.com" : "admin2@admin.com";
        const adminType = isAdmin1 ? "full" : "restricted";

        sessionStorage.setItem('isAdmin', 'yes');
        sessionStorage.setItem('adminType', adminType);

        // Firebase Login with specific accounts as requested
        try {
            const { auth } = await import('./firebase-init.js');
            const { signInWithEmailAndPassword } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js');
            await signInWithEmailAndPassword(auth, adminEmail, pass);
            window.location.href = "admin.html";
        } catch (e) {
            console.error("Firebase Auth Error:", e);
            // Fallback for UI access (permissions still checked by Firestore)
            window.location.href = "admin.html";
        }
    }
    else if (pass !== null) {
        alert("خطأ في الرقم السري! يرجى المحاولة مرة أخرى.");
    }
};

window.toggleResultStrike = function (chk) {
    let parent = chk.closest('.animate-on-scroll');
    let title = parent.querySelector('.res-title');
    if (chk.checked) {
        // Upon click (checkbox checked), exam name is NOT DELETED (strike-through but kept)
        title.style.textDecoration = 'line-through';
        title.style.color = '#888';
        parent.style.opacity = '0.7';
    } else {
        // when click removed (un-checked), exam name is NOT deleted normally either?
        title.style.textDecoration = 'none';
        title.style.color = '#121e33';
        parent.style.opacity = '1';
    }
}

window.updateProfileImg = async function (input) {
    if (input.files && input.files[0]) {
        let user = JSON.parse(localStorage.getItem('spedia_currentUser'));
        if (!user) return alert('يرجى تسجيل الدخول أولاً');

        let file = input.files[0];
        try {
            document.body.style.cursor = 'wait';
            let imgUrl = await window.uploadToCloudinary(file);
            localStorage.setItem('spedia_profile_img_' + user.code, imgUrl);
            user.profileImg = imgUrl; // Update local user object
            localStorage.setItem('spedia_currentUser', JSON.stringify(user));

            if (window.fsData && window.fsData.addUser) {
                try { await window.fsData.addUser(user); } catch (e) { }
            }

            document.getElementById('sidebar-profile-img').src = imgUrl;
        } catch (e) {
            alert('خطأ أثناء رفع الصورة: ' + e.message);
        } finally {
            document.body.style.cursor = 'default';
        }
    }
}

window.unlockCourse = function (title, code) {
    if (!code || code.trim() === '' || code === 'undefined') {
        alert('هذا المحتوى قيد التجهيز أو الكود السري مفقود.');
        return;
    }
    let input = prompt('هذا المحتوى محمي بقفل 🔒.\\nالرجاء إدخال الكود السري لفتحه:');
    if (input === code) {
        alert('تم فتح "' + title + '" بنجاح! 🎉\\n(تمت المطابقة، يمكنك الآن مشاهدة المحتوى)');
        let cart = JSON.parse(localStorage.getItem('spedia_unlocked') || '[]');
        cart.push(title);
        localStorage.setItem('spedia_unlocked', JSON.stringify(cart));
        window.location.reload();
    } else if (input !== null) {
        alert('الكود الذي أدخلته غير صحيح. يرجى التأكد أو التواصل مع الإدارة.');
    }
}


document.addEventListener("DOMContentLoaded", async () => {
    if (!localStorage.getItem('spedia_country')) localStorage.setItem('spedia_country', 'EG');
    // window.forceFakeData(); (Removed to fix crash)
    window.renderMegaMenu();
    window.applyCountryRules();
    window.attachGlobalEvents();

    // Pulse check for Firebase data layer
    if (!window.fsData) {
        setTimeout(async () => {
            if (window.renderCurrentPage) await window.renderCurrentPage();
        }, 300);
    } else {
        if (window.renderCurrentPage) await window.renderCurrentPage();
    }

    if (window.injectCountryModal) window.injectCountryModal();
    if (window.injectFloatingAdmin) window.injectFloatingAdmin();
    if (window.injectThemeButton) window.injectThemeButton();
    if (window.injectWhatsAppButton) window.injectWhatsAppButton();
    if (window.injectCartModal) window.injectCartModal();
    if (window.injectBookTransition) window.injectBookTransition();
    if (window.injectGlobalAnimations) window.injectGlobalAnimations();
    if (window.injectMySubscriptionsBtn) window.injectMySubscriptionsBtn();
});

window.injectThemeButton = function () {
    if (document.getElementById('theme-toggle-btn')) return;
    let btn = document.createElement('button');
    btn.id = 'theme-toggle-btn';
    btn.title = 'تغيير المظهر';
    btn.innerHTML = '<i class="fas fa-moon"></i>';
    btn.style.cssText = 'position:fixed; bottom:100px; left:20px; z-index:99999; background:linear-gradient(135deg, #b8860b, #d4af37); color:#000; border:none; width:65px; height:65px; border-radius:50%; font-size:25px; box-shadow:0 10px 20px rgba(212,175,55,0.4); cursor:pointer; display:flex; justify-content:center; align-items:center; transition:transform 0.3s; border:2px solid rgba(255,255,255,0.2);';
    btn.onmouseover = () => btn.style.transform = 'scale(1.1)';
    btn.onmouseout = () => btn.style.transform = 'scale(1)';

    if (localStorage.getItem('goldenTheme') === 'yes') {
        document.body.classList.add('golden-theme');
        btn.innerHTML = '<i class="fas fa-sun"></i>';
    }

    btn.onclick = () => {
        document.body.classList.toggle('golden-theme');
        if (document.body.classList.contains('golden-theme')) {
            localStorage.setItem('goldenTheme', 'yes');
            btn.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('goldenTheme', 'no');
            btn.innerHTML = '<i class="fas fa-moon"></i>';
        }
    };
    document.body.appendChild(btn);

    if (!document.getElementById('golden-theme-css')) {
        let style = document.createElement('style');
        style.id = 'golden-theme-css';
        style.innerHTML = `
            /* Core Backgrounds & Typography */
            .golden-theme, .golden-theme body { background: linear-gradient(135deg, #040d21, #081736) !important; color: #f2ce63 !important; }
            .golden-theme a { color: #f2ce63 !important; }
            
            /* Navbar & Header */
            .golden-theme .navbar, .golden-theme header { background: rgba(4, 13, 33, 0.95) !important; border-bottom: 2px solid #d4af37 !important; }
            
            /* Overriding all white/light inline backgrounds globally */
            .golden-theme [style*="background:#fff"], .golden-theme [style*="background: #fff"], 
            .golden-theme [style*="background-color:#fff"], .golden-theme [style*="background-color: #fff"],
            .golden-theme [style*="background:#f0f4f8"], .golden-theme [style*="background:#f4f7fa"],
            .golden-theme [style*="background: #e0f7fa"], .golden-theme [style*="background:#e8fbff"],
            .golden-theme [style*="background:radial-gradient(circle, #fff, #dbf8fa)"],
            .golden-theme [style*="background: radial-gradient(circle, #fff, #dbf8fa)"],
            .golden-theme [style*="background:radial-gradient(circle, rgba(45,219,232,0.3), transparent)"],
            .golden-theme [style*="background:#1e3c72"],
            .golden-theme [style*="background: radial-gradient(circle, #dbf8fa, transparent)"],
            .golden-theme [style*="linear-gradient(90deg, #dbf8fa, #edfcfd)"],
            .golden-theme [style*="linear-gradient(135deg, #e8fbff, #f4f7fa)"] {
                background: linear-gradient(135deg, #0a1a42, #061129) !important;
                border: 1px solid rgba(212, 175, 55, 0.3) !important;
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5) !important;
            }

            .golden-theme [style*="background:linear-gradient(135deg, #121e33, #1e3c72)"] {
                background: linear-gradient(135deg, #d4af37, #b8860b) !important;
                border-color: #040d21 !important;
            }
            .golden-theme [style*="background:linear-gradient(135deg, #121e33, #1e3c72)"] h3,
            .golden-theme [style*="background:linear-gradient(135deg, #121e33, #1e3c72)"] p {
                color: #040d21 !important;
            }

            .golden-theme [style*="border:15px solid #fff"], 
            .golden-theme [style*="border: 8px solid #fff"] {
                border-color: #d4af37 !important;
                background-color: transparent !important;
            }

            /* Specific component containers */
            .golden-theme .subject-card, .golden-theme .book-card, .golden-theme .student-card, 
            .golden-theme .large-stat, .golden-theme .book-cover, .golden-theme .subject-mini-card, 
            .golden-theme .question-block, .golden-theme .admin-section, .golden-theme .mega-menu, 
            .golden-theme .mega-column, .golden-theme .admin-nav, .golden-theme table, 
            .golden-theme td, .golden-theme th, .golden-theme .grade-card, .golden-theme .explore-hero,
            .golden-theme .login-container, .golden-theme .modal-content, .golden-theme .sidebar,
            .golden-theme .dashboard-main, .golden-theme .dash-tab-section, .golden-theme .stat-card,
            .golden-theme .user-profile-widget, .golden-theme .dashboard-header {
                background: linear-gradient(135deg, #0a1a42, #061129) !important; 
                border: 1px solid rgba(212, 175, 55, 0.3) !important; 
                box-shadow: 0 5px 20px rgba(0,0,0, 0.4) !important;
            }
            
            /* Internal Menus / Modals overrrides */
            .golden-theme #country-modal > div, .golden-theme #cart-modal > div, .golden-theme #quiz-modal > div {
                background: linear-gradient(135deg, #0a1a42, #061129) !important;
                border: 1px solid #d4af37 !important;
            }
            .golden-theme #country-modal div[onclick], .golden-theme .quiz-option {
                background: linear-gradient(135deg, #061129, #081736) !important;
                border-color: rgba(212, 175, 55, 0.3) !important;
            }

            /* Special Stage Cards (Gold) */
            .golden-theme .stage-card {
                background: linear-gradient(135deg, #d4af37, #b8860b) !important;
                border: none !important;
                box-shadow: 0 10px 20px rgba(212, 175, 55, 0.3) !important;
            }
            .golden-theme .stage-card h3 { color: #040d21 !important; }

            .golden-theme .container { background-color: transparent !important; border:none !important; box-shadow:none !important; }
            
            /* Text elements override */
            .golden-theme h1, .golden-theme h2, .golden-theme h3, .golden-theme h4, .golden-theme h5, .golden-theme label, .golden-theme .admin-nav button { color: #f2ce63 !important; }
            .golden-theme span, .golden-theme p, .golden-theme div, .golden-theme li, .golden-theme td, .golden-theme th { color: #e2cca6 !important; }
            .golden-theme .highlight { color: #ffffff !important; text-shadow: 0 0 10px rgba(212,175,55,0.7) !important; background: none !important; -webkit-text-fill-color: #ffd700 !important; }
            
            /* Buttons */
            .golden-theme .btn-primary, .golden-theme .btn-discover, .golden-theme .ultra-btn, 
            .golden-theme .ultra-btn-white, .golden-theme .btn-rocket, .golden-theme button:not(#theme-toggle-btn) {
                background: linear-gradient(135deg, #d4af37, #b8860b) !important; 
                color: #040d21 !important; 
                border: none !important; 
                font-weight: 900 !important; 
                box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3) !important;
                border-radius: 12px;
                text-shadow: none !important;
            }
            .golden-theme .btn-primary:hover, .golden-theme .ultra-btn:hover, .golden-theme button:not(#theme-toggle-btn):hover {
                box-shadow: 0 8px 25px rgba(212, 175, 55, 0.5) !important;
                transform: translateY(-3px);
            }
            .golden-theme #theme-toggle-btn { border:2px solid #d4af37 !important;}
            .golden-theme i { color: #d4af37 !important; } 
            .golden-theme button i, .golden-theme .btn-primary i, .golden-theme .icon-box i { color: #040d21 !important; }
            .golden-theme #whatsapp-floating-btn i { color: #fff !important; }

            /* Images and specifics */
            .golden-theme .subject-cover { background: transparent !important; border:none !important; }
            .golden-theme .country-flag { border: 2px solid #d4af37 !important; }
            .golden-theme img { border-color: #d4af37 !important; }
            .golden-theme .huge-hero::before { filter: invert(1) hue-rotate(180deg) opacity(0.05); }

            /* Inputs */
            .golden-theme input, .golden-theme select, .golden-theme textarea { 
                background: #081736 !important; 
                color: #f2ce63 !important; 
                border: 1px solid #d4af37 !important; 
            }

            /* Custom fixes for pills and decorations */
            .golden-theme .edu-sticker { background: #0a1a42 !important; border-color: #d4af37 !important; color:#d4af37 !important; }
            .golden-theme .edu-sticker i { color:#d4af37 !important; }
        `;
        document.head.appendChild(style);
    }
};

window.injectWhatsAppButton = function () {
    if (document.getElementById('whatsapp-floating-btn')) return;
    let btn = document.createElement('a');
    btn.id = 'whatsapp-floating-btn';
    btn.href = 'https://wa.me/201123511459?text=' + encodeURIComponent('أهلاً بك في منصة علاء الدين التعليمية.\\n');
    btn.target = '_blank';
    btn.title = 'تواصل معنا عبر واتساب';
    btn.innerHTML = '<i class="fab fa-whatsapp"></i>';
    btn.style.cssText = 'position:fixed; bottom:20px; right:20px; z-index:99999; background:linear-gradient(135deg, #25d366, #128c7e); color:#fff; width:60px; height:60px; border-radius:50%; font-size:35px; display:flex; align-items:center; justify-content:center; box-shadow:0 10px 20px rgba(37,211,102,0.4); transition:0.3s; animation: pulse-gentle 2s infinite; text-decoration:none;';
    btn.onmouseover = () => btn.style.transform = 'scale(1.1)';
    btn.onmouseout = () => btn.style.transform = 'scale(1)';
    document.body.appendChild(btn);
}

window.uploadToCloudinary = async function (file) {
    if (!file) throw new Error("الملف غير موجود");

    const isPdf = file.name.toLowerCase().endsWith('.pdf');
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    if (!isPdf && !isImage && !isVideo) {
        throw new Error('نوع الملف غير مدعوم. مسموح بالصور ومستندات PDF ومقاطع الفيديو فقط.');
    }

    if ((isPdf || isImage) && file.size > 20 * 1024 * 1024) {
        throw new Error('حجم الملف يتجاوز الحد الأقصى (20 ميجابايت).');
    }
    if (isVideo && file.size > 150 * 1024 * 1024) {
        throw new Error('حجم الفيديو يتجاوز الحد الأقصى (150 ميجابايت).');
    }

    return new Promise((resolve, reject) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', 'tcpojbhv');

        const xhr = new XMLHttpRequest();
        xhr.open('POST', 'https://api.cloudinary.com/v1_1/dt1nytaju/auto/upload', true);

        let progressMsg = document.getElementById('upload-progress-msg');
        if (!progressMsg) {
            progressMsg = document.createElement('div');
            progressMsg.id = 'upload-progress-msg';
            progressMsg.style.cssText = 'position:fixed; top:20px; left:50%; transform:translateX(-50%); background:var(--primary-color); color:#fff; padding:10px 20px; border-radius:10px; z-index:999999; display:flex; align-items:center; gap:10px; font-weight:bold; box-shadow:0 5px 15px rgba(0,0,0,0.2);';
            let msgText = isPdf ? 'المذكرة' : (isVideo ? 'الفيديو' : 'الصورة');
            progressMsg.innerHTML = `<span>جاري رفع ${msgText}...</span> <span id="upload-percent">0%</span>`;
            document.body.appendChild(progressMsg);
        }

        xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) {
                const percentComplete = Math.round((e.loaded / e.total) * 100);
                let p = document.getElementById('upload-percent');
                if (p) p.innerText = percentComplete + '%';
            }
        };

        xhr.onload = () => {
            if (document.body.contains(progressMsg)) progressMsg.remove();
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    const data = JSON.parse(xhr.responseText);
                    let url = data.secure_url;
                    if (data.resource_type === 'image' && url) {
                        if (!isPdf) {
                            url = url.replace('/upload/', '/upload/f_auto,q_auto/');
                        }
                    }
                    resolve(url);
                } catch (err) {
                    reject(new Error('Failed to parse Cloudinary response.'));
                }
            } else {
                reject(new Error(`Cloudinary upload failed: ${xhr.statusText}`));
            }
        };

        xhr.onerror = () => {
            if (document.body.contains(progressMsg)) progressMsg.remove();
            reject(new Error('Network error occurred during upload.'));
        };

        xhr.send(formData);
    });
};



window.uploadStudentFile = async function (e) {
    e.preventDefault();
    let user = JSON.parse(localStorage.getItem('spedia_currentUser'));
    if (!user) return alert('خطأ في حسابك.');

    const btn = document.getElementById('btn-sf-upload');
    btn.innerText = 'جاري الرفع...';
    try {
        let file = document.getElementById('sf-file').files[0];
        let fileUrl = await window.uploadToCloudinary(file);
        let sFile = {
            id: Date.now(),
            studentCode: user.code,
            studentName: user.name,
            grade: user.grade,
            title: document.getElementById('sf-title').value,
            url: fileUrl,
            date: new Date().toLocaleDateString('ar-EG')
        };

        if (window.fsData && window.fsData.addStudentFile) {
            try { await window.fsData.addStudentFile(sFile); } catch (er) { }
        }

        let sFiles = JSON.parse(localStorage.getItem('spedia_student_files') || '[]');
        sFiles.push(sFile);
        localStorage.setItem('spedia_student_files', JSON.stringify(sFiles));

        alert('تم إرسال الملف للإدارة بنجاح!');
        e.target.reset();
    } catch (err) {
        alert('حدث خطأ في الرفع: ' + err.message);
    }
    btn.innerText = 'رفع وإرسال';
};
