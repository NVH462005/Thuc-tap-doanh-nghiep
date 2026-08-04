// =========================
// HASHTAGS
// =========================

function renderHashtags(hashtags) {
    const container = document.querySelector(".hashtag-icons");
    let html = `
        <a href="https://facebook.com" class="facebook-link" target="_blank">
            <img src="assets/icons/facebook_icon.svg" alt="Facebook" class="facebook-icon-top">
        </a>
    `;

    hashtags.forEach(tag => {
        html += `
            <a href="search.html?q=${encodeURIComponent(tag)}" class="hashtag">
                # ${tag}
            </a>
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
            <a href="category.html?category=${encodeURIComponent(news.category)}" class="news-topic">
                ${news.category}
            </a>
            <h2 class="left-news-title">
                <a href="detail.html?id=${news.id || ''}">
                    ${news.hasIcon ? `<img src="assets/icons/image_icon.svg" alt="Icon" class="title-media-icon">` : ''}${news.title}
                </a>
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
            <a href="detail.html?id=${news.id || ''}" class="featured-news-img-link">
                <img src="${news.image}"
                     alt="${news.title}"
                     class="featured-news-image">
            </a>
            <a href="category.html?category=${encodeURIComponent(news.category)}" class="news-topic featured-news-category">
                ${news.category}
            </a>
            <h2 class="featured-news-title">
                <a href="detail.html?id=${news.id || ''}">
                    ${news.hasIcon ? `<img src="assets/icons/image_icon.svg" alt="Icon" class="title-media-icon">` : ''}${news.title}
                </a>
            </h2>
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
            <h2 class="right-news-title">
                <a href="detail.html?id=${news.id || ''}">
                    ${news.hasIcon ? `<img src="assets/icons/image_icon.svg" alt="Icon" class="title-media-icon">` : ''}${news.title}
                </a>
            </h2>
            <div class="right-news-content">
                <a href="detail.html?id=${news.id || ''}" class="right-news-img">
                    <img src="${news.image}"
                         alt="${news.title}"
                         class="right-news-image">
                </a>
                <div class="right-news-text">
                    <a href="category.html?category=${encodeURIComponent(news.category)}" class="news-topic">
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
            <a href="detail.html?id=${article.id}" class="article-image">
                <img src="${article.image}"
                     alt="${article.title}">
            </a>
            <div class="article-content">
                <h3 class="article-title">
                    <a href="detail.html?id=${article.id}">
                        ${article.hasIcon ? `<img src="assets/icons/image_icon.svg" alt="Icon" class="title-media-icon">` : ''}${article.title}
                    </a>
                </h3>
                <a href="category.html?category=${encodeURIComponent(article.category)}" class="news-topic">
                    ${article.category}
                </a>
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
    
    const subjects = ["Thị trường", "Doanh nghiệp", "Nền kinh tế", "Ngành nông nghiệp", "Các dự án", "Giải pháp", "Chính sách", "Đầu tư", "Sự kiện", "Hợp tác"];
    const topics = ["bất động sản", "tài chính ngân hàng", "thương mại dịch vụ", "phòng chống dịch bệnh", "chuyển đổi số", "phát triển hạ tầng", "xuất khẩu hàng hóa", "bảo vệ môi trường", "phát triển nguồn nhân lực", "năng lượng tái tạo"];
    const actions = ["gặp nhiều thuận lợi", "đón đầu cơ hội phục hồi", "được đẩy mạnh triển khai", "mang lại kết quả tích cực", "giúp tháo gỡ khó khăn", "hướng tới phát triển bền vững", "đạt được bước tiến lớn", "thu hút sự quan tâm của giới đầu tư"];
    
    const excerpts = [
        "Các chuyên gia phân tích đánh giá đây là thời cơ thuận lợi để đẩy mạnh cơ cấu và đổi mới mô hình tăng trưởng.",
        "Đại diện các hiệp hội ngành hàng cho rằng các cơ chế hỗ trợ mới sẽ tạo động lực phát triển lớn cho doanh nghiệp.",
        "Nghiên cứu thực tế cho thấy sự thay đổi rõ rệt trong xu hướng tiêu dùng và hành vi mua sắm của người dân.",
        "Nhiều giải pháp kỹ thuật số tiên tiến đã được đưa vào áp dụng nhằm tối ưu hóa chi phí vận hành và tăng năng suất.",
        "Ủy ban nhân dân tỉnh đã phê duyệt kế hoạch hỗ trợ kinh tế dài hạn hướng tới tăng trưởng xanh và bảo vệ sinh thái.",
        "Hội thảo khoa học tập trung thảo luận các giải pháp tháo gỡ khó khăn về mặt pháp lý và tiếp cận nguồn vốn ưu đãi.",
        "Báo cáo mới nhất chỉ ra sự chuyển dịch mạnh mẽ của dòng vốn đầu tư nước ngoài vào các ngành sản xuất mũi nhọn.",
        "Chương trình hành động quốc gia đặt mục tiêu đẩy nhanh tiến độ số hóa dịch vụ công phục vụ người dân tốt hơn."
    ];
    
    const generated = [];
    for (let i = 0; i < count; i++) {
        const id = startId + i;
        const category = categories[Math.floor(Math.random() * categories.length)];
        const image = images[Math.floor(Math.random() * images.length)];
        
        const title = `${subjects[Math.floor(Math.random() * subjects.length)]} ${topics[Math.floor(Math.random() * topics.length)]} ${actions[Math.floor(Math.random() * actions.length)]} trong giai đoạn mới.`;
        const excerpt = excerpts[Math.floor(Math.random() * excerpts.length)];
        const hasIcon = Math.random() < 0.25; // 25% chance of media icon
        
        generated.push({ id, title, category, image, excerpt, hasIcon });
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

    const footerContacts = document.getElementById("footer-contacts");
    if (footerContacts) {
        footerContacts.innerHTML = `
            <h3>${name}</h3>
            ${address ? `<p><strong>Địa chỉ:</strong> ${address}</p>` : ""}
            ${hotline ? `<p><strong>Hotline:</strong> ${hotline}</p>` : ""}
            ${email   ? `<p><strong>Email:</strong> ${email}</p>`   : ""}
        `;
    }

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

    const cards = [featured, ...rightNews];

    container.innerHTML = cards.map(news => `
        <article class="mobile-featured-card">
            <h2 class="mfc-title">
                <a href="detail.html?id=${news.id || ''}">
                    ${news.hasIcon ? `<img src="assets/icons/image_icon.svg" alt="Icon" class="title-media-icon">` : ''}${news.title}
                </a>
            </h2>
            <p class="mfc-desc">
                ${news.description || ""}
            </p>
            <a href="detail.html?id=${news.id || ''}">
                <img src="${news.image}" alt="${news.title}">
            </a>
            <div class="mfc-meta">
                <a href="category.html?category=${encodeURIComponent(news.category)}" class="news-topic">${news.category}</a>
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