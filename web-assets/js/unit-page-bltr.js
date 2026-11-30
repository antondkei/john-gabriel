document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. DEFINISI IKON (Tambahan Ikon Sosmed)
    // ==========================================
    const icons = {
        location: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/></svg>`,
        phone: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-telephone-fill" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/></svg>`,
        mail: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-envelope-at-fill" viewBox="0 0 16 16"><path d="M2 2A2 2 0 0 0 .05 3.555L8 8.414l7.95-4.859A2 2 0 0 0 14 2zm-2 9.8V4.698l5.803 3.546zm6.761-2.97-6.57 4.026A2 2 0 0 0 2 14h6.256A4.5 4.5 0 0 1 8 12.5a4.49 4.49 0 0 1 1.606-3.446l-.367-.225L8 9.586zM16 9.671V4.697l-5.803 3.546.338.208A4.5 4.5 0 0 1 12.5 8c1.414 0 2.675.652 3.5 1.671"/><path d="M15.834 12.244c0 1.168-.577 2.025-1.587 2.025-.503 0-1.002-.228-1.12-.648h-.043c-.118.416-.543.643-1.015.643-.77 0-1.259-.542-1.259-1.434v-.529c0-.844.481-1.4 1.26-1.4.585 0 .87.333.953.63h.03v-.568h.905v2.19c0 .272.18.42.411.42.315 0 .639-.415.639-1.39v-.118c0-1.277-.95-2.326-2.484-2.326h-.04c-1.582 0-2.64 1.067-2.64 2.724v.157c0 1.867 1.237 2.654 2.57 2.654h.045c.507 0 .935-.07 1.18-.18v.731c-.219.1-.643.175-1.237.175h-.044C10.438 16 9 14.82 9 12.646v-.214C9 10.36 10.421 9 12.485 9h.035c2.12 0 3.314 1.43 3.314 3.034zm-4.04.21v.227c0 .586.227.8.581.8.31 0 .564-.17.564-.743v-.367c0-.516-.275-.708-.572-.708-.346 0-.573.245-.573.791"/></svg>`,
        globe: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-globe" viewBox="0 0 16 16"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m7.5-6.923c-.67.204-1.335.82-1.887 1.855A8 8 0 0 0 5.145 4H7.5zM4.09 4a9.3 9.3 0 0 1 .64-1.539 7 7 0 0 1 .597-.933A7.03 7.03 0 0 0 2.255 4zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a7 7 0 0 0-.656 2.5zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5zM8.5 5v2.5h2.99a12.5 12.5 0 0 0-.337-2.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5zm3.99 0V11h2.653c.187-.765.306-1.608.338-2.5zM5.145 12q.208.58.468 1.068c.552 1.035 1.218 1.65 1.887 1.855V12zm.182 2.472a7 7 0 0 1-.597-.933A9.3 9.3 0 0 1 4.09 12H2.255a7 7 0 0 0 3.072 2.472M3.82 11a13.7 13.7 0 0 1-.312-2.5h-2.49c.062.89.291 1.733.656 2.5zm6.853 3.472A7 7 0 0 0 13.745 12H11.91a9.3 9.3 0 0 1-.64 1.539 7 7 0 0 1-.597.933M8.5 12v2.923c.67-.204 1.335-.82 1.887-1.855q.26-.487.468-1.068zm3.68-1h2.146c.365-.767.594-1.61.656-2.5h-2.49a13.7 13.7 0 0 1-.312 2.5m2.802-3.5a7 7 0 0 0-.656-2.5H12.18c.174.782.282 1.623.312 2.5zM11.27 2.461c.247.464.462.98.64 1.539h1.835a7 7 0 0 0-3.072-2.472c.218.284.418.598.597.933M10.855 4a8 8 0 0 0-.468-1.068C9.835 1.897 9.17 1.282 8.5 1.077V4z"/></svg>`,
        // Ikon Baru:
        instagram: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-instagram" viewBox="0 0 16 16"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/></svg>`,
        facebook: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-facebook" viewBox="0 0 16 16"><path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/></svg>`,
        youtube: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-youtube" viewBox="0 0 16 16"><path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z"/></svg>`
    };

    // ==========================================
    // 2. DATA SEKOLAH (Ditambahkan Sosmed)
    // ==========================================
    const schools = [
        {
            id: 1,
            level: "KB",
            name: "KB Kasih Ngantru Trenggalek",
            logo: "https://i.ibb.co.com/tPwrpH9s/PAUD-Kasih.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "KB-TK Kasih Ngantru merupakan lembaga pendidikan anak usia dini yang berdiri pada 19 Juli 2009 dan diresmikan oleh Romo Harjo. Berlokasi di Jalan Yos Sudarso No. 02, Ngantru, Trenggalek, KB-TK Kasih Ngantru berada di bawah naungan St. John Gabriel Foundation. Sejak awal berdirinya, sekolah berkomitmen menghadirkan pendidikan yang tidak hanya mengembangkan kemampuan anak, tetapi juga membentuk karakter dan menanamkan nilai-nilai kemanusiaan. Komitmen tersebut tercermin dalam semboyan “Deus Est Caritas” (Tuhan adalah Kasih) yang menjadi landasan dalam seluruh penyelenggaraan pendidikan.<br/><br/>Dalam proses pembelajaran, KB-TK Kasih Ngantru menerapkan prinsip Educare, yaitu menumbuhkan dan mengembangkan nilai-nilai kemanusiaan yang telah ada dalam diri setiap anak. Nilai-nilai universal seperti kebenaran, kebajikan, kedamaian, cinta kasih, dan tanpa kekerasan ditanamkan melalui pembiasaan serta keteladanan dalam kehidupan sehari-hari. Sekolah percaya bahwa pendidikan tidak hanya bertujuan membekali anak untuk memenuhi kebutuhan hidupnya, tetapi juga mempersiapkan mereka menjadi pribadi yang penuh kasih, peduli terhadap sesama dan lingkungan, serta mampu memberikan pelayanan bagi masyarakat dengan senantiasa mengandalkan Tuhan.",
            programs: "Dalam mendukung pengembangan potensi dan keterampilan anak sejak dini, KB-TK Kasih Ngantru menghadirkan program English Class dan ekstrakurikuler Renang. English Class dirancang untuk mengenalkan bahasa Inggris melalui kegiatan yang menyenangkan dan sesuai dengan tahap perkembangan anak, sehingga menumbuhkan keberanian serta kemampuan berkomunikasi. Sementara itu, kegiatan Renang menjadi sarana untuk mengembangkan kemampuan motorik, kebugaran jasmani, keberanian, dan kemandirian anak. Kedua program ini melengkapi pembelajaran dalam membentuk anak yang sehat, percaya diri, aktif, dan siap berkembang secara optimal.",
            address: "Jl. Yos Sudarso No. 2 Ngantru Trenggalek",
            phone: "0895621098794",
            whatsapp: "",
            email: "paudkasih.tk@gmail.com",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12509.83841047517!2d111.69018925541991!3d-8.052903799999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7905ce5ccc4ced%3A0x551c1701110849e!2sPAUD%20KASIH!5e1!3m2!1sid!2sid!4v1796015062076!5m2!1sid!2sid"
        },
        {
            id: 2,
            level: "KB",
            name: "KB St. Paulus Sidodadi",
            logo: "https://i.ibb.co.com/vCk4Xbrm/KB-St-Paulus.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "KB-TK Santo Paulus Sidodadi merupakan lembaga pendidikan anak usia dini yang berlokasi di Jalan Gereja RT 04/RW 01, Desa Sidodadi, Kecamatan Garum, Kabupaten Blitar. Sekolah ini mulai berdiri pada 9 Oktober 1986 dan memperoleh pengesahan pada 17 Juni 1997. Pendirian sekolah diprakarsai oleh umat Stasi Santo Paulus Slorok bersama perangkat Desa Sidodadi, dengan dukungan swadaya masyarakat dan para donatur, di bawah naungan St. John Gabriel Foundation Perwakilan Blitar. Kehadirannya merupakan wujud perluasan pelayanan pendidikan bagi anak usia dini sekaligus upaya menumbuhkan iman Katolik dan mempersiapkan anak untuk melanjutkan pendidikan ke SDK Santo Yosafat (SDK YOGA) Slorok.<br/><br/>Berada di lingkungan pedesaan yang dikelilingi permukiman, persawahan, dan berdekatan dengan gereja, KB-TK Santo Paulus Sidodadi memiliki potensi lingkungan yang kaya sebagai sumber belajar. Keberagaman latar belakang keluarga, budaya, dan pekerjaan orang tua menjadi bagian dari kekhasan sekolah dalam membangun sikap toleransi dan kepedulian sosial. Lingkungan persawahan juga dimanfaatkan untuk mengenalkan anak pada alam, kreativitas, dan jiwa kewirausahaan sejak dini, sementara keberadaan gereja mendukung penguatan nilai-nilai keagamaan. Melalui dukungan tenaga pendidik dan kependidikan yang sesuai dengan kualifikasi tugasnya, sekolah berkomitmen menghadirkan pembelajaran yang ramah anak, menyenangkan, dan mengembangkan seluruh potensi anak, baik dalam aspek agama dan budi pekerti, jati diri, maupun dasar-dasar literasi, numerasi, sains, teknologi, rekayasa, dan seni.",
            programs: "Dalam mendukung perkembangan iman, pengetahuan, dan kreativitas anak, KB-TK Santo Paulus Sidodadi menyelenggarakan berbagai kegiatan pembelajaran dan pengembangan diri. Melalui kegiatan Katolisitas, anak-anak diajak untuk mengenal dan menghayati nilai-nilai iman Katolik dalam kehidupan sehari-hari. Kegiatan Outing Class Puncak Tema memberikan pengalaman belajar secara langsung melalui pengamatan dan eksplorasi lingkungan, sehingga pembelajaran menjadi lebih bermakna dan menyenangkan. Selain itu, sekolah juga menyediakan kegiatan ekstrakurikuler menggambar, seni tari, dan seni suara sebagai wadah bagi anak untuk mengembangkan kreativitas, keberanian berekspresi, serta bakat dan minat sejak dini.",
            address: "Jl. Gereja RT.04/RW.01 Sidodadi Garum Blitar",
            phone: "081615464880",
            whatsapp: "6281615464880",
            email: "tksantopaulus86@gmail.com",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3127.5443556290215!2d112.2392673!3d-8.0419219!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7892b2be3632fd%3A0x519544074304540e!2sTK%20KATOLIK%20SANTO%20PAULUS!5e1!3m2!1sid!2sid!4v1796016309346!5m2!1sid!2sid"
        },
        {
            id: 3,
            level: "KB",
            name: "KB K Yos Sudarso",
            logo: "",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Cepaka No. 08 Sukorejo-Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 4,
            level: "TK",   
            name: "TK K Yos Sudarso",
            logo: "",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Cepaka No. 08 Sukorejo-Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 5,
            level: "TK",
            name: "TK Kasih Ngantru Trenggalek",
            logo: "https://i.ibb.co.com/tPwrpH9s/PAUD-Kasih.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "KB-TK Kasih Ngantru merupakan lembaga pendidikan anak usia dini yang berdiri pada 19 Juli 2009 dan diresmikan oleh Romo Harjo. Berlokasi di Jalan Yos Sudarso No. 02, Ngantru, Trenggalek, KB-TK Kasih Ngantru berada di bawah naungan St. John Gabriel Foundation. Sejak awal berdirinya, sekolah berkomitmen menghadirkan pendidikan yang tidak hanya mengembangkan kemampuan anak, tetapi juga membentuk karakter dan menanamkan nilai-nilai kemanusiaan. Komitmen tersebut tercermin dalam semboyan “Deus Est Caritas” (Tuhan adalah Kasih) yang menjadi landasan dalam seluruh penyelenggaraan pendidikan.<br/><br/>Dalam proses pembelajaran, KB-TK Kasih Ngantru menerapkan prinsip Educare, yaitu menumbuhkan dan mengembangkan nilai-nilai kemanusiaan yang telah ada dalam diri setiap anak. Nilai-nilai universal seperti kebenaran, kebajikan, kedamaian, cinta kasih, dan tanpa kekerasan ditanamkan melalui pembiasaan serta keteladanan dalam kehidupan sehari-hari. Sekolah percaya bahwa pendidikan tidak hanya bertujuan membekali anak untuk memenuhi kebutuhan hidupnya, tetapi juga mempersiapkan mereka menjadi pribadi yang penuh kasih, peduli terhadap sesama dan lingkungan, serta mampu memberikan pelayanan bagi masyarakat dengan senantiasa mengandalkan Tuhan.",
            programs: "Dalam mendukung pengembangan potensi dan keterampilan anak sejak dini, KB-TK Kasih Ngantru menghadirkan program English Class dan ekstrakurikuler Renang. English Class dirancang untuk mengenalkan bahasa Inggris melalui kegiatan yang menyenangkan dan sesuai dengan tahap perkembangan anak, sehingga menumbuhkan keberanian serta kemampuan berkomunikasi. Sementara itu, kegiatan Renang menjadi sarana untuk mengembangkan kemampuan motorik, kebugaran jasmani, keberanian, dan kemandirian anak. Kedua program ini melengkapi pembelajaran dalam membentuk anak yang sehat, percaya diri, aktif, dan siap berkembang secara optimal.",
            address: "Jl. Yos Sudarso No. 2 Ngantru Trenggalek",
            phone: "0895621098794",
            whatsapp: "",
            email: "paudkasih.tk@gmail.com",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12509.83841047517!2d111.69018925541991!3d-8.052903799999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7905ce5ccc4ced%3A0x551c1701110849e!2sPAUD%20KASIH!5e1!3m2!1sid!2sid!4v1796015062076!5m2!1sid!2sid"
        },
        {
            id: 6,
            level: "TK",
            name: "TK St. Paulus Sidodadi",
            logo: "https://i.ibb.co.com/vCk4Xbrm/KB-St-Paulus.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "KB-TK Santo Paulus Sidodadi merupakan lembaga pendidikan anak usia dini yang berlokasi di Jalan Gereja RT 04/RW 01, Desa Sidodadi, Kecamatan Garum, Kabupaten Blitar. Sekolah ini mulai berdiri pada 9 Oktober 1986 dan memperoleh pengesahan pada 17 Juni 1997. Pendirian sekolah diprakarsai oleh umat Stasi Santo Paulus Slorok bersama perangkat Desa Sidodadi, dengan dukungan swadaya masyarakat dan para donatur, di bawah naungan St. John Gabriel Foundation Perwakilan Blitar. Kehadirannya merupakan wujud perluasan pelayanan pendidikan bagi anak usia dini sekaligus upaya menumbuhkan iman Katolik dan mempersiapkan anak untuk melanjutkan pendidikan ke SDK Santo Yosafat (SDK YOGA) Slorok.<br/><br/>Berada di lingkungan pedesaan yang dikelilingi permukiman, persawahan, dan berdekatan dengan gereja, KB-TK Santo Paulus Sidodadi memiliki potensi lingkungan yang kaya sebagai sumber belajar. Keberagaman latar belakang keluarga, budaya, dan pekerjaan orang tua menjadi bagian dari kekhasan sekolah dalam membangun sikap toleransi dan kepedulian sosial. Lingkungan persawahan juga dimanfaatkan untuk mengenalkan anak pada alam, kreativitas, dan jiwa kewirausahaan sejak dini, sementara keberadaan gereja mendukung penguatan nilai-nilai keagamaan. Melalui dukungan tenaga pendidik dan kependidikan yang sesuai dengan kualifikasi tugasnya, sekolah berkomitmen menghadirkan pembelajaran yang ramah anak, menyenangkan, dan mengembangkan seluruh potensi anak, baik dalam aspek agama dan budi pekerti, jati diri, maupun dasar-dasar literasi, numerasi, sains, teknologi, rekayasa, dan seni.",
            programs: "Dalam mendukung perkembangan iman, pengetahuan, dan kreativitas anak, KB-TK Santo Paulus Sidodadi menyelenggarakan berbagai kegiatan pembelajaran dan pengembangan diri. Melalui kegiatan Katolisitas, anak-anak diajak untuk mengenal dan menghayati nilai-nilai iman Katolik dalam kehidupan sehari-hari. Kegiatan Outing Class Puncak Tema memberikan pengalaman belajar secara langsung melalui pengamatan dan eksplorasi lingkungan, sehingga pembelajaran menjadi lebih bermakna dan menyenangkan. Selain itu, sekolah juga menyediakan kegiatan ekstrakurikuler menggambar, seni tari, dan seni suara sebagai wadah bagi anak untuk mengembangkan kreativitas, keberanian berekspresi, serta bakat dan minat sejak dini.",
            address: "Jl. Gereja RT.04/RW.01 Sidodadi Garum Blitar",
            phone: "081615464880",
            whatsapp: "6281615464880",
            email: "tksantopaulus86@gmail.com",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3127.5443556290215!2d112.2392673!3d-8.0419219!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7892b2be3632fd%3A0x519544074304540e!2sTK%20KATOLIK%20SANTO%20PAULUS!5e1!3m2!1sid!2sid!4v1796016309346!5m2!1sid!2sid"
        },
        {
            id: 7,
            level: "TK",
            name: "TK Santa Maria Wlingi",
            logo: "",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "TK Santa Maria Wlingi didirikan atas prakarsa dan semangat pelayanan anggota Wanita Katolik Republik Indonesia (WKRI) Stasi Santo Kristoporus, wilayah pelayanan pastoral Paroki Santo Yusuf Blitar. Gagasan pendirian sekolah berawal dari musyawarah WKRI yang kemudian dilanjutkan oleh Ibu Marcella Swantiti bersama sejumlah tokoh dan umat setempat. Setelah melalui proses persiapan, TK Santa Maria Wlingi resmi berdiri pada 28 Juli 1980 dan beralamat di Jalan Mastrip No. 9 Wlingi. Sekolah pada awalnya berada di bawah Yayasan Dharma Ibu, kemudian dikelola Yayasan Widya Sasana, hingga selanjutnya berada di bawah naungan St. John Gabriel Foundation yang berpusat di Surabaya.<br/><br/>TK Santa Maria Wlingi memiliki kekhasan dalam menghadirkan pendidikan anak usia dini yang berlandaskan kasih, kepedulian, kebersamaan, pelayanan, dan penghargaan terhadap setiap pribadi anak. Pembelajaran berpusat pada anak melalui kegiatan bermain yang ramah, menyenangkan, dan bermakna dengan memperhatikan tahap perkembangan, minat, kebutuhan, serta keunikan setiap peserta didik. Nilai iman dan moral, kemandirian, tanggung jawab, kreativitas, kepedulian, serta penghargaan terhadap keberagaman ditanamkan melalui keteladanan dan pembiasaan sehari-hari. Dengan semangat tersebut, sekolah berkomitmen mendampingi anak tumbuh dan berkembang secara optimal dalam suasana kasih, kebersamaan, dan pelayanan.",
            programs: "Sejalan dengan kekhasan TK Santa Maria Wlingi dalam menghadirkan pendidikan yang berlandaskan kasih, menyenangkan, dan berpusat pada anak, berbagai program dikembangkan untuk mendukung pertumbuhan anak secara utuh. Character Building dan Bina Iman Anak menanamkan nilai iman, kemandirian, tanggung jawab, kepedulian, serta sikap saling menghargai melalui pembiasaan yang sesuai dengan dunia anak. Fun Gym mendukung perkembangan motorik dan kebugaran, sementara Fun English Time mengenalkan kemampuan berbahasa Inggris melalui kegiatan yang menyenangkan. Outing Class memberikan pengalaman belajar secara langsung di lingkungan sekitar sehingga anak dapat bereksplorasi, berinteraksi, dan membangun kepercayaan diri. Melalui rangkaian program tersebut, anak didampingi untuk tumbuh menjadi pribadi yang aktif, mandiri, kreatif, beriman, dan peduli terhadap sesama.",
            address: "Jl. Mastrip No. 09 Wlingi Blitar",
            phone: "0342-694425",
            whatsapp: "",
            email: "tkksantamaria.wlingi01@gmail.com",
            website: "",
            // Data Sosmed Baru:
            instagram: "https://www.instagram.com/tksantamariawlingi",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3122.132252099828!2d112.33061199999999!3d-8.0766694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78917fc822e2af%3A0xd7cf231c3365783a!2sTK%20Santa%20Maria!5e1!3m2!1sid!2sid!4v1789452193071!5m2!1sid!2sid"
        },
        {
            id: 8,
            level: "TK",
            name: "TK Pancasila Blitar",
            logo: "https://i.ibb.co.com/C34nv6VW/TK-Pancasila.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "TK Pancasila merupakan lembaga pendidikan anak usia dini yang berlokasi di Kelurahan Gedog, Kecamatan Sananwetan, Kota Blitar, Jawa Timur. Berdiri pada 25 Februari 1965 berdasarkan SK Pendidikan Nomor 154, TK Pancasila hadir sebagai wujud kepedulian terhadap penyelenggaraan pendidikan anak usia dini serta upaya meletakkan dasar bagi perkembangan anak secara optimal. Sejak awal berdirinya, sekolah telah menjadi bagian dari kehidupan masyarakat Kelurahan Gedog dan sekitarnya, dengan terus berupaya memberikan layanan pendidikan yang sesuai dengan kebutuhan dan tahap perkembangan anak.<br/><br/>Dengan perjalanan sejarah yang panjang, TK Pancasila terus berkomitmen meningkatkan kualitas pembelajaran melalui kerja sama antara kepala sekolah, guru, tenaga kependidikan, orang tua, yayasan, dan masyarakat. Sekolah berupaya menciptakan lingkungan belajar yang aman, nyaman, dan menyenangkan, serta memberikan kesempatan kepada setiap anak untuk berkembang sesuai potensi dan minatnya. Sambil menjaga nilai-nilai baik yang telah diwariskan, TK Pancasila juga terus melakukan inovasi agar mampu menghadirkan pendidikan yang relevan bagi generasi masa kini dan masa depan.",
            programs: "Kegiatan ekstrakurikuler Menari di TK Pancasila bertujuan mengembangkan kemampuan motorik kasar, kreativitas, rasa percaya diri, kedisiplinan, dan kerja sama anak, sekaligus memperkenalkan seni dan budaya sejak dini. Kegiatan ini dilaksanakan satu kali setiap dua minggu melalui rangkaian aktivitas yang menyenangkan, mulai dari pemanasan, pengenalan gerak dasar tari, latihan gerakan secara bertahap, hingga praktik menari secara berkelompok. Anak-anak juga diberikan kesempatan untuk menampilkan hasil latihan dalam berbagai kegiatan sekolah sebagai sarana melatih keberanian, mengekspresikan diri, dan mengapresiasi seni budaya.",
            address: "Jl. Karya Barat No. 03 Sananwetan-Blitar",
            phone: "085648716809",
            whatsapp: "6285648716809",
            email: "tkpancasila127@gmail.com",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3127.2193093933734!2d112.18653560000001!3d-8.0839593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78ec5ecbbac683%3A0x962787f5e881f387!2sTK%20Katolik%20Pancasila%20Gedog!5e1!3m2!1sid!2sid!4v1796017096452!5m2!1sid!2sid"
        },
        {
            id: 9,
            level: "SD",
            name: "SD Katolik Yohanes Gabriel",
            logo: "https://i.ibb.co.com/TDrTZDMm/SDK-Yoga-Slorok.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Gereja No. 05 Slorok-Garum Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 10,
            level: "SD",
            name: "SD Katolik Yos Sudarso",
            logo: "https://i.ibb.co.com/WWzxJDS4/SDK-Yos-Blitar.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Cempaka No. 8 Sukorejo Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 11,
            level: "SMP",
            name: "SMP Katolik Yohanes Gabriel Kesamben",
            logo: "https://i.ibb.co.com/TM2Mhtt6/SMPK-Kesamben.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Raya No. 182 A Kesamben-Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 12,
            level: "SMP",
            name: "SMPK Pancasila Wates",
            logo: "https://i.ibb.co.com/bjvWXbyf/SMPK-Pancasila.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Raya No.150 Mojorejo-Wates-Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 13,
            level: "SMP",
            name: "SMP Katolik Yos Soedarso 3 Blitar",
            logo: "https://i.ibb.co.com/jvn8FMJv/SMPK-3-Yos.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Cempaka No. 6 Sukorejo Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 14,
            level: "SMP",
            name: "SMP Katolik Yohanes Gabriel",
            logo: "https://i.ibb.co.com/mVKrxgTk/SMPK-Yoga-Blitar.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Diponegoro No.38 Sananwetan Kota Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 15,
            level: "SMA",
            name: "SMAS Katolik Diponegoro",
            logo: "https://i.ibb.co.com/SwCzHHrD/SMAK-Dipo.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Diponegoro No. 32 Sananwetan Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 16,
            level: "SMA",
            name: "SMAS Katolik St Thomas Aquino",
            logo: "https://i.ibb.co.com/4ZQ6sCvd/SMAK-Thomas-TA.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Dr. Wahidin Sudiro Husodo No. 83 Kedungwaru Tulungagung",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        },
        {
            id: 17,
            level: "SMA",
            name: "SMAS Katolik Seminari Garum",
            logo: "https://i.ibb.co.com/PsYRxP9n/SMAK-Seminari.jpg",
            images: ["https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg","https://i.imgur.com/DTdWWV8.jpeg"],
            description: "",
            programs: "",
            address: "Jl. Merdeka Timur No. 4 - 6 Garum Blitar",
            phone: "",
            whatsapp: "",
            email: "",
            website: "",
            // Data Sosmed Baru:
            instagram: "",
            facebook: "",
            youtube: "",
            maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0402438478272!2d112.34070647380156!3d-7.5705916747741115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786c8785b64461%3A0xb61bec8215d0e45e!2sWijana%20Mojoagung!5e0!3m2!1sid!2sid!4v1784784577209!5m2!1sid!2sid"
        }
    ];

// ==========================================
    // 3. ELEMEN DOM & FUNGSI RENDER
    // ==========================================
    const navigation = document.getElementById("school-navigation");
    const content = document.getElementById("school-content-unit");

    // Fungsi Render Sidebar Menu (Otomatis Dikelompokkan)
    function renderSidebar() {
        let sidebarHTML = "";
        
        // Urutan baku jenjang yang ingin ditampilkan
        const levelOrder = ["KB", "TK", "SD", "SMP", "SMA", "SMK"];

        // Looping berdasarkan urutan jenjang
        levelOrder.forEach(level => {
            // Cari semua sekolah yang jenjangnya (level) cocok dengan urutan saat ini
            const schoolsInLevel = schools.filter(school => school.level === level);

            // JIKA ada sekolah di jenjang tersebut, maka render ke HTML
            if (schoolsInLevel.length > 0) {
                // 1. Cetak Judul Jenjang
                sidebarHTML += `<div class="nav-group-title">Jenjang ${level}</div>`;

                // 2. Cetak Tombol-tombol sekolah di bawah jenjang tersebut
                schoolsInLevel.forEach(school => {
                    sidebarHTML += `
                        <button data-id="${school.id}" title="${school.name}">
                            <img 
                                src="${school.logo}" 
                                alt="Logo ${school.name}" 
                                class="sidebar-logo skeleton img-lazy"
                                onload="this.classList.remove('skeleton'); this.classList.add('loaded')">
                            <span class="school-name">${school.name}</span>
                        </button>
                    `;
                });
            }
        });

        // Masukkan seluruh hasil render ke dalam DOM sidebar
        navigation.innerHTML = sidebarHTML;
    }

    // Fungsi Bantuan untuk Render Item List
    function createContactItem(icon, label, value, isLink = false) {
        if (!value || value === "") return ""; 
        
        let displayValue = value;
        if (isLink) {
            displayValue = value.replace(/^https?:\/\//, '').replace(/^www\./, '');
        }

        const contentVal = isLink 
            ? `<a href="${value}" target="_blank" rel="noopener noreferrer" style="color: var(--color-primary); text-decoration: none; font-weight: 600;">${displayValue}</a>` 
            : value;
            
        return `
            <div class="contact-item">
                <div class="contact-icon">${icon}</div>
                <div class="contact-text">
                    <div class="contact-label">${label}</div>
                    <div class="contact-value">${contentVal}</div>
                </div>
            </div>
        `;
    }

    let currentSlide = 0;
    
    // Fungsi Render Konten Sekolah
function renderSchool(id) {
        const school = schools.find(item => item.id == id);
        if (!school) return;

        currentSlide = 0; 
        const hasSocialMedia = school.instagram || school.facebook || school.youtube;

        // --- SCRIPT BARU UNTUK SLIDER ---
        // (Biarkan script slider sama seperti kode asli Anda)
        let sliderHTML = "";
        if (school.images && school.images.length > 0) {
            const imagesHTML = school.images.map((img, index) => `
                <img 
                    src="${img}" 
                    class="slide-image ${index === 0 ? 'active' : ''}"
                    onload="this.closest('.slider-container').classList.remove('skeleton')"
                >
            `).join('');

            sliderHTML = `
                <div class="slider-container skeleton">
                    <div class="slides-wrapper">
                        ${imagesHTML}
                    </div>
                    ${school.images.length > 1 ? `
                        <button class="slider-btn prev-slide">&#10094;</button>
                        <button class="slider-btn next-slide">&#10095;</button>
                    ` : ''}
                </div>
            `;
        }

        // ==========================================
        // TEMPLATE PESAN SPMB & LINK WHATSAPP
        // ==========================================
        const waNumber = school.whatsapp || "6280000000000"; // Fallback jika nomor WA belum diisi
        const waTemplateMessage = encodeURIComponent(`Halo Admin ${school.name}, saya ingin menanyakan informasi mengenai pendaftaran siswa baru (SPMB). Apakah ada brosur atau informasi persyaratannya? Terima kasih.`);
        const waLink = `https://wa.me/${waNumber}?text=${waTemplateMessage}`;

        content.innerHTML = `
            <article class="school-card">
                <div class="school-header">
                    <div class="school-identity">
                        <img 
                            src="${school.logo}" 
                            alt="Logo ${school.name}" 
                            class="header-school-logo skeleton img-lazy"
                            onload="this.classList.remove('skeleton'); this.classList.add('loaded')">
                        <div>
                            <span class="school-type">${school.level}</span>
                            <h2>${school.name}</h2>
                        </div>
                    </div>
                    
                    <!-- TOMBOL HIGHLIGHT SPMB -->
                    <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn-highlight wa-btn" title="Tanya Informasi SPMB">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-whatsapp" viewBox="0 0 16 16">
                        <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
                        </svg>
                        TANYA INFO SPMB
                    </a>
                </div>

                <!-- MASUKKAN SLIDER DISINI -->
                ${sliderHTML}

                <!-- Sisa kode description, program, map sama seperti sebelumnya... -->
                <div class="school-description">
                    <p>${school.description}</p>
                </div>
                <section class="school-programs">
                    <h3>Program Unggulan</h3>
                    <p>${school.programs}</p>  
                </section>                
                <section class="school-contact">
                    <h3>Kontak & Lokasi</h3>
                    <div class="contact-list">
                        ${createContactItem(icons.location, "Alamat", school.address)}
                        ${createContactItem(icons.phone, "Telepon", school.phone)}
                        ${createContactItem(icons.mail, "Email", school.email)}
                        ${createContactItem(icons.globe, "Website", school.website, true)}
                    </div>
                </section>

                ${hasSocialMedia ? `
                <section class="school-contact" style="margin-top: 40px;">
                    <h3>Sosial Media</h3>
                    <div class="contact-list">
                        ${createContactItem(icons.instagram, "Instagram", school.instagram, true)}
                        ${createContactItem(icons.facebook, "Facebook", school.facebook, true)}
                        ${createContactItem(icons.youtube, "YouTube", school.youtube, true)}
                    </div>
                </section>
                ` : ''}

                ${school.maps ? `
                    <section class="school-map skeleton" style="margin-top: 40px;">
                        <iframe 
                            loading="lazy" 
                            src="${school.maps}" 
                            allowfullscreen
                            onload="this.parentElement.classList.remove('skeleton'); this.classList.add('loaded');">
                        </iframe>
                    </section>` : ''}
            </article>
        `;
    }

    // ==========================================
    // 4. INTERAKSI & ANIMASI
    // ==========================================
    function activateButton(id) {
        document.querySelectorAll(".school-nav button").forEach(button => {
            button.classList.remove("active");
            if (Number(button.dataset.id) === id) {
                button.classList.add("active");
                if (window.innerWidth <= 992) {
                    button.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }
            }
        });
    }

    function changeSchool(id) {
            const currentActive = navigation.querySelector("button.active");
            if (currentActive && Number(currentActive.dataset.id) === id) return;

            activateButton(id);

            // --- PERBAIKAN SCROLL DENGAN OFFSET ---
            // Hitung jarak elemen dari atas layar, dikurangi jarak navbar (misal 110px)
            const headerOffset = 110; // Sesuaikan angka ini dengan tinggi navbar website Anda
            const elementPosition = content.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            // --------------------------------------

            content.animate([
                { opacity: 1, transform: "translateY(0)" },
                { opacity: 0, transform: "translateY(15px)" }
            ], {
                duration: 200,
                fill: "forwards",
                easing: "ease-in"
            }).onfinish = () => {
                renderSchool(id);
                content.animate([
                    { opacity: 0, transform: "translateY(15px)" },
                    { opacity: 1, transform: "translateY(0)" }
                ], {
                    duration: 400,
                    fill: "forwards",
                    easing: "cubic-bezier(.22, 1, .36, 1)"
                });
            };
        }

    navigation.addEventListener("click", (e) => {
        const button = e.target.closest("button");
        if (!button) return;
        const id = Number(button.dataset.id);
        changeSchool(id);
    });

// Logika Navigasi Slider Foto
    content.addEventListener("click", (e) => {
        if (e.target.classList.contains("prev-slide") || e.target.classList.contains("next-slide")) {
            const slides = content.querySelectorAll(".slide-image");
            if (!slides.length) return;

            // 1. Hapus class 'active' dari gambar saat ini (memicu animasi pudar menghilang)
            slides[currentSlide].classList.remove("active");

            // 2. Hitung indeks gambar berikutnya
            if (e.target.classList.contains("prev-slide")) {
                currentSlide = (currentSlide === 0) ? slides.length - 1 : currentSlide - 1;
            } else {
                currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
            }

            // 3. Tambahkan class 'active' ke gambar baru (memicu animasi muncul & zoom)
            slides[currentSlide].classList.add("active");
        }
    });

    // ==========================================
    // 5. INISIALISASI PERTAMA
    // ==========================================
    if (schools.length > 0) {
        // Ambil ID dari sekolah urutan pertama yang ada di database JavaScript Anda
        const firstSchoolId = schools[0].id; 
        
        renderSidebar();
        
        // Panggil fungsi untuk memberikan class "active" dan merender konten
        activateButton(firstSchoolId); 
        renderSchool(firstSchoolId);
    }
});