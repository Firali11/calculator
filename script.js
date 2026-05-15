// --- 1. System & UI Logic ---
const translations = {
    en: {
        app_title: "OmniCalc Pro", search: "Search...", calc_btn: "Calculate", convert_btn: "Convert", gen_btn: "Generate",
        c_basic: "Basic Calc", c_sci: "Scientific", c_bmi: "BMI", c_age: "Age Calc", c_disc: "Discount",
        c_tip: "Tip Calc", c_perc: "Percentage", c_temp: "Temperature", c_len: "Length", c_weight: "Weight",
        c_loan: "Loan/EMI", c_date: "Date Diff", c_base: "Bin/Hex", c_pass: "Password Gen", c_rand: "Random Num", c_word: "Word Count",
        weight: "Weight (kg)", height: "Height (cm)", dob: "Date of Birth", orig_price: "Original Price", disc_perc: "Discount %",
        saved: "Saved Amount:", final_price: "Final Price:", bill_amt: "Bill Amount", tip_perc: "Tip %", people: "Number of People",
        tip_per_person: "Tip / Person:", total_per_person: "Total / Person:", start_date: "Start Date", end_date: "End Date",
        loan_amt: "Loan Amount", interest_rate: "Yearly Rate (%)", loan_months: "Months", monthly_emi: "Monthly EMI:", total_payment: "Total Payment:",
        pass_len: "Length (8-32)", words: "Words", chars: "Characters", err: "Invalid Input"
    },
    ka: {
        app_title: "ომნი-კალკ პრო", search: "ძებნა...", calc_btn: "გამოთვლა", convert_btn: "კონვერტაცია", gen_btn: "გენერაცია",
        c_basic: "სტანდარტული", c_sci: "სამეცნიერო", c_bmi: "BMI ინდექსი", c_age: "ასაკი", c_disc: "ფასდაკლება",
        c_tip: "ჩაივის კალკ.", c_perc: "პროცენტი", c_temp: "ტემპერატურა", c_len: "სიგრძე", c_weight: "წონა",
        c_loan: "სესხი/EMI", c_date: "თარიღები", c_base: "Bin/Hex", c_pass: "პაროლი", c_rand: "შემთხვევითი რიცხვი", c_word: "სიტყვები",
        weight: "წონა (კგ)", height: "სიმაღლე (სმ)", dob: "დაბ. თარიღი", orig_price: "საწყისი ფასი", disc_perc: "ფასდაკლება %",
        saved: "დაზოგეთ:", final_price: "საბოლოო ფასი:", bill_amt: "ანგარიში", tip_perc: "ჩაივი %", people: "ადამიანების რ-ბა",
        tip_per_person: "ჩაივი 1 პირზე:", total_per_person: "სულ 1 პირზე:", start_date: "საწყისი თარიღი", end_date: "საბოლოო თარიღი",
        loan_amt: "სესხის მოცულობა", interest_rate: "წლიური %", loan_months: "თვეები", monthly_emi: "ყოველთვიური:", total_payment: "სულ გადასახდელი:",
        pass_len: "სიგრძე (8-32)", words: "სიტყვა", chars: "სიმბოლო", err: "შეცდომა"
    },
    ru: {
        app_title: "ОмниКалк Про", search: "Поиск...", calc_btn: "Вычислить", convert_btn: "Конвертировать", gen_btn: "Генерировать",
        c_basic: "Базовый", c_sci: "Научный", c_bmi: "ИМТ", c_age: "Возраст", c_disc: "Скидка",
        c_tip: "Чаевые", c_perc: "Проценты", c_temp: "Температура", c_len: "Длина", c_weight: "Вес",
        c_loan: "Кредит/EMI", c_date: "Даты", c_base: "Bin/Hex", c_pass: "Пароль", c_rand: "Случайное число", c_word: "Слова",
        weight: "Вес (кг)", height: "Рост (см)", dob: "Дата рождения", orig_price: "Нач. цена", disc_perc: "Скидка %",
        saved: "Сэкономлено:", final_price: "Итог:", bill_amt: "Счет", tip_perc: "Чаевые %", people: "Кол-во людей",
        tip_per_person: "Чаевые на 1 чел:", total_per_person: "Итог на 1 чел:", start_date: "Начало", end_date: "Конец",
        loan_amt: "Сумма кредита", interest_rate: "Годовая ставка (%)", loan_months: "Месяцы", monthly_emi: "Ежемесячно:", total_payment: "Всего к оплате:",
        pass_len: "Длина (8-32)", words: "Слов", chars: "Символов", err: "Ошибка"
    }
};

let currentLang = localStorage.getItem('omni_lang') || 'en';
function setLang(lang) {
    currentLang = lang; localStorage.setItem('omni_lang', lang);
    document.getElementById('langSwitcher').value = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = translations[lang][el.getAttribute('data-i18n')] || el.textContent; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = translations[lang][el.getAttribute('data-i18n-placeholder')] || el.placeholder; });
}
document.getElementById('langSwitcher').addEventListener('change', (e) => setLang(e.target.value));

let isLight = localStorage.getItem('omni_theme') === 'light';
function applyTheme() {
    document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
    document.getElementById('themeToggle').innerHTML = isLight ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    localStorage.setItem('omni_theme', isLight ? 'light' : 'dark');
}
document.getElementById('themeToggle').addEventListener('click', () => { isLight = !isLight; applyTheme(); });

// Navigation & Search
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.calc-section');
navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        navBtns.forEach(b => b.classList.remove('active')); sections.forEach(s => s.classList.remove('active'));
        btn.classList.add('active'); document.getElementById(btn.getAttribute('data-target')).classList.add('active');
        if(window.innerWidth <= 900) document.getElementById('sidebar').classList.remove('open');
    });
});
document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('calcSearch').addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase();
    navBtns.forEach(btn => btn.style.display = btn.textContent.toLowerCase().includes(text) ? 'flex' : 'none');
});

function showToast(key) {
    const t = document.getElementById('toast');
    t.textContent = translations[currentLang][key] || key;
    t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3000);
}

// --- 2. Calculators Logic ---

// 1. Basic
let basicEq = "";
const bRes = document.getElementById('basic-result'), bHist = document.getElementById('basic-history');
function appendBasic(v) { basicEq += v; bRes.textContent = basicEq; }
function clearBasic() { basicEq = ""; bRes.textContent = "0"; bHist.textContent = ""; }
function deleteBasic() { basicEq = basicEq.slice(0, -1); bRes.textContent = basicEq || "0"; }
function calculateBasic() {
    try {
        let res = new Function('return ' + basicEq.replace(/×/g, '*').replace(/÷/g, '/'))();
        if(!isFinite(res)) throw "E";
        res = Math.round(res * 1e8) / 1e8;
        bHist.textContent = basicEq + " ="; bRes.textContent = res; basicEq = res.toString();
    } catch { showToast('err'); basicEq=""; bRes.textContent="Error"; }
}

// 2. Scientific
let sciEq = ""; const sRes = document.getElementById('sci-result');
function appendSci(v) { sciEq += v; sRes.textContent = sciEq; }
function clearSci() { sciEq = ""; sRes.textContent = "0"; }
function sciFunc(f) {
    try {
        let v = parseFloat(sciEq || sRes.textContent);
        if(f==='pi') { sciEq += Math.PI.toFixed(4); sRes.textContent = sciEq; return; }
        if(f==='e') { sciEq += Math.E.toFixed(4); sRes.textContent = sciEq; return; }
        if(isNaN(v)) throw "E"; let r=0;
        switch(f){ case 'sin':r=Math.sin(v);break; case 'cos':r=Math.cos(v);break; case 'tan':r=Math.tan(v);break; case 'log':r=Math.log10(v);break; case 'sqrt':r=Math.sqrt(v);break; case 'square':r=v*v;break; }
        r = Math.round(r * 1e8) / 1e8; sRes.textContent = r; sciEq = r.toString();
    } catch { showToast('err'); }
}
function calculateSci() {
    try { let res = new Function('return ' + sciEq)(); res = Math.round(res*1e8)/1e8; sRes.textContent = res; sciEq = res.toString(); } 
    catch { showToast('err'); }
}

// 3. BMI
function calcBMI() {
    const w = parseFloat(document.getElementById('bmi-w').value), h = parseFloat(document.getElementById('bmi-h').value)/100;
    if(!w || !h) return showToast('err');
    const bmi = (w/(h*h)).toFixed(1);
    document.getElementById('bmi-val').textContent = bmi;
    let s = "Normal", c = "var(--success)";
    if(bmi<18.5){s="Underweight";c="#eab308"} else if(bmi>=25&&bmi<30){s="Overweight";c="#f97316"} else if(bmi>=30){s="Obese";c="var(--danger)"}
    const st = document.getElementById('bmi-status'); st.textContent = s; st.style.color = c;
    document.getElementById('bmi-res-box').style.display='block';
}

// 4. Age
function calcAge() {
    const dob = new Date(document.getElementById('age-dob').value);
    if(isNaN(dob)) return showToast('err');
    const diff = new Date() - dob.getTime();
    const age = new Date(diff);
    document.getElementById('age-val').textContent = Math.abs(age.getUTCFullYear() - 1970) + " Years, " + age.getUTCMonth() + " Months";
    document.getElementById('age-res-box').style.display='block';
}

// 5. Discount
function calcDiscount() {
    const p = parseFloat(document.getElementById('disc-price').value), d = parseFloat(document.getElementById('disc-perc').value);
    if(!p || !d) return showToast('err');
    const saved = (p * d / 100);
    document.getElementById('disc-saved').textContent = saved.toFixed(2);
    document.getElementById('disc-final').textContent = (p - saved).toFixed(2);
    document.getElementById('disc-res-box').style.display='block';
}

// 6. Tip
function calcTip() {
    const b = parseFloat(document.getElementById('tip-bill').value), t = parseFloat(document.getElementById('tip-perc').value), p = parseInt(document.getElementById('tip-people').value)||1;
    if(!b || !t) return showToast('err');
    const tipTotal = b * (t/100);
    document.getElementById('tip-pp').textContent = (tipTotal / p).toFixed(2);
    document.getElementById('tip-total').textContent = ((b + tipTotal) / p).toFixed(2);
    document.getElementById('tip-res-box').style.display='block';
}

// 7. Percentage
function calcPerc() {
    const x = parseFloat(document.getElementById('perc-x').value), y = parseFloat(document.getElementById('perc-y').value);
    if(isNaN(x) || isNaN(y)) return showToast('err');
    document.getElementById('perc-res').textContent = ((x / 100) * y).toFixed(2);
    document.getElementById('perc-res-box').style.display='block';
}

// 8. Temperature (C, F, K)
function convertTemp() {
    let v = parseFloat(document.getElementById('temp-val').value), f = document.getElementById('temp-from').value, t = document.getElementById('temp-to').value;
    if(isNaN(v)) return showToast('err');
    let c = v;
    if(f==='F') c = (v-32)*5/9; else if(f==='K') c = v-273.15;
    let r = c;
    if(t==='F') r = (c*9/5)+32; else if(t==='K') r = c+273.15;
    document.getElementById('temp-res').value = r.toFixed(2);
}

// 9. Length (m base)
function convertLength() {
    const rates = { m:1, km:1000, cm:0.01, mi:1609.34, ft:0.3048 };
    let v = parseFloat(document.getElementById('len-val').value), f = document.getElementById('len-from').value, t = document.getElementById('len-to').value;
    if(isNaN(v)) return showToast('err');
    document.getElementById('len-res').value = ((v * rates[f]) / rates[t]).toFixed(4);
}

// 10. Weight (kg base)
function convertWeight() {
    const rates = { kg:1, g:0.001, lb:0.453592, oz:0.0283495 };
    let v = parseFloat(document.getElementById('wei-val').value), f = document.getElementById('wei-from').value, t = document.getElementById('wei-to').value;
    if(isNaN(v)) return showToast('err');
    document.getElementById('wei-res').value = ((v * rates[f]) / rates[t]).toFixed(4);
}

// 11. Loan / EMI
function calcEMI() {
    const p = parseFloat(document.getElementById('loan-amt').value), r = parseFloat(document.getElementById('loan-rate').value)/(12*100), n = parseInt(document.getElementById('loan-months').value);
    if(!p || !r || !n) return showToast('err');
    const emi = (p * r * Math.pow(1+r, n)) / (Math.pow(1+r, n) - 1);
    document.getElementById('loan-emi').textContent = emi.toFixed(2);
    document.getElementById('loan-total').textContent = (emi * n).toFixed(2);
    document.getElementById('loan-res-box').style.display='block';
}

// 12. Date Diff
function calcDateDiff() {
    const d1 = new Date(document.getElementById('date-start').value), d2 = new Date(document.getElementById('date-end').value);
    if(isNaN(d1)||isNaN(d2)) return showToast('err');
    const days = Math.abs(d2-d1)/(1000*60*60*24);
    document.getElementById('date-res').textContent = days + " Days";
    document.getElementById('date-res-box').style.display='block';
}

// 13. Base Converter
function convertBase(type) {
    let dec = document.getElementById('base-dec'), bin = document.getElementById('base-bin'), hex = document.getElementById('base-hex');
    try {
        if(type==='dec' && dec.value) { let v = parseInt(dec.value, 10); bin.value = v.toString(2); hex.value = v.toString(16).toUpperCase(); }
        else if(type==='bin' && bin.value) { let v = parseInt(bin.value, 2); dec.value = v; hex.value = v.toString(16).toUpperCase(); }
        else if(type==='hex' && hex.value) { let v = parseInt(hex.value, 16); dec.value = v; bin.value = v.toString(2); }
    } catch {}
}

// 14. Password Gen
function generatePass() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let len = parseInt(document.getElementById('pass-len').value) || 12;
    if(len<8) len=8; if(len>32) len=32;
    let pass = ""; for(let i=0; i<len; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
    document.getElementById('pass-res').textContent = pass;
}

// 15. Random Number
function generateRandom() {
    const min = parseInt(document.getElementById('rand-min').value), max = parseInt(document.getElementById('rand-max').value);
    if(isNaN(min) || isNaN(max) || min>=max) return showToast('err');
    document.getElementById('rand-res').textContent = Math.floor(Math.random() * (max - min + 1)) + min;
    document.getElementById('rand-res-box').style.display='block';
}

// 16. Word Count
function countWords() {
    const txt = document.getElementById('word-text').value;
    document.getElementById('wc-chars').textContent = txt.length;
    document.getElementById('wc-words').textContent = txt.trim() === "" ? 0 : txt.trim().split(/\s+/).length;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    applyTheme(); setLang(currentLang);
});