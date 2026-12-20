// Ayushkarma Auspiciousness Checker

// Language State
let currentLang = 'kn';

// Translations
const TRANSLATIONS = {
    en: {
        title: "Kshoura",
        subtitle: "Ayushkarma Panchanga",
        today: "Today",
        loading: "Loading...",
        thithi: "Thithi",
        nakshatra: "Nakshatra",
        vasara: "Vasara",
        uttamaLeg: "Uttama (3 match)",
        madhyamaLeg: "Madhyama (2 match)",
        adhamaLeg: "Adhama (1 match)",
        varjyaLeg: "Varjya (0 match)",
        upcomingTitle: "📅 Upcoming Auspicious Days",
        upcomingSubtitle: "Best days for Kshoura in the next 15 days",
        emergencyOptions: "⚠️ Emergency Options (Adhama - 1 match)",
        source: "Data source:",
        noData: "No auspicious days found in the next 15 days",
        noAdhama: "No Adhama days in the next 15 days",

        // Tabs
        tabToday: "Today",
        tabImportant: "Important Dates",
        tabEkadashi: "Ekadashi",

        // Dharmashastra
        dharmashastraLabel: "Dharmashastra Details",

        // Important Dates
        importantDatesTitle: "🪔 Important Dates",
        importantDatesSubtitle: "Special days according to Dharmashastra",
        noImportantDates: "No important dates in this period",

        // Ekadashi
        ekadashiTitle: "🙏 Ekadashi Tithis",
        ekadashiSubtitle: "Upcoming Ekadashi days",
        noEkadashi: "No Ekadashi days found",
        ekadashiTag: "Ekadashi",

        // Ratings
        Uttama: "Uttama",
        Madhyama: "Madhyama",
        Adhama: "Adhama",
        Varjya: "Varjya",

        // Descriptions
        desc_Uttama: "Excellent for hair cutting!",
        desc_Madhyama: "Good day for hair cutting",
        desc_Adhama: "Acceptable, but not ideal",
        desc_Varjya: "Avoid hair cutting today",
        desc_EkadashiBarred: "Kshoura is completely prohibited on Ekadashi",

        // Match status
        matched: "matched"
    },
    kn: {
        title: "ಕ್ಷೌರ",
        subtitle: "ಆಯುಷ್ಕರ್ಮ ಪಂಚಾಂಗ",
        today: "ಇಂದು",
        loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
        thithi: "ತಿಥಿ",
        nakshatra: "ನಕ್ಷತ್ರ",
        vasara: "ವಾರ",
        uttamaLeg: "ಉತ್ತಮ (3 ಹೊಂದಾಣಿಕೆ)",
        madhyamaLeg: "ಮಧ್ಯಮ (2 ಹೊಂದಾಣಿಕೆ)",
        adhamaLeg: "ಅಧಮ (1 ಹೊಂದಾಣಿಕೆ)",
        varjyaLeg: "ವರ್ಜ್ಯ (0 ಹೊಂದಾಣಿಕೆ)",
        upcomingTitle: "📅 ಮುಂಬರುವ ಶುಭ ದಿನಗಳು",
        upcomingSubtitle: "ಮುಂದಿನ 15 ದಿನಗಳಲ್ಲಿ ಕ್ಷೌರಕ್ಕೆ ಉತ್ತಮ ದಿನಗಳು",
        emergencyOptions: "⚠️ ತುರ್ತು ಆಯ್ಕೆಗಳು (ಅಧಮ - 1 ಹೊಂದಾಣಿಕೆ)",
        source: "ಮಾಹಿತಿ ಮೂಲ:",
        noData: "ಮುಂದಿನ 15 ದಿನಗಳಲ್ಲಿ ಯಾವುದೇ ಶುಭ ದಿನಗಳಿಲ್ಲ",
        noAdhama: "ಮುಂದಿನ 15 ದಿನಗಳಲ್ಲಿ ಅಧಮ ದಿನಗಳಿಲ್ಲ",

        // Tabs
        tabToday: "ಇಂದು",
        tabImportant: "ಮಹತ್ವದ ದಿನಗಳು",
        tabEkadashi: "ಏಕಾದಶಿ",

        // Dharmashastra
        dharmashastraLabel: "ಧರ್ಮಶಾಸ್ತ್ರ ವಿವರಗಳು",

        // Important Dates
        importantDatesTitle: "🪔 ಮಹತ್ವದ ದಿನಗಳು",
        importantDatesSubtitle: "ಧರ್ಮಶಾಸ್ತ್ರದ ಪ್ರಕಾರ ವಿಶೇಷ ದಿನಗಳು",
        noImportantDates: "ಈ ಅವಧಿಯಲ್ಲಿ ಮಹತ್ವದ ದಿನಗಳಿಲ್ಲ",

        // Ekadashi
        ekadashiTitle: "🙏 ಏಕಾದಶಿ ತಿಥಿಗಳು",
        ekadashiSubtitle: "ಮುಂಬರುವ ಏಕಾದಶಿ ದಿನಗಳು",
        noEkadashi: "ಏಕಾದಶಿ ದಿನಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
        ekadashiTag: "ಏಕಾದಶಿ",

        // Ratings
        Uttama: "ಉತ್ತಮ",
        Madhyama: "ಮಧ್ಯಮ",
        Adhama: "ಅಧಮ",
        Varjya: "ವರ್ಜ್ಯ",

        // Descriptions
        desc_Uttama: "ಕ್ಷೌರಕ್ಕೆ ಅತ್ಯುತ್ತಮ ದಿನ!",
        desc_Madhyama: "ಕ್ಷೌರಕ್ಕೆ ಒಳ್ಳೆಯ ದಿನ",
        desc_Adhama: "ಪರವಾಗಿಲ್ಲ, ಆದರೆ ಶ್ರೇಷ್ಠವಲ್ಲ",
        desc_Varjya: "ಇಂದು ಕ್ಷೌರ ಮಾಡಿಸಬಾರದು",
        desc_EkadashiBarred: "ಏಕಾದಶಿಯಂದು ಕ್ಷೌರ ಸಂಪೂರ್ಣ ನಿಷಿದ್ಧ",

        // Match status
        matched: "ಹೊಂದಾಣಿಕೆ"
    },
    // Panchanga Terms (Mapping to Kannada)
    terms: {
        // Thithis
        'Prathama': 'ಪ್ರಥಮ', 'Pratipada': 'ಪ್ರಥಮ',
        'Dvitiya': 'ದ್ವಿತೀಯ', 'Dwitiya': 'ದ್ವಿತೀಯ', 'Dwithiya': 'ದ್ವಿತೀಯ',
        'Tritiya': 'ತೃತೀಯ', 'Thrithiya': 'ತೃತೀಯ', 'Triteeya': 'ತೃತೀಯ',
        'Chaturthi': 'ಚತುರ್ಥಿ', 'Chathurthi': 'ಚತುರ್ಥಿ',
        'Panchami': 'ಪಂಚಮಿ',
        'Shashthi': 'ಷಷ್ಠಿ', 'Shashti': 'ಷಷ್ಠಿ',
        'Saptami': 'ಸಪ್ತಮಿ', 'Sapthami': 'ಸಪ್ತಮಿ',
        'Ashtami': 'ಅಷ್ಟಮಿ',
        'Navami': 'ನವಮಿ',
        'Dashami': 'ದಶಮಿ',
        'Ekadashi': 'ಏಕಾದಶಿ', 'Ekadasi': 'ಏಕಾದಶಿ',
        'Dwadashi': 'ದ್ವಾದಶಿ', 'Dvadashi': 'ದ್ವಾದಶಿ',
        'Trayodashi': 'ತ್ರಯೋದಶಿ', 'Trayodasi': 'ತ್ರಯೋದಶಿ',
        'Chaturdashi': 'ಚತುರ್ದಶಿ', 'Chaturdasi': 'ಚತುರ್ದಶಿ',
        'Purnima': 'ಹುಣ್ಣಿಮೆ', 'Poornima': 'ಹುಣ್ಣಿಮೆ',
        'Amavasya': 'ಅಮಾವಾಸ್ಯೆ', 'Amavasi': 'ಅಮಾವಾಸ್ಯೆ',

        // Weekdays
        'Ravivara': 'ಭಾನುವಾರ', 'Ravi': 'ಭಾನುವಾರ', 'Sunday': 'ಭಾನುವಾರ',
        'Somavara': 'ಸೋಮವಾರ', 'Soma': 'ಸೋಮವಾರ', 'Monday': 'ಸೋಮವಾರ',
        'Mangalavara': 'ಮಂಗಳವಾರ', 'Mangala': 'ಮಂಗಳವಾರ', 'Tuesday': 'ಮಂಗಳವಾರ',
        'Budhavara': 'ಬುಧವಾರ', 'Budha': 'ಬುಧವಾರ', 'Wednesday': 'ಬುಧವಾರ',
        'Guruvara': 'ಗುರುವಾರ', 'Guru': 'ಗುರುವಾರ', 'Thursday': 'ಗುರುವಾರ',
        'Shukravara': 'ಶುಕ್ರವಾರ', 'Shukra': 'ಶುಕ್ರವಾರ', 'Friday': 'ಶುಕ್ರವಾರ',
        'Shanivara': 'ಶನಿವಾರ', 'Shani': 'ಶನಿವಾರ', 'Saturday': 'ಶನಿವಾರ',

        // Nakshatras
        'Ashwini': 'ಅಶ್ವಿನಿ', 'Aswini': 'ಅಶ್ವಿನಿ',
        'Bharani': 'ಭರಣಿ',
        'Krittika': 'ಕೃತ್ತಿಕಾ', 'Kruttika': 'ಕೃತ್ತಿಕಾ',
        'Rohini': 'ರೋಹಿಣಿ',
        'Mrugashira': 'ಮೃಗಶಿರಾ', 'Mrigashira': 'ಮೃಗಶಿರಾ', 'Mrigashirsha': 'ಮೃಗಶಿರಾ',
        'Ardra': 'ಆರ್ದ್ರಾ', 'Arudra': 'ಆರ್ದ್ರಾ',
        'Punarvasu': 'ಪುನರ್ವಸು',
        'Pushya': 'ಪುಷ್ಯ', 'Pushyami': 'ಪುಷ್ಯ',
        'Ashlesha': 'ಆಶ್ಲೇಷ', 'Ashresha': 'ಆಶ್ಲೇಷ',
        'Magha': 'ಮಘಾ',
        'Purva Phalguni': 'ಪೂರ್ವ ಫಲ್ಗುಣಿ', 'Uttara Phalguni': 'ಉತ್ತರ ಫಲ್ಗುಣಿ',
        'Hasta': 'ಹಸ್ತ',
        'Chitta': 'ಚಿತ್ತಾ', 'Chitra': 'ಚಿತ್ತಾ', 'Chittaa': 'ಚಿತ್ತಾ',
        'Swati': 'ಸ್ವಾತಿ', 'Swathi': 'ಸ್ವಾತಿ',
        'Vishakha': 'ವಿಶಾಖ', 'Vishaka': 'ವಿಶಾಖ',
        'Anuradha': 'ಅನುರಾಧ',
        'Jyeshtha': 'ಜ್ಯೇಷ್ಠ', 'Jyesta': 'ಜ್ಯೇಷ್ಠ', 'Jyeshta': 'ಜ್ಯೇಷ್ಠ',
        'Moola': 'ಮೂಲ', 'Mula': 'ಮೂಲ',
        'Purvashadha': 'ಪೂರ್ವಾಷಾಢ', 'Uttarashadha': 'ಉತ್ತರಾಷಾಢ',
        'Shravana': 'ಶ್ರವಣ', 'Sravana': 'ಶ್ರವಣ',
        'Dhanista': 'ಧನಿಷ್ಠ', 'Dhanishta': 'ಧನಿಷ್ಠ', 'Dhanishtha': 'ಧನಿಷ್ಠ', 'Shravishtha': 'ಧನಿಷ್ಠ',
        'Shatabhisha': 'ಶತಭಿಷ', 'Shatabisha': 'ಶತಭಿಷ', 'Shatabhishak': 'ಶತಭಿಷ',
        'Purva Bhadrapada': 'ಪೂರ್ವಾಭಾದ್ರ', 'Purvabhadra': 'ಪೂರ್ವಾಭಾದ್ರ',
        'Uttara Bhadrapada': 'ಉತ್ತರಾಭಾದ್ರ', 'Uttarabhadra': 'ಉತ್ತರಾಭಾದ್ರ',
        'Revati': 'ರೇವತಿ', 'Revathi': 'ರೇವತಿ'
    },
    // Dharmashastra Event Translations
    dharmashastra: {
        // Punyadina / Aradhana
        'Sri Purandara Dasara Punyadina (Hampi)': 'ಶ್ರೀ ಪುರಂದರ ದಾಸರ ಪುಣ್ಯದಿನ (ಹಂಪಿ)',
        'Sri Sujayeendra Teerthara Aradhana (Mantrlaayam)': 'ಶ್ರೀ ಸುಜಯೇಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ (ಮಂತ್ರಾಲಯ)',
        'Sri Yogendra Teerthara Aradhana': 'ಶ್ರೀ ಯೋಗೇಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ',
        'Sri Yogendra Teerthara Aradhana (Srirangam)': 'ಶ್ರೀ ಯೋಗೇಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ (ಶ್ರೀರಂಗಂ)',
        'Sri Vyasaraja Aradhana (Navavrundavana)': 'ಶ್ರೀ ವ್ಯಾಸರಾಜ ಆರಾಧನೆ (ನವವೃಂದಾವನ)',
        'Sri Suyateendra Teerthara Mahasamaradhana (Mantralayam)': 'ಶ್ರೀ ಸುಯತೀಂದ್ರ ತೀರ್ಥರ ಮಹಾಸಮಾರಾಧನೆ (ಮಂತ್ರಾಲಯ)',
        'Sri Yaadavendra Teerthara Aradhana': 'ಶ್ರೀ ಯಾದವೇಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ',
        'Sri Yaadavendra Teerthara Aradhana (Mudumaala)': 'ಶ್ರೀ ಯಾದವೇಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ (ಮುಡುಮಾಲಾ)',
        'Sri Sudheendra Teerthara Aradhana': 'ಶ್ರೀ ಸುಧೀಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ',
        'Sri Sudheendra Teerthara Aradhana (Nanjanagudu)': 'ಶ್ರೀ ಸುಧೀಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ (ನಂಜನಗೂಡು)',
        'Sri Sudheendra Teerthara Aradhana (Navavrundavana)': 'ಶ್ರೀ ಸುಧೀಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ (ನವವೃಂದಾವನ)',
        'Sri Suprajnendra Teerthara Aradhana (Nanjanagudu)': 'ಶ್ರೀ ಸುಪ್ರಜ್ಞೇಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ (ನಂಜನಗೂಡು)',
        'Sri Pranesha Dasara Punyadina': 'ಶ್ರೀ ಪ್ರಾಣೇಶ ದಾಸರ ಪುಣ್ಯದಿನ',
        'Sri Guru Pranesha Dasara Punyadina (KasabaLingasuguru)': 'ಶ್ರೀ ಗುರು ಪ್ರಾಣೇಶ ದಾಸರ ಪುಣ್ಯದಿನ (ಕಸಬಾಲಿಂಗಸುಗೂರು)',
        'Sri Raghavendraswamy Aradhana (Mantralayam)': 'ಶ್ರೀ ರಾಘವೇಂದ್ರಸ್ವಾಮಿ ಆರಾಧನೆ (ಮಂತ್ರಾಲಯ)',
        'Sri Kanaka Dasara Punyadina (KasabaLingasuguru)': 'ಶ್ರೀ ಕನಕ ದಾಸರ ಪುಣ್ಯದಿನ (ಕಸಬಾಲಿಂಗಸುಗೂರು)',
        'Sri Kanaka Dasara Punyadina': 'ಶ್ರೀ ಕನಕ ದಾಸರ ಪುಣ್ಯದಿನ',
        'Sri Dheerendra Teerthara Aradhana (Hosaritti)': 'ಶ್ರೀ ಧೀರೇಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ (ಹೊಸರಿತ್ತಿ)',
        'Sri Vadiraja Aradhana (Sonda)': 'ಶ್ರೀ ವಾದಿರಾಜ ಆರಾಧನೆ (ಸೊಂಡಾ)',
        'Sri Vishnuteerthara aradhana (Madinooru)': 'ಶ್ರೀ ವಿಷ್ಣುತೀರ್ಥರ ಆರಾಧನೆ (ಮಾದಿನೂರು)',

        // Festivals and Events
        'Madwanavaratri Arambha': 'ಮಧ್ವನವರಾತ್ರಿ ಆರಂಭ',
        'Madwanavaratri Samaapti': 'ಮಧ್ವನವರಾತ್ರಿ ಸಮಾಪ್ತಿ',
        'Ratha Saptami': 'ರಥ ಸಪ್ತಮಿ',
        'Bheeshmashtami': 'ಭೀಷ್ಮಾಷ್ಟಮಿ',
        'Madhva Navami': 'ಮಧ್ವ ನವಮಿ',
        'Dhoolivandana': 'ಧೂಳಿವಂದನ',
        'Dashami Anishtana': 'ದಶಮಿ ಅನಿಷ್ಠಾನ',
        'Sarvesham Ekadashi': 'ಸರ್ವೇಷಾಂ ಏಕಾದಶಿ',
        'Guru vaibhotsava Arambha': 'ಗುರು ವೈಭೋತ್ಸವ ಆರಂಭ',
        'Guru vaibhotsava Arambha, Payovrataarambha': 'ಗುರು ವೈಭೋತ್ಸವ ಆರಂಭ, ಪಯೋವ್ರತಾರಂಭ',
        'Rayara Vardhanti': 'ರಾಯರ ವರ್ಧಂತಿ',
        'Rayara Pattabhisheka': 'ರಾಯರ ಪಟ್ಟಾಭಿಷೇಕ',
        'Holika Kaamadahana': 'ಹೋಳಿಕಾ ಕಾಮದಹನ',
        'Holi': 'ಹೋಳಿ',
        'Ugadi': 'ಯುಗಾದಿ',
        'MahaShivaratri': 'ಮಹಾಶಿವರಾತ್ರಿ',
        'MahaShivaratri, Sri Vishnuteerthara aradhana (Madinooru)': 'ಮಹಾಶಿವರಾತ್ರಿ, ಶ್ರೀ ವಿಷ್ಣುತೀರ್ಥರ ಆರಾಧನೆ (ಮಾದಿನೂರು)',
        'Sri Rama Navami': 'ಶ್ರೀ ರಾಮ ನವಮಿ',
        'Hanuma Jayanti': 'ಹನುಮ ಜಯಂತಿ',
        'Akshaya Tritiya': 'ಅಕ್ಷಯ ತೃತೀಯ',
        'Narasimha Jayanti': 'ನರಸಿಂಹ ಜಯಂತಿ',
        'Vaikuntha Ekadashi': 'ವೈಕುಂಠ ಏಕಾದಶಿ',
        'Makara Sankranti': 'ಮಕರ ಸಂಕ್ರಾಂತಿ',
        'Krishna Janmashtami': 'ಕೃಷ್ಣ ಜನ್ಮಾಷ್ಟಮಿ',
        'Ganesha Chaturthi': 'ಗಣೇಶ ಚತುರ್ಥಿ',
        'Navaratri Arambha': 'ನವರಾತ್ರಿ ಆರಂಭ',
        'Vijayadashami': 'ವಿಜಯದಶಮಿ',
        'Deepavali': 'ದೀಪಾವಳಿ',
        'Diwali': 'ದೀಪಾವಳಿ',
        'Payovrataarambhana': 'ಪಯೋವ್ರತಾರಂಭನ',
        'Payovrataarambha': 'ಪಯೋವ್ರತಾರಂಭ',
        'Payovrata Samaapti': 'ಪಯೋವ್ರತ ಸಮಾಪ್ತಿ',
        'Sri Dheerendra Teerthara Aradhana (Hosaritti), Payovrata Samaapti': 'ಶ್ರೀ ಧೀರೇಂದ್ರ ತೀರ್ಥರ ಆರಾಧನೆ (ಹೊಸರಿತ್ತಿ), ಪಯೋವ್ರತ ಸಮಾಪ್ತಿ',
        'Grastodaya Chandra Grahana': 'ಗ್ರಸ್ತೋದಯ ಚಂದ್ರ ಗ್ರಹಣ',
        'Grastodaya Chandra Grahana 6-26 pm to 6-47 Pm': 'ಗ್ರಸ್ತೋದಯ ಚಂದ್ರ ಗ್ರಹಣ ೬-೨೬ ಸಾಯಂ ರಿಂದ ೬-೪೭ ಸಾಯಂ',
        '.': '' // Ignore placeholder entries
    }
};

// Auspicious Criteria
const AUSPICIOUS = {
    thithi: [
        'dvitiya', 'tritiya', 'panchami', 'saptami', 'dashami', 'trayodashi'
    ],
    vasara: [
        'somavara', 'budhavara', 'guruvara'
    ],
    nakshatra: [
        'ashwini', 'mrugashira', 'punarvasu', 'pushya', 
        'hasta', 'chitta', 'swati', 'jyesta',
        'shravana', 'dhanista', 'shatabhisha', 'revati'
    ]
};

// Thithis on which Kshoura is completely prohibited, regardless of other matches
const PROHIBITED_THITHIS = ['ekadashi'];

// Normalization mappings for spelling variations
const NORMALIZE = {
    thithi: {
        'prathama': 'prathama', 'pratipada': 'prathama',
        'dvitiya': 'dvitiya', 'dwitiya': 'dvitiya', 'dwithiya': 'dvitiya', 'dwiteeya': 'dvitiya',
        'tritiya': 'tritiya', 'thrithiya': 'tritiya', 'truteeya': 'tritiya', 'triteeya': 'tritiya',
        'chaturthi': 'chaturthi', 'chathurthi': 'chaturthi',
        'panchami': 'panchami', 'panchmi': 'panchami',
        'shashthi': 'shashthi', 'shashti': 'shashthi',
        'saptami': 'saptami', 'sapthami': 'saptami',
        'ashtami': 'ashtami', 'ashtmi': 'ashtami',
        'navami': 'navami', 'navmi': 'navami',
        'dashami': 'dashami', 'dashmi': 'dashami',
        'ekadashi': 'ekadashi', 'ekadasi': 'ekadashi',
        'dwadashi': 'dwadashi', 'dvadashi': 'dwadashi',
        'trayodashi': 'trayodashi', 'trayodasi': 'trayodashi',
        'chaturdashi': 'chaturdashi', 'chaturdasi': 'chaturdashi',
        'purnima': 'purnima', 'poornima': 'purnima', 'hunnime': 'purnima',
        'amavasya': 'amavasya', 'amavasi': 'amavasya'
    },
    vasara: {
        'ravivara': 'ravivara', 'ravi': 'ravivara', 'sunday': 'ravivara',
        'somavara': 'somavara', 'soma': 'somavara', 'monday': 'somavara',
        'mangalavara': 'mangalavara', 'mangala': 'mangalavara', 'tuesday': 'mangalavara',
        'budhavara': 'budhavara', 'budha': 'budhavara', 'wednesday': 'budhavara',
        'guruvara': 'guruvara', 'guru': 'guruvara', 'thursday': 'guruvara',
        'shukravara': 'shukravara', 'shukra': 'shukravara', 'friday': 'shukravara', 'śukravara': 'shukravara',
        'shanivara': 'shanivara', 'shani': 'shanivara', 'saturday': 'shanivara', 'śanivara': 'shanivara'
    },
    nakshatra: {
        'ashwini': 'ashwini', 'aswini': 'ashwini',
        'bharani': 'bharani',
        'krittika': 'krittika', 'kruthika': 'krittika', 'kruttika': 'krittika',
        'rohini': 'rohini',
        'mrugashira': 'mrugashira', 'mrigashira': 'mrugashira', 'mrigashirsha': 'mrugashira',
        'ardra': 'ardra', 'arudra': 'ardra', 'ardhraa': 'ardra',
        'punarvasu': 'punarvasu',
        'pushya': 'pushya', 'pushyami': 'pushya',
        'ashlesha': 'ashlesha', 'ashresha': 'ashlesha',
        'magha': 'magha',
        'purva phalguni': 'purva phalguni', 'pubba': 'purva phalguni',
        'uttara phalguni': 'uttara phalguni', 'uttara': 'uttara phalguni',
        'hasta': 'hasta',
        'chitta': 'chitta', 'chitra': 'chitta', 'chittaa': 'chitta',
        'swati': 'swati', 'swathi': 'swati', 'swaati': 'swati',
        'vishakha': 'vishakha',
        'anuradha': 'anuradha',
        'jyesta': 'jyesta', 'jyeshta': 'jyesta', 'jyeshtha': 'jyesta',
        'moola': 'moola', 'mula': 'moola',
        'purvashadha': 'purvashadha', 'purva ashadha': 'purvashadha',
        'uttarashadha': 'uttarashadha', 'uttara ashadha': 'uttarashadha',
        'shravana': 'shravana', 'sravana': 'shravana', 'shravan': 'shravana',
        'dhanista': 'dhanista', 'dhanishta': 'dhanista', 'dhanishtha': 'dhanista', 'shravishtha': 'dhanista',
        'shatabhisha': 'shatabhisha', 'shatabhishak': 'shatabhisha', 'shatataraka': 'shatabhisha', 'shatabisha': 'shatabhisha',
        'purva bhadrapada': 'purva bhadrapada', 'purvabhadra': 'purva bhadrapada', 'purvaabhaadra': 'purva bhadrapada',
        'uttara bhadrapada': 'uttara bhadrapada', 'uttarabhadra': 'uttara bhadrapada', 'uttaraabhaadra': 'uttara bhadrapada',
        'revati': 'revati', 'revathi': 'revati'
    }
};

// Rating definitions
const RATINGS = {
    3: { name: 'Uttama', class: 'uttama', icon: '✅' },
    2: { name: 'Madhyama', class: 'madhyama', icon: '👍' },
    1: { name: 'Adhama', class: 'adhama', icon: '⚠️' },
    0: { name: 'Varjya', class: 'varjya', icon: '❌' }
};

// TRANSLATION HELPER FUNCTIONS
function t(key) {
    return TRANSLATIONS[currentLang][key] || key;
}

// Normalization helper for fuzzy matching
function cleanString(str) {
    return str.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents (Ś -> S)
        .replace(/aa/g, "a")
        .replace(/ee/g, "i")
        .replace(/oo/g, "u")
        .replace(/\s+/g, "");
}

// Levenshtein distance for fuzzy matching
function getLevenshteinDistance(a, b) {
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;

    const matrix = [];

    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1, // substitution
                    Math.min(
                        matrix[i][j - 1] + 1, // insertion
                        matrix[i - 1][j] + 1 // deletion
                    )
                );
            }
        }
    }

    return matrix[b.length][a.length];
}

function translateTerm(term) {
    // If English, return as is
    if (currentLang === 'en') return term;
    if (!term) return '-';

    // 1. Direct lookup
    if (TRANSLATIONS.terms[term]) return TRANSLATIONS.terms[term];

    // 2. Case-insensitive lookup
    const capitalTerm = term.charAt(0).toUpperCase() + term.slice(1).toLowerCase();
    if (TRANSLATIONS.terms[capitalTerm]) return TRANSLATIONS.terms[capitalTerm];

    // 3. Normalized lookup (clean accents and double vowels)
    // We iterate through keys to find a "clean" match
    const cleanInput = cleanString(term);
    const keys = Object.keys(TRANSLATIONS.terms);

    // First pass: Match cleaned versions
    for (const key of keys) {
        if (cleanString(key) === cleanInput) {
            return TRANSLATIONS.terms[key];
        }
    }

    // 4. Fuzzy lookup (Levenshtein)
    // Only if length is decent to avoid false positives on short words
    if (term.length > 3) {
        let bestMatch = null;
        let minDistance = Infinity;

        for (const key of keys) {
            const dist = getLevenshteinDistance(cleanInput, cleanString(key));
            if (dist < minDistance) {
                minDistance = dist;
                bestMatch = key;
            }
        }

        // Tolerance: 3 edits approx
        if (minDistance <= 3 && bestMatch) {
            return TRANSLATIONS.terms[bestMatch];
        }
    }

    // 5. Explicit mapping for common tricky ones
    if (term.includes('Śukravara')) return 'ಶುಕ್ರವಾರ';
    if (term.includes('Śanivara')) return 'ಶನಿವಾರ';
    if (term.includes('Uttaraabhaadra')) return 'ಉತ್ತರಾಭಾದ್ರ';

    return term; // Fallback
}

// Translate Dharmashastra event names
function translateDharmashastra(text) {
    if (!text) return '';

    // If English, return as is
    if (currentLang === 'en') return text;

    // Direct lookup
    if (TRANSLATIONS.dharmashastra[text]) {
        return TRANSLATIONS.dharmashastra[text];
    }

    // Try to find partial matches for complex entries
    const keys = Object.keys(TRANSLATIONS.dharmashastra);
    for (const key of keys) {
        if (text.includes(key) || key.includes(text)) {
            return TRANSLATIONS.dharmashastra[key];
        }
    }

    // Fuzzy match - clean and compare
    const cleanInput = text.toLowerCase().trim();
    for (const key of keys) {
        if (cleanInput === key.toLowerCase().trim()) {
            return TRANSLATIONS.dharmashastra[key];
        }
    }

    return text; // Fallback to original
}

// ---------------------------------------------------------------------------
// UI labels (separate from panchanga term translations)
// ---------------------------------------------------------------------------
const LABELS = {
    kn: {
        title: 'ಕ್ಷೌರ',
        subtitle: 'ಆಯುಷ್ಕರ್ಮ ಪಂಚಾಂಗ',
        thithi: 'ತಿಥಿ',
        nakshatra: 'ನಕ್ಷತ್ರ',
        vasara: 'ವಾರ',
        dharmashastra: 'ಧರ್ಮಶಾಸ್ತ್ರ',
        upcoming: 'ಮುಂಬರುವ ಶುಭ ದಿನಗಳು',
        upcomingSub: 'ಮುಂದಿನ 15 ದಿನಗಳು',
        emergency: 'ತುರ್ತು ಆಯ್ಕೆಗಳು (ಅಧಮ)',
        important: 'ಮಹತ್ವದ ದಿನಗಳು',
        importantSub: 'ಧರ್ಮಶಾಸ್ತ್ರದ ವಿಶೇಷ ದಿನಗಳು',
        ekadashi: 'ಏಕಾದಶಿ',
        ekadashiSub: 'ಮುಂಬರುವ ಏಕಾದಶಿ ದಿನಗಳು',
        source: 'ಮಾಹಿತಿ ಮೂಲ',
        langButton: 'English',
        todayChip: 'ಇಂದು',
        nextDays: 'ಮುಂದಿನ 15 ದಿನಗಳು',
        noUpcoming: 'ಮುಂದಿನ 15 ದಿನಗಳಲ್ಲಿ ಶುಭ ದಿನಗಳಿಲ್ಲ',
        noAdhama: 'ಮುಂದಿನ 15 ದಿನಗಳಲ್ಲಿ ಅಧಮ ದಿನಗಳಿಲ್ಲ',
        noImportant: 'ಈ ಅವಧಿಯಲ್ಲಿ ಮಹತ್ವದ ದಿನಗಳಿಲ್ಲ',
        noEkadashi: 'ಏಕಾದಶಿ ದಿನಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
        noToday: 'ಇಂದಿನ ಪಂಚಾಂಗ ಲಭ್ಯವಿಲ್ಲ',
        count: (n) => `${n}/3 ಮಾನದಂಡಗಳು ಪೂರೈಸಿವೆ`,
        ekadashiTag: 'ಏಕಾದಶಿ'
    },
    en: {
        title: 'Kshoura',
        subtitle: 'Ayushkarma Panchanga',
        thithi: 'Thithi',
        nakshatra: 'Nakshatra',
        vasara: 'Vasara',
        dharmashastra: 'Dharmashastra',
        upcoming: 'Upcoming good days',
        upcomingSub: 'Next 15 days',
        emergency: 'Emergency options (Adhama)',
        important: 'Important days',
        importantSub: 'Special days according to Dharmashastra',
        ekadashi: 'Ekadashi',
        ekadashiSub: 'Upcoming Ekadashi days',
        source: 'Source',
        langButton: 'ಕನ್ನಡ',
        todayChip: 'Today',
        nextDays: 'Next 15 days',
        noUpcoming: 'No good days in the next 15 days',
        noAdhama: 'No Adhama days in the next 15 days',
        noImportant: 'No important dates in this period',
        noEkadashi: 'No Ekadashi days found',
        noToday: "Today's panchanga is not available",
        count: (n) => `${n}/3 criteria matched`,
        ekadashiTag: 'Ekadashi'
    }
};

function label(key) {
    return LABELS[currentLang][key];
}

// Verdict icons (inline SVG, stroke = currentColor)
const VERDICT_ICONS = {
    uttama: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.2 12.4l2.6 2.6 5-5.4"/></svg>',
    madhyama: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.4 12.3l2.4 2.4 4.8-4.8"/></svg>',
    adhama: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.8v5.1"/><path d="M12 16.4h.01"/></svg>',
    varjya: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6"/></svg>'
};

// Date helpers -------------------------------------------------------------
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function formatLongDate(date) {
    const locale = currentLang === 'kn' ? 'kn-IN' : 'en-IN';
    try {
        return date.toLocaleDateString(locale, {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        });
    } catch (e) {
        return date.toLocaleDateString();
    }
}

function formatShortDate(date) {
    const locale = currentLang === 'kn' ? 'kn-IN' : 'en-IN';
    try {
        return date.toLocaleDateString(locale, {
            weekday: 'short', day: 'numeric', month: 'short'
        });
    } catch (e) {
        return date.toLocaleDateString();
    }
}

function formatWeekday(date) {
    const locale = currentLang === 'kn' ? 'kn-IN' : 'en-IN';
    try {
        return date.toLocaleDateString(locale, { weekday: 'short' });
    } catch (e) {
        return date.toLocaleDateString(undefined, { weekday: 'short' });
    }
}

// Rating logic -------------------------------------------------------------
function normalize(value, category) {
    if (!value) return '';
    const normalized = value.toLowerCase().trim();
    return NORMALIZE[category]?.[normalized] || normalized;
}

function isAuspicious(value, category) {
    return AUSPICIOUS[category].includes(normalize(value, category));
}

function calculateRating(panchanga) {
    const normalizedThithi = normalize(panchanga.thithi, 'thithi');
    if (PROHIBITED_THITHIS.includes(normalizedThithi)) {
        return {
            matches: 0,
            rating: RATINGS[0],
            thithiMatch: false,
            vasaraMatch: false,
            nakshatraMatch: false,
            barred: true
        };
    }

    const thithiMatch = isAuspicious(panchanga.thithi, 'thithi');
    const vasaraMatch = isAuspicious(panchanga.vasara, 'vasara');
    const nakshatraMatch = isAuspicious(panchanga.nakshatra, 'nakshatra');

    const matches = [thithiMatch, vasaraMatch, nakshatraMatch].filter(Boolean).length;

    return {
        matches,
        rating: RATINGS[matches],
        thithiMatch,
        vasaraMatch,
        nakshatraMatch
    };
}

// Data loading -------------------------------------------------------------
const panchangaCache = {};

async function loadPanchangaYear(year) {
    if (panchangaCache[year] !== undefined) {
        return panchangaCache[year];
    }
    try {
        const response = await fetch(`panchanga-${year}.json`);
        panchangaCache[year] = response.ok ? await response.json() : null;
    } catch (e) {
        panchangaCache[year] = null;
    }
    return panchangaCache[year];
}

async function getPanchangaForDate(date) {
    const data = await loadPanchangaYear(date.getFullYear());
    const entry = data && data[formatDate(date)];
    return entry && entry.thithi ? entry : null;
}

// DOM helpers --------------------------------------------------------------
function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
}

function makeItem(when, what, tag, tagClass) {
    const row = document.createElement('div');
    row.className = 'item';

    const main = document.createElement('div');
    main.className = 'item-main';

    const w = document.createElement('div');
    w.className = 'when';
    w.textContent = when;

    const m = document.createElement('div');
    m.className = 'what';
    m.textContent = what;

    main.appendChild(w);
    main.appendChild(m);
    row.appendChild(main);

    if (tag) {
        const tEl = document.createElement('span');
        tEl.className = 'tag' + (tagClass ? ' ' + tagClass : '');
        tEl.textContent = tag;
        row.appendChild(tEl);
    }
    return row;
}

function emptyRow(text) {
    const d = document.createElement('div');
    d.className = 'empty';
    d.textContent = text;
    return d;
}

function setMark(id, isMatch) {
    const el = document.getElementById(id);
    el.textContent = isMatch ? '✓' : '✗';
    el.className = 'mark ' + (isMatch ? 'ok' : 'no');
}

// Render -------------------------------------------------------------------
async function renderToday() {
    const today = new Date();
    document.getElementById('currentDate').textContent = formatLongDate(today);

    const icon = document.getElementById('verdictIcon');
    const verdictLabel = document.getElementById('verdictLabel');
    const note = document.getElementById('verdictNote');
    const count = document.getElementById('verdictCount');
    const dharmashastraRow = document.getElementById('dharmashastraRow');

    const panchanga = await getPanchangaForDate(today);

    if (!panchanga) {
        icon.className = 'v-icon';
        icon.innerHTML = '';
        verdictLabel.className = 'verdict';
        verdictLabel.textContent = label('noToday');
        note.textContent = '';
        count.textContent = '';
        ['thithiValue', 'nakshatraValue', 'vasaraValue'].forEach(id => {
            document.getElementById(id).textContent = '—';
        });
        ['thithiMark', 'nakshatraMark', 'vasaraMark'].forEach(id => {
            document.getElementById(id).textContent = '';
        });
        dharmashastraRow.hidden = true;
        return;
    }

    const result = calculateRating(panchanga);
    const ratingClass = result.rating.class;
    const key = ratingClass.charAt(0);

    icon.className = 'v-icon ' + key;
    icon.innerHTML = VERDICT_ICONS[ratingClass] || '';
    verdictLabel.className = 'verdict ' + key;
    verdictLabel.textContent = t(result.rating.name);

    const descKey = result.barred ? 'desc_EkadashiBarred' : `desc_${result.rating.name}`;
    note.textContent = t(descKey);
    count.textContent = label('count')(result.matches);

    document.getElementById('thithiValue').textContent = translateTerm(panchanga.thithi) || '—';
    document.getElementById('nakshatraValue').textContent = translateTerm(panchanga.nakshatra) || '—';
    document.getElementById('vasaraValue').textContent = translateTerm(panchanga.vasara) || '—';

    setMark('thithiMark', result.thithiMatch);
    setMark('nakshatraMark', result.nakshatraMatch);
    setMark('vasaraMark', result.vasaraMatch);

    if (panchanga.dharmashastra && panchanga.dharmashastra.trim()) {
        document.getElementById('dharmashastraValue').textContent =
            translateDharmashastra(panchanga.dharmashastra);
        dharmashastraRow.hidden = false;
    } else {
        dharmashastraRow.hidden = true;
    }
}

async function renderUpcoming() {
    const goodList = document.getElementById('upcomingList');
    const adhamaList = document.getElementById('adhamaList');
    clear(goodList);
    clear(adhamaList);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let goodCount = 0;
    let adhamaCount = 0;

    for (let i = 1; i <= 15; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const panchanga = await getPanchangaForDate(date);
        if (!panchanga) continue;

        const result = calculateRating(panchanga);
        const what = [
            translateTerm(panchanga.thithi),
            translateTerm(panchanga.nakshatra),
            translateTerm(panchanga.vasara)
        ].join(' · ');

        const item = makeItem(
            formatShortDate(date),
            what,
            t(result.rating.name),
            result.rating.class.charAt(0)
        );

        if (result.matches >= 2) {
            goodList.appendChild(item);
            goodCount++;
        } else if (result.matches === 1) {
            adhamaList.appendChild(item);
            adhamaCount++;
        }
    }

    if (goodCount === 0) goodList.appendChild(emptyRow(label('noUpcoming')));
    if (adhamaCount === 0) adhamaList.appendChild(emptyRow(label('noAdhama')));
}

async function renderImportant() {
    const list = document.getElementById('importantList');
    clear(list);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let count = 0;

    for (let i = 0; i <= 90; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const panchanga = await getPanchangaForDate(date);
        if (!panchanga || !panchanga.dharmashastra || !panchanga.dharmashastra.trim()) continue;

        list.appendChild(makeItem(
            formatShortDate(date),
            translateDharmashastra(panchanga.dharmashastra)
        ));
        count++;
    }

    if (count === 0) list.appendChild(emptyRow(label('noImportant')));
}

async function renderEkadashi() {
    const list = document.getElementById('ekadashiList');
    clear(list);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let count = 0;

    for (let i = 0; i <= 90; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const panchanga = await getPanchangaForDate(date);
        if (!panchanga) continue;
        if (normalize(panchanga.thithi, 'thithi') !== 'ekadashi') continue;

        const what = [
            translateTerm(panchanga.nakshatra),
            translateTerm(panchanga.vasara)
        ].join(' · ');

        list.appendChild(makeItem(
            formatShortDate(date),
            what,
            label('ekadashiTag')
        ));
        count++;
    }

    if (count === 0) list.appendChild(emptyRow(label('noEkadashi')));
}

async function renderStrip() {
    const strip = document.getElementById('dayStrip');
    const legend = document.getElementById('legend');
    clear(strip);
    clear(legend);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 15; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        const panchanga = await getPanchangaForDate(date);
        const result = panchanga ? calculateRating(panchanga) : null;

        const day = document.createElement('div');
        day.className = 'day' + (i === 0 ? ' today' : '');

        const dow = document.createElement('span');
        dow.className = 'dow';
        dow.textContent = formatWeekday(date);

        const dom = document.createElement('span');
        dom.className = 'dom';
        dom.textContent = String(date.getDate());

        const pip = document.createElement('span');
        pip.className = 'pip' + (result ? ' ' + result.rating.class.charAt(0) : '');

        day.appendChild(dow);
        day.appendChild(dom);
        day.appendChild(pip);
        strip.appendChild(day);
    }

    [
        ['u', 'Uttama'],
        ['m', 'Madhyama'],
        ['a', 'Adhama'],
        ['v', 'Varjya']
    ].forEach(([cls, key]) => {
        const item = document.createElement('span');
        const pip = document.createElement('span');
        pip.className = 'pip ' + cls;
        item.appendChild(pip);
        item.appendChild(document.createTextNode(t(key)));
        legend.appendChild(item);
    });
}

async function renderAll() {
    await Promise.all([
        renderToday(),
        renderStrip(),
        renderUpcoming(),
        renderImportant(),
        renderEkadashi()
    ]);
}

// Language ----------------------------------------------------------------
function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.getElementById('langToggle').textContent = label('langButton');

    document.querySelectorAll('[data-label]').forEach(el => {
        el.textContent = label(el.getAttribute('data-label'));
    });

    renderAll();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('langToggle').addEventListener('click', () => {
        setLanguage(currentLang === 'kn' ? 'en' : 'kn');
    });

    setLanguage('kn');
});
