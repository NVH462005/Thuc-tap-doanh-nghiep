// =========================
// HASHTAGS
// =========================

function renderHashtags(hashtags) {
    const container = document.querySelector(".hashtag-icons");
    let html = `
        <img src="assets/icons/hashtag_icon.svg"
             alt="Hashtag Icon"
             class="hashtag-icon">
    `;

    hashtags.forEach(tag => {
        html += `
            <span class="hashtag">
                # ${tag}
            </span>
        `;
    });

    container.innerHTML = html;
}

// =========================
// TOP MENU
// =========================

function renderHeaderMenu(menu) {
    const container = document.querySelector("header .hot-topic");

    container.innerHTML = menu.map((item, index) => `
        <div class="hot-topic-item ${index === 0 ? "active" : ""}">
            ${item.icon ? `
                <div class="topic-icon">
                    <img src="${item.icon}" alt="">
                </div>
            ` : ""}
            <span class="topic-text">
                ${item.text}
            </span>
        </div>
    `).join("");

    container.querySelectorAll(".hot-topic-item").forEach(el => {
        el.addEventListener("click", () => {
            container.querySelectorAll(".hot-topic-item")
                .forEach(i => i.classList.remove("active"));
            el.classList.add("active");
        });
    });
}

function renderMegaMenu(menuData, bottomData){
    const container = document.getElementById("mega-menu");

    container.innerHTML = `
        <div class="mega-menu-content">
            ${menuData.map(column => `
                <div class="menu-column">
                    <h3>${column.title}</h3>
                    <ul>
                        ${column.items.map(item => `
                            <li>${item}</li>
                        `).join("")}
                    </ul>
                </div>
            `).join("")}
        </div>
        <div class="mega-menu-bottom">
            ${bottomData.map(item => `
                <div class="mega-bottom-item">
                    <img src="${item.icon}" alt="${item.title}">
                    <span>${item.title}</span>
                </div>
            `).join("")}
        </div>
    `;
}

// =========================
// LEFT NEWS
// =========================

function renderLeftNews(newsList) {
    const container = document.getElementById("left-news");

    container.innerHTML = newsList.map(news => `
        <article class="left-news-item">
            <a href="#" class="news-topic">
                ${news.category}
            </a>
            <h2 class="left-news-title">
                <a href="#">${news.title}</a>
            </h2>
        </article>
    `).join("");
}

// =========================
// FEATURED NEWS (CENTER HERO)
// =========================

function renderFeaturedNews(news) {
    const container = document.getElementById("featured-news");

    container.innerHTML = `
        <article class="featured-news-item">
            <a href="#" class="featured-news-img-link">
                <img src="${news.image}"
                     alt="${news.title}"
                     class="featured-news-image">
            </a>
            <h2 class="featured-news-title">
                <a href="#">${news.title}</a>
            </h2>
            <a href="#" class="news-topic featured-news-category">
                ${news.category}
            </a>
            <p class="featured-news-desc">
                ${news.description}
            </p>
        </article>
    `;
}

// =========================
// RIGHT NEWS
// =========================

function renderRightNews(newsList) {
    const container = document.getElementById("right-news");

    container.innerHTML = newsList.map(news => `
        <article class="right-news-item">
            <div class="right-news-title">
                <h2><a href="#">${news.title}</a></h2>
            </div>
            <div class="right-news-content">
                <div class="right-news-img">
                    <a href="#">
                        <img src="${news.image}"
                             alt="${news.title}"
                             class="right-news-image">
                    </a>
                </div>
                <div class="right-news-text">
                    <a href="#" class="news-topic">
                        ${news.category}
                    </a>
                    <div class="right-news-desc">
                        <p>${news.description}</p>
                    </div>
                </div>
            </div>
        </article>
    `).join("");
}

// =========================
// ARTICLES (NEWS FEED LIST)
// =========================

let allArticles = [];
let currentPage = 1;
const articlesPerPage = 10; // Load 10 articles per page as requested

function renderArticles() {
    const container = document.getElementById("article-list");
    const visibleArticles = allArticles.slice(0, currentPage * articlesPerPage);

    container.innerHTML = visibleArticles.map(article => `
        <article class="article-card">
            <div class="article-image">
                <a href="#">
                    <img src="${article.image}"
                         alt="${article.title}">
                </a>
            </div>
            <div class="article-content">
                <a href="#" class="news-topic">
                    ${article.category}
                </a>
                <h3 class="article-title">
                    <a href="#">${article.title}</a>
                </h3>
                <p class="article-excerpt">
                    ${article.excerpt}
                </p>
            </div>
        </article>
    `).join("");

    const loadMoreBtn = document.getElementById("load-more");

    // Hide load more button if maximum limit (e.g., 50 articles) is reached or we run out
    if (allArticles.length >= 50 && currentPage * articlesPerPage >= allArticles.length) {
        loadMoreBtn.style.display = "none";
    } else {
        loadMoreBtn.style.display = "flex";
    }
}

// Helper to generate unique random news articles to avoid duplicates
function generateRandomArticles(count, startId) {
    const categories = ["kinh tế", "xã hội", "pháp luật", "doanh nghiệp", "tiếp thị", "quốc tế"];
    const images = [
        "assets/images/articles_im1.png",
        "assets/images/articles_im2.png",
        "assets/images/articles_im3.png",
        "assets/images/featured_im1.png",
        "assets/images/right_im1.png",
        "assets/images/right_im2.png"
    ];
    
    const subjects = ["Thị trường", "Doanh nghiệp", "Hoạt động phát triển", "Hợp tác quốc tế", "Dự án mới", "Giải pháp công nghệ", "Chính sách mới"];
    const topics = ["bất động sản", "tài chính ngân sách", "đầu tư thương mại", "phòng chống dịch bệnh", "chuyển đổi số", "phát triển hạ tầng", "xuất khẩu hàng hóa"];
    const actions = ["gặp nhiều thuận lợi", "đón đầu cơ hội phục hồi", "được đẩy mạnh triển khai", "mang lại kết quả vượt mong đợi", "giúp tháo gỡ khó khăn", "hướng tới phát triển bền vững"];
    
    const generated = [];
    for (let i = 0; i < count; i++) {
        const id = startId + i;
        const category = categories[Math.floor(Math.random() * categories.length)];
        const image = images[Math.floor(Math.random() * images.length)];
        
        // Generate a random realistic title
        const title = `${subjects[Math.floor(Math.random() * subjects.length)]} ${topics[Math.floor(Math.random() * topics.length)]} ${actions[Math.floor(Math.random() * actions.length)]} trong giai đoạn mới.`;
        
        // Excerpt
        const excerpt = `Ban chỉ đạo cùng các chuyên gia kinh tế liên tục đánh giá khách quan tình hình thực tế nhằm đưa ra các đề xuất điều chỉnh chính sách hữu ích giúp phục hồi sản xuất kinh doanh hậu đại dịch.`;
        
        generated.push({ id, title, category, image, excerpt });
    }
    return generated;
}

// =========================
// SIDEBAR
// =========================

function renderSidebar(banners) {
    const container = document.getElementById("sidebar");

    container.innerHTML = banners.map(banner => `
        <a href="${banner.link}">
            <img src="${banner.image}"
                alt="Banner"
                style="width:100%; margin-bottom:20px; display:block;"
            >
        </a>
    `).join("");
}

// =========================
// FOOTER
// =========================

function renderFooter(footer = {}) {
    const {
        name = "",
        address = "",
        hotline = "",
        email = "",
        editor = "",
        deputy = "",
        license = ""
    } = footer;

    // Cột giữa: tên báo + địa chỉ + hotline + email
    const footerContacts = document.getElementById("footer-contacts");
    if (footerContacts) {
        footerContacts.innerHTML = `
            <h3>${name}</h3>
            ${address ? `<p><strong>Địa chỉ:</strong> ${address}</p>` : ""}
            ${hotline ? `<p><strong>Hotline:</strong> ${hotline}</p>` : ""}
            ${email   ? `<p><strong>Email:</strong> ${email}</p>`   : ""}
        `;
    }

    // Cột phải: biên tập + phó + giấy phép
    const footerInfo = document.getElementById("footer-info");
    if (footerInfo) {
        footerInfo.innerHTML = `
            ${editor  ? `<p><strong>Tổng biên tập:</strong> ${editor}</p>`       : ""}
            ${deputy  ? `<p><strong>Phó tổng biên tập:</strong> ${deputy}</p>`   : ""}
            ${license ? `<p>${license}</p>`                                       : ""}
        `;
    }
}

function renderFooterMenu(menu) {
    const container = document.querySelector("#footer-menu");

    container.innerHTML = menu.map(item => `
        <div class="hot-topic-item">
            <span class="topic-text">${item}</span>
        </div>
    `).join("");
}

// =========================
// MOBILE FEATURED CARDS
// =========================

function renderMobileFeaturedCards(featured, rightNews) {
    const container = document.getElementById("mobile-featured-cards");
    if (!container) return;

    // Gộp featuredNews + rightNews thành danh sách card lớn
    const cards = [featured, ...rightNews];

    container.innerHTML = cards.map(news => `
        <article class="mobile-featured-card">
            <h2 class="mfc-title">
                <a href="#">${news.title}</a>
            </h2>
            <p class="mfc-desc">
                ${news.description || ""}
            </p>
            <a href="#">
                <img src="${news.image}" alt="${news.title}">
            </a>
            <div class="mfc-meta">
                <a href="#" class="news-topic">${news.category}</a>
                <span class="mfc-share">
                    <img src="assets/icons/facebook_icon.svg"
                         alt="Chia sẻ"
                         style="width:14px;height:14px;">
                    Chia sẻ
                </span>
            </div>
        </article>
    `).join("");
}

// =========================
// LOAD MORE
// =========================

function setupLoadMore() {
    const button = document.getElementById("load-more");

    button.addEventListener("click", () => {
        // Show spinner effect
        button.disabled = true;
        button.innerHTML = '<span class="spinner"></span>';

        setTimeout(() => {
            // Check if we need to generate random unique articles to prevent duplicates
            if (allArticles.length < 50) {
                const nextRandomArticles = generateRandomArticles(articlesPerPage, allArticles.length + 1);
                allArticles = allArticles.concat(nextRandomArticles);
            }
            
            currentPage++;
            renderArticles();

            // Restore button text
            button.disabled = false;
            button.innerHTML = 'Xem thêm <img src="assets/icons/arrow_down_icon.svg" alt="Arrow Down Icon">';
        }, 600);
    });
}

function setupMegaMenu(){
    const menuBtn = document.getElementById("menu-toggle");
    const megaMenu = document.getElementById("mega-menu");
    const menuIcon = document.getElementById("menu-icon-img");

    menuBtn.addEventListener("click", () => {
        megaMenu.classList.toggle("show");
        if(megaMenu.classList.contains("show")){
            menuIcon.src = "assets/icons/close_icon.svg";
        }else{
            menuIcon.src = "assets/icons/menu_icon.svg";
        }
    });
}

// =========================
// MOBILE BOTTOM NAV
// =========================

function setupMobileNav() {
    const items = document.querySelectorAll(".mobile-nav-item");
    items.forEach(item => {
        item.addEventListener("click", () => {
            items.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
        });
    });
}

// =========================
// INIT
// =========================

fetch("./db.json")
    .then(response => response.json())
    .then(data => {
        renderHashtags(data.hashtags);
        renderHeaderMenu(data.topMenu);
        renderMegaMenu(data.megaMenu, data.megaMenuBottom);
        renderLeftNews(data.leftNews);
        renderFeaturedNews(data.featuredNews);
        renderRightNews(data.rightNews);
        renderMobileFeaturedCards(data.featuredNews, data.rightNews);

        // Load the initial articles list
        allArticles = data.articles;
        renderArticles();

        renderSidebar(data.sidebar.banners);
        renderFooter(data.footer);
        renderFooterMenu(data.bottomMenu);

        setupMobileNav();
        setupMegaMenu();
        setupLoadMore();
    })
    .catch(error => {
        console.error("Lỗi khi tải db.json:", error);
    });