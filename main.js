let numbersOfTries = 6;
let numbersOfLetters = 6;
let currentTry = 1;
let numberOfHints = 3;
let wordToGuess = "";
let currentWordHint = ""; 
let currentLang = "en"; 

const translations = {
    en: {
        gameTitle: "Guess the Word",
        categoryLabel: "Category:",
        try: "Try",
        check: "Check Word",
        hint: "Hints",
        restart: "Start Over",
        keyColorsTitle: "Key Colors",
        correctSpot: "Letter Is Correct and In Place",
        wrongSpot: "Letter Is Correct But Not In Place",
        wrongLetter: "Letter Is Wrong",
        footer: "Guess the Word - game created by Mohameed CS",
        win: "Congratulations! You've guessed the word! 🎉, the word is",
        lose: "Game Over! The correct word was",
        luck: "Better luck next time! 💪"
    },
    ar: {
        gameTitle: "خمن الكلمة",
        categoryLabel: "التصنيف:",
        try: "محاولة",
        check: "تحقق",
        hint: "تلميح",
        restart: "ابدأ من جديد",
        keyColorsTitle: "دليل الألوان",
        correctSpot: "الحرف صحيح وفي مكانه",
        wrongSpot: "الحرف صحيح ولكن في مكان خطأ",
        wrongLetter: "الحرف غير موجود",
        footer: "خمن الكلمة - تم التطوير بواسطة Mohameed CS",
        win: "مبروك! لقد خمنت الكلمة الصحيحة! 🎉، الكلمة هي",
        lose: "انتهت اللعبة! الكلمة الصحيحة كانت",
        luck: "حظاً أوفر في المرة القادمة! 💪"
    }
};

const rawWordsEn = ["abroad", "accept", "access", "across", "acting", "action", "active", "actual", "advice", "advise", "affect", "afford", "afraid", "agency", "agenda", "almost", "always", "amount", "animal", "annual", "answer", "anyone", "anyway", "appeal", "appear", "arrive", "artist", "aspect", "assess", "assist", "assume", "attack", "attend", "august", "author", "avenue", "backed", "barely", "battle", "beauty", "became", "become", "before", "behalf", "behind", "belief", "belong", "beside", "better", "beyond", "bishop", "border", "bottle", "bottom", "bought", "branch", "breath", "bridge", "bright", "broken", "budget", "burden", "bureau", "button", "camera", "cancer", "cannot", "canvas", "career", "carpet", "caught", "center", "centre", "chance", "change", "charge", "choice", "choose", "church", "circle", "client", "closed", "closer", "coffee", "column", "combat", "coming", "common", "comply", "convey", "cooler", "corner", "costly", "county", "couple", "course", "covers", "create", "credit", "crisis", "custom", "damage", "danger", "dealer", "debate", "decade", "decide", "defeat", "defend", "define", "degree", "demand", "depend", "deputy", "desert", "design", "desire", "detail", "detect", "device", "differ", "dinner", "direct", "doctor", "dollar", "domain", "double", "driven", "driver", "during", "easily", "eating", "editor", "effect", "effort", "either", "eleven", "emerge", "empire", "employ", "enable", "ending", "energy", "engage", "engine", "enough", "ensure", "entire", "entity", "equity", "escape", "estate", "ethnic", "exceed", "except", "excess", "expand", "expect", "expert", "export", "extend", "extent", "fabric", "factor", "failed", "fairly", "family", "famous", "father", "fellow", "female", "figure", "finger", "finish", "fiscal", "flight", "flying", "follow", "forced", "forest", "forget", "formal", "format", "former", "foster", "fought", "fourth", "freeze", "french", "friend", "fringe", "frozen", "future", "garage", "garden", "garlic", "gather", "gender", "gentle", "german", "global", "golden", "ground", "growth", "guilty", "handle", "happen", "hardly", "health", "heaven", "height", "hidden", "holder", "honest", "horror", "humble", "hunger", "impact", "import", "income"];

const wordsEn = rawWordsEn.map(word => {
    if(["animal", "rabbit", "lion"].includes(word)) return { word: word, hint: "Animals" };
    if(["coffee", "dinner", "eating", "garlic"].includes(word)) return { word: word, hint: "Food & Drink" };
    if(["doctor", "editor", "driver", "artist"].includes(word)) return { word: word, hint: "Jobs" };
    if(["father", "family", "friend"].includes(word)) return { word: word, hint: "People" };
    return { word: word, hint: "General Vocabulary" };
});

const wordsAr = [
    { word: "استخرج", hint: "أفعال / Verbs" }, { word: "استعلم", hint: "أفعال / Verbs" }, { word: "استنتج", hint: "أفعال / Verbs" }, 
    { word: "استخدم", hint: "أفعال / Verbs" }, { word: "استقبل", hint: "أفعال / Verbs" }, { word: "استهدف", hint: "أفعال / Verbs" },
    { word: "استرجع", hint: "أفعال / Verbs" }, { word: "استبعد", hint: "أفعال / Verbs" }, { word: "استبدل", hint: "أفعال / Verbs" },
    { word: "استكمل", hint: "أفعال / Verbs" }, { word: "استنشق", hint: "أفعال / Verbs" }, { word: "استبشر", hint: "أفعال / Verbs" },
    
    { word: "يتعامل", hint: "أفعال مضارعة / Actions" }, { word: "يتجاهل", hint: "أفعال مضارعة / Actions" }, { word: "يتناقش", hint: "أفعال مضارعة / Actions" },
    { word: "يتسابق", hint: "أفعال مضارعة / Actions" }, { word: "يتكاثر", hint: "أفعال مضارعة / Actions" }, { word: "يتزايد", hint: "أفعال مضارعة / Actions" },
    { word: "يتعلم", hint: "أفعال مضارعة / Actions" }, { word: "يتدرب", hint: "أفعال مضارعة / Actions" },

    { word: "مفاتيح", hint: "جمع تكسير / Plurals" }, { word: "مصابيح", hint: "جمع تكسير / Plurals" }, { word: "عصافير", hint: "طيور / Birds" },
    { word: "قوانين", hint: "جمع / Plurals" }, { word: "عناوين", hint: "جمع / Plurals" }, { word: "فناجين", hint: "أدوات / Tools" },
    { word: "فساتين", hint: "ملابس / Clothes" }, { word: "دلافين", hint: "حيوانات بحرية / Sea Animals" }, { word: "براكين", hint: "طبيعة / Nature" },

    { word: "متعاون", hint: "صفات / Adjectives" }, { word: "متفائل", hint: "صفات / Adjectives" }, { word: "متكامل", hint: "صفات / Adjectives" },
    { word: "متسامح", hint: "صفات / Adjectives" }, { word: "متواضع", hint: "صفات / Adjectives" }, { word: "متميزة", hint: "صفات / Adjectives" },

    { word: "برتقال", hint: "فواكه / Fruits" }, { word: "أناناس", hint: "فواكه / Fruits" }, { word: "فراولة", hint: "فواكه / Fruits" },
    { word: "ليمونة", hint: "فواكه / Fruits" }, { word: "زيتونة", hint: "نباتات / Plants" }, { word: "بطاطس", hint: "خضار / Vegetables" },
    { word: "بقدونس", hint: "خضار / Vegetables" }, { word: "ريحانة", hint: "نباتات / Plants" }, { word: "ياسمين", hint: "زهور / Flowers" },
    
    { word: "عنكبوت", hint: "حشرات / Insects" }, { word: "أخطبوط", hint: "حيوانات بحرية / Sea Animals" }, { word: "ديناصور", hint: "حيوانات منقرضة" },
    { word: "تمساحه", hint: "زواحف / Reptiles" }, { word: "زرافات", hint: "حيوانات / Animals" },

    { word: "كمبيوتر", hint: "تكنولوجيا / Tech" }, { word: "إنترنت", hint: "تكنولوجيا / Tech" }, { word: "تلفازك", hint: "أجهزة / Devices" },
    { word: "مستقبل", hint: "زمن / Time" }, { word: "ذكريات", hint: "حياة / Life" }
];


const toggleBtn = document.querySelector(".lang-toggle");
let messageArea = document.querySelector(".message");
const getHintButton = document.querySelector(".hint");
const restartButton = document.querySelector(".restart");
const guessButton = document.querySelector(".check");
const categoryTextDisplay = document.querySelector(".category-text"); 

toggleBtn.addEventListener("click", toggleLanguage);
getHintButton.addEventListener("click", getHint);
restartButton.addEventListener("click", startOver);
guessButton.addEventListener("click", hanadleGuesses);

window.onload = function() {
    updateUIText();
    pickWord();
    generateInput();
};


function toggleLanguage() {
    currentLang = currentLang === "en" ? "ar" : "en";
    
    if (currentLang === "ar") {
        document.body.classList.add("rtl");
        document.documentElement.setAttribute("lang", "ar");
        document.documentElement.setAttribute("dir", "rtl");
    } else {
        document.body.classList.remove("rtl");
        document.documentElement.setAttribute("lang", "en");
        document.documentElement.setAttribute("dir", "ltr");
    }

    updateUIText();
    startOver();
}

function updateUIText() {
    const t = translations[currentLang];
    
    document.querySelectorAll("[data-lang-key]").forEach(element => {
        const key = element.getAttribute("data-lang-key");
        if (t[key]) {
            element.textContent = t[key];
        }
    });

    document.querySelector(".hint").innerHTML = `<span>${numberOfHints}</span> ${t.hint}`;
    toggleBtn.textContent = currentLang === "en" ? "العربية" : "English";
}

function pickWord() {
    const wordList = currentLang === "en" ? wordsEn : wordsAr;
    const randomObj = wordList[Math.floor(Math.random() * wordList.length)];
    
    wordToGuess = randomObj.word.toLowerCase();
    currentWordHint = randomObj.hint;
    categoryTextDisplay.textContent = currentWordHint;
}

function generateInput() {
    const inputContainer = document.querySelector(".inputs");
    inputContainer.innerHTML = "";

    const t = translations[currentLang];

    for (let i = 1; i <= numbersOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`Try-${i}`);
        tryDiv.innerHTML = `<span>${t.try} ${i}</span>`;

        if (i !== 1) tryDiv.classList.add("disabled-inputs");

        for (let j = 1; j <= numbersOfLetters; j++) {
            const input = document.createElement("input");
            input.type = "text";
            input.id = `guess-${i}-letter-${j}`;
            input.setAttribute("maxlength", "1");
            tryDiv.appendChild(input);
        }

        inputContainer.appendChild(tryDiv);
    }
    
    inputContainer.children[0].children[1].focus();

    const inputsInDisabledDiv = document.querySelectorAll(".disabled-inputs input");
    inputsInDisabledDiv.forEach((input) => (input.disabled = true));

    const inputs = document.querySelectorAll("input");
    inputs.forEach((input, index) => {
        
        input.addEventListener("input", function() {
            this.value = this.value.toUpperCase(); 
            
            const nextInput = inputs[index + 1];
            if (nextInput && !nextInput.disabled && this.value !== "") {
                nextInput.focus();
            }
        });

        input.addEventListener("keydown", function(event) {
            const currentIndex = Array.from(inputs).indexOf(event.target);
            
            if (event.key === "ArrowRight") {
                const nextIndex = currentLang === "ar" ? currentIndex - 1 : currentIndex + 1;
                if (nextIndex >= 0 && nextIndex < inputs.length && !inputs[nextIndex].disabled) {
                    inputs[nextIndex].focus();
                }
            }
            
            if (event.key === "ArrowLeft") {
                const nextIndex = currentLang === "ar" ? currentIndex + 1 : currentIndex - 1;
                if (nextIndex >= 0 && nextIndex < inputs.length && !inputs[nextIndex].disabled) {
                    inputs[nextIndex].focus();
                }
            }

            if (event.key === "Backspace") {
                const currentInput = inputs[currentIndex];
                const prevInput = inputs[currentIndex - 1]; 
                if (currentInput.value !== "") {
                    currentInput.value = "";
                } else if (prevInput && !prevInput.disabled) {
                    prevInput.focus();
                    prevInput.value = "";
                }
            }
        });
    });
}

// هذه الدالة تم إعادة كتابتها بالكامل لحل مشكلة تكرار الحروف
function hanadleGuesses() {
    let successGuess = true;
    const t = translations[currentLang];
    
    // 1. حساب تكرار كل حرف في الكلمة الأصلية
    // إذا كانت الكلمة "برتقال"، النتيجة تكون: {ب:1, ر:1, ت:1, ق:1, ا:1, ل:1}
    let letterCounts = {};
    for (let char of wordToGuess) {
        letterCounts[char] = (letterCounts[char] || 0) + 1;
    }

    const currentInputs = [];
    // تجميع مدخلات المحاولة الحالية
    for (let i = 1; i <= numbersOfLetters; i++) {
        currentInputs.push(document.querySelector(`#guess-${currentTry}-letter-${i}`));
    }

    // 2. الجولة الأولى: التحقق من الحروف الصحيحة في المكان الصحيح (الأخضر)
    // First Pass: Check Correct Position (Greens)
    currentInputs.forEach((input, index) => {
        const letter = input.value.toLowerCase();
        const actualLetter = wordToGuess[index];

        if (letter === actualLetter) {
            input.classList.add("yes-in-place");
            letterCounts[letter]--; // نخصم الحرف من الرصيد
            input.dataset.status = "handled"; // نضع علامة أن هذا الحقل تم معالجته
        }
    });

    // 3. الجولة الثانية: التحقق من الحروف في المكان الخطأ (البرتقالي) أو الخطأ (الرمادي)
    // Second Pass: Check Wrong Position (Yellows) vs Wrong (Grays)
    currentInputs.forEach((input, index) => {
        // إذا تمت معالجة الحرف كـ "أخضر" نتجاوزه
        if (input.dataset.status === "handled") return;

        const letter = input.value.toLowerCase();
        
        // إذا كان الحرف موجود في الكلمة ولدينا رصيد متبقي له > 0
        if (letter !== "" && letterCounts[letter] > 0) {
            input.classList.add("not-in-place");
            letterCounts[letter]--; // نخصم من الرصيد لكي لا يُحسب مرة أخرى لحرف إضافي خطأ
            successGuess = false;
        } else {
            input.classList.add("no");
            successGuess = false;
        }
    });

    // بقية المنطق للفوز والخسارة كما هو
    if (successGuess) {
        messageArea.innerHTML = `${t.win} <span>${wordToGuess}</span>`;
        
        const allInputs = document.querySelectorAll("input");
        allInputs.forEach(input => input.disabled = true);
        
        guessButton.disabled = true;
        getHintButton.disabled = true;

    } else {
        document.querySelector(`.Try-${currentTry}`).classList.add("disabled-inputs");
        const currentTryInputs = document.querySelectorAll(`.Try-${currentTry} input`);
        currentTryInputs.forEach((input) => (input.disabled = true));

        currentTry++;

        const nextTryDiv = document.querySelector(`.Try-${currentTry}`);
        
        if (nextTryDiv) {
            nextTryDiv.classList.remove("disabled-inputs");
            const nextTryInputs = document.querySelectorAll(`.Try-${currentTry} input`);
            nextTryInputs.forEach((input) => (input.disabled = false));
            nextTryDiv.children[1].focus();
        } else {
            guessButton.disabled = true;
            getHintButton.disabled = true;
            messageArea.innerHTML = `${t.lose} <span>${wordToGuess}</span>. ${t.luck}`;
        }
    }
}

function getHint() {
    if (numberOfHints > 0) {
        const enabledInputs = document.querySelectorAll("input:not(:disabled)");
        const emptyEnabledInputs = Array.from(enabledInputs).filter(input => input.value === "");

        if (emptyEnabledInputs.length > 0) {
            numberOfHints--;
            const hintText = translations[currentLang].hint;
            document.querySelector(".hint").innerHTML = `<span>${numberOfHints}</span> ${hintText}`;

            const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
            const randomInput = emptyEnabledInputs[randomIndex];
            const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
            
            if (indexToFill !== -1) {
                randomInput.value = wordToGuess[indexToFill].toUpperCase();
            }
        }
    }
    
    if (numberOfHints === 0) {
        getHintButton.disabled = true;
    }
}

function startOver() {
    currentTry = 1;
    numberOfHints = 3;
    messageArea.innerHTML = "";
    
    guessButton.disabled = false;
    getHintButton.disabled = false;
    
    const t = translations[currentLang];
    document.querySelector(".hint").innerHTML = `<span>${numberOfHints}</span> ${t.hint}`;

    pickWord();
    generateInput();
}