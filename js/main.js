/* ==========================================================================
   1. MẢNG DỮ LIỆU GỐC 42 SẢN PHẨM (Link ảnh tuyệt đối từ kho CellphoneS)
   ========================================================================== */
const dbProducts = [
    // --- DANH MỤC: ĐIỆN THOẠI (30 sản phẩm) ---
    { id: 1, name: "iPhone 17 Pro Max 512GB", price: 38990000, oldPrice: 40990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-17-pro-cam_3.jpg", category: "phone", brand: "apple" },
    { id: 2, name: "iPhone 17 Pro 256GB", price: 33790000, oldPrice: 35000000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-17-pro-256-gb.png", category: "phone", brand: "apple" },
    { id: 3, name: "iPhone 17e 128GB", price: 27490000, oldPrice: 28990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_17e_pink_1.png", category: "phone", brand: "apple" },
    { id: 4, name: "iPhone 17 128GB", price: 23990000, oldPrice: 24990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_17_256gb-3_3.jpg", category: "phone", brand: "apple" },
    { id: 5, name: "iPhone 16 Pro Max 256GB", price: 29500000, oldPrice: 31990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-16-pro-max.png", category: "phone", brand: "apple" },
    { id: 6, name: "iPhone 16 Pro 128GB", price: 25490000, oldPrice: 27490000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-16-pro_1.png", category: "phone", brand: "apple" },
    { id: 7, name: "iPhone 16 Plus 128GB", price: 22500000, oldPrice: 24990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-16-plus-1.png", category: "phone", brand: "apple" },
    { id: 8, name: "iPhone 16 128GB", price: 19990000, oldPrice: 21990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-16-1.png", category: "phone", brand: "apple" },
    { id: 9, name: "iPhone 15 Pro Max 256GB", price: 26490000, oldPrice: 29990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_3.png", category: "phone", brand: "apple" },
    { id: 10, name: "iPhone 13 128GB", price: 13490000, oldPrice: 15990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-13_2_2.jpg", category: "phone", brand: "apple" },

    { id: 11, name: "Samsung Galaxy S24 Ultra 512GB", price: 27990000, oldPrice: 33990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/s/ss-s24-ultra-den-600_1_1_1.png", category: "phone", brand: "samsung" },
    { id: 12, name: "Samsung Galaxy S24 Plus 256GB", price: 21490000, oldPrice: 25990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/g/a/galaxy-s24-plus-tim_4_1_1.png", category: "phone", brand: "samsung" },
    { id: 13, name: "Samsung Galaxy S24 128GB", price: 17490000, oldPrice: 22990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/d/i/dien-thoai-samsung-galaxy-s24-fe_3__4.png", category: "phone", brand: "samsung" },
    { id: 14, name: "Samsung Galaxy Z Fold6 256GB", price: 40990000, oldPrice: 43990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-z-fold-6-xanh_5__1_1_1_1.png", category: "phone", brand: "samsung" },
    { id: 15, name: "Samsung Galaxy Z Flip6 256GB", price: 24990000, oldPrice: 28990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-z-flip-6-xanh-duong-6_2_2_1_1_1.png", category: "phone", brand: "samsung" },
    { id: 16, name: "Samsung Galaxy S23 Ultra 256GB", price: 20990000, oldPrice: 26990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/2/s23-ultra-xanh_4_1_3_1_1_1.png", category: "phone", brand: "samsung" },
    { id: 17, name: "Samsung Galaxy A55 5G 128GB", price: 9690000, oldPrice: 11490000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-a55.png", category: "phone", brand: "samsung" },
    { id: 18, name: "Samsung Galaxy A35 5G 128GB", price: 7990000, oldPrice: 9290000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/m/sm-a356_galaxy_a35_awesome_navy_ui_2_1.png", category: "phone", brand: "samsung" },
    { id: 19, name: "Samsung Galaxy A16 128GB", price: 4290000, oldPrice: 4990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/d/i/dien-thoai-samsung-galaxy-a16_3.png", category: "phone", brand: "samsung" },
    { id: 20, name: "Samsung Galaxy M55 5G", price: 8990000, oldPrice: 10490000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/d/i/dien-thoai-samsung-galaxy-m55_1__2.png", category: "phone", brand: "samsung" },

    { id: 21, name: "Xiaomi 14 Ultra 5G 512GB", price: 29990000, oldPrice: 32990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-14-ultra.jpg", category: "phone", brand: "xiaomi" },
    { id: 22, name: "Xiaomi 14 256GB", price: 19990000, oldPrice: 22990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-14_4.png", category: "phone", brand: "xiaomi" },
    { id: 23, name: "Xiaomi 13T Pro 5G", price: 14490000, oldPrice: 16990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiami-13t-xanh-01_1_1_1_2_1_1.jpg", category: "phone", brand: "xiaomi" },
    { id: 24, name: "Xiaomi Redmi Note 13 Pro", price: 9490000, oldPrice: 10990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-redmi-note-13-pro_1__2_1_1_1_1_1_1.png", category: "phone", brand: "xiaomi" },
    { id: 25, name: "Xiaomi Redmi Note 14 Pro", price: 6790000, oldPrice: 7990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/d/i/dien-thoai-xiaomi-redmi-note-14-pro-plus-den.png", category: "phone", brand: "xiaomi" },
    { id: 26, name: "Xiaomi Redmi Note 11", price: 4590000, oldPrice: 5290000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/8/0/800x800-640x640-5_4_2_1.png", category: "phone", brand: "xiaomi" },
    { id: 27, name: "Xiaomi Redmi 13 128GB", price: 3990000, oldPrice: 4490000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/d/i/dien-thoai-xiaomi-redmi-13_20__1_2.png", category: "phone", brand: "xiaomi" },
    { id: 28, name: "Xiaomi Redmi 13C 128GB", price: 3090000, oldPrice: 3490000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-redmi-13c_21__1.png", category: "phone", brand: "xiaomi" },
    { id: 29, name: "Xiaomi POCO X6 Pro", price: 8990000, oldPrice: 9990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/_/t_i_xu_ng_20__5_1_1_1_2.png", category: "phone", brand: "xiaomi" },
    { id: 30, name: "Xiaomi Poco M6 Pro 256GB", price: 5490000, oldPrice: 6490000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-poco-m6-pro-8gb-256gb-1_1_1.png", category: "phone", brand: "xiaomi" },

    // --- DANH MỤC: PHỤ KIỆN (12 sản phẩm) ---
    { id: 31, name: "Tai nghe Apple AirPods 3", price: 4390000, oldPrice: 5490000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/a/i/airpods_pro_3_sep25_pdp_image_position_2__vn-vi_1.png", category: "accessory", brand: "apple" },
    { id: 32, name: "Tai nghe Apple AirPods Pro 2", price: 5890000, oldPrice: 6990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/a/i/airpods_pro_2_sep24_pdp_image_position_2__vn-vi.jpg", category: "accessory", brand: "apple" },
    { id: 33, name: "Ốp lưng Magsafe iPhone 17 Pro", price: 1450000, oldPrice: 1690000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/op-lung-iphone-17-pro-memumi-with-magsafe-clear_1_.png", category: "accessory", brand: "apple" },
    { id: 34, name: "Sạc Anker Nano thông minh", price: 850000, oldPrice: 1200000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/c/u/cu-sac-anker-nano-45w-a121d_1_.png", category: "accessory", brand: "anker" },
    { id: 35, name: "Pin dự phòng Anker PowerCore 20000mAh", price: 1100000, oldPrice: 1450000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/a/n/anker_a1363_2.png", category: "accessory", brand: "anker" },
    { id: 36, name: "Củ sạc Anker Zolo", price: 290000, oldPrice: 400000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/f/r/frame_1_78__1.png", category: "accessory", brand: "anker" },
    { id: 37, name: "Loa Bluetooth JBL Flip 6", price: 2990000, oldPrice: 3490000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/j/b/jbl_flip_6_5.png", category: "accessory", brand: "jbl" },
    { id: 38, name: "Loa Bluetooth JBL Charge 5", price: 3990000, oldPrice: 4500000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/o/loa-jbl-charge-5-den-black-4.jpg", category: "accessory", brand: "jbl" },
    { id: 39, name: "Tai nghe không dây JBL Tune Flex", price: 1890000, oldPrice: 2290000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/a/tai-nghe-khong-day-jbl-tune-flex-2-den_8__1.png", category: "accessory", brand: "jbl" },
    { id: 40, name: "Tai nghe chụp tai Sony WH-1000XM5", price: 6990000, oldPrice: 8490000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/a/tai-nghe-chup-tai-sony-wh-1000xm5-4.png", category: "accessory", brand: "sony" },
    { id: 41, name: "Tai nghe True Wireless Sony WF-C500", price: 1490000, oldPrice: 1990000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/1/1/11_47.png", category: "accessory", brand: "sony" },
    { id: 42, name: "Loa không dây Sony SRS-XB100", price: 1290000, oldPrice: 1500000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/o/loa-bluetooth-sony-srs-xb100-6.png", category: "accessory", brand: "sony" }
];

/* ==========================================================================
   2. KHỞI TẠO & QUẢN LÝ GIỎ HÀNG (LocalStorage)
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem('PHONE_STORE_CART')) || [];

function updateCartIconCount() {
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        let totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCountEl.innerText = totalItems;
    }
}

function saveCartToStorage() {
    localStorage.setItem('PHONE_STORE_CART', JSON.stringify(cart));
    updateCartIconCount();
}

window.addToCart = function(productId, quantity = 1) {
    const product = dbProducts.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    saveCartToStorage();
    alert(`Đã thêm "${product.name}" vào giỏ hàng thành công!`);
};

/* ==========================================================================
   3. XỬ LÝ LOGIC TRANG CHỦ (index.html) - CHIA LƯỚI BOOTSTRAP ĐỘNG
   ========================================================================== */
function initHomepage() {
    const phoneGrid = document.getElementById('phone-grid');
    const accessoryGrid = document.getElementById('accessory-grid');

    if (!phoneGrid || !accessoryGrid) return; 

    // ĐÂY LÀ DÒNG QUAN TRỌNG NHẤT: 
    // Lấy dữ liệu từ LocalStorage, nếu chưa có thì mới dùng dbProducts mặc định
    const data = JSON.parse(localStorage.getItem('PHONE_STORE_DB')) || dbProducts;

    function renderProducts(productsList) {
        phoneGrid.innerHTML = '';
        accessoryGrid.innerHTML = '';

        productsList.forEach(prod => {
            const formattedPrice = prod.price.toLocaleString('vi-VN') + ' đ';
            const formattedOldPrice = prod.oldPrice ? prod.oldPrice.toLocaleString('vi-VN') + ' đ' : '';

            const productHTML = `
                <div class="col">
                    <article class="product-item">
                        <span class="${prod.category === 'phone' ? 'tag' : 'tag-accessory'}">
                            ${prod.category === 'phone' ? 'Trả góp 0%' : 'Hot Sale'}
                        </span>
                        <img src="${prod.image}" alt="${prod.name}">
                        <h3>${prod.name}</h3>
                        <p class="price">${formattedPrice} ${prod.oldPrice ? `<del>${formattedOldPrice}</del>` : ''}</p>
                        <a href="detail.html?id=${prod.id}" class="btn-detail">Xem chi tiết</a>
                        <button class="btn-detail" onclick="addToCart(${prod.id})" style="background-color: #ff4d4d; color: white; margin-top: 5px; border: none; cursor: pointer;">
                            <i class="fas fa-cart-plus"></i> Thêm vào giỏ
                        </button>
                    </article>
                </div>
            `;

            if (prod.category === 'phone') {
                phoneGrid.innerHTML += productHTML;
            } else if (prod.category === 'accessory') {
                accessoryGrid.innerHTML += productHTML;
            }
        });

        if (phoneGrid.children.length === 0) phoneGrid.innerHTML = '<p style="width:100%; text-align:center; padding:20px;">Không tìm thấy máy phù hợp!</p>';
        if (accessoryGrid.children.length === 0) accessoryGrid.innerHTML = '<p style="width:100%; text-align:center; padding:20px;">Không tìm thấy phụ kiện phù hợp!</p>';
    }

    // GỌI RENDER VỚI BIẾN 'data' (Dữ liệu đã được cập nhật từ Admin)
    renderProducts(data);

    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-box button');
    const applyFilterBtn = document.querySelector('.btn-apply-filter');

    function executeFilterAndSearch() {
        // 1. Lấy dữ liệu mới nhất từ Storage
        let filtered = JSON.parse(localStorage.getItem('PHONE_STORE_DB')) || dbProducts;

        // 2. Lọc theo từ khóa tìm kiếm
        if (searchInput && searchInput.value.trim() !== '') {
            const keyword = searchInput.value.toLowerCase().trim();
            filtered = filtered.filter(p => p.name.toLowerCase().includes(keyword));
        }

        // 3. Lọc theo danh mục (Checkbox)
        const categoryCheckboxes = document.querySelectorAll('.filter-sidebar .filter-group:nth-of-type(1) input[type="checkbox"]');
        let selectedCategories = [];
        categoryCheckboxes.forEach(cb => { if (cb.checked) selectedCategories.push(cb.value); });

        if (selectedCategories.length > 0) {
            filtered = filtered.filter(p => selectedCategories.includes(p.category));
        } else {
            filtered = []; 
        }

        // 4. Lọc theo thương hiệu (Checkbox)
        const brandCheckboxes = document.querySelectorAll('.filter-sidebar .filter-group:nth-of-type(2) input[type="checkbox"]');
        let selectedBrands = [];
        brandCheckboxes.forEach(cb => { if (cb.checked) selectedBrands.push(cb.value); });

        if (selectedBrands.length > 0) {
            filtered = filtered.filter(p => selectedBrands.includes(p.brand));
        }

        // 5. MỚI THÊM: Lọc theo mức giá (Radio)
        const selectedPriceRadio = document.querySelector('.filter-sidebar input[name="price-filter"]:checked');
        if (selectedPriceRadio) {
            const priceValue = selectedPriceRadio.value;
            filtered = filtered.filter(p => {
                const price = Number(p.price);
                if (priceValue === 'under-10') return price < 10000000;
                if (priceValue === '10-20') return price >= 10000000 && price <= 20000000;
                if (priceValue === 'over-20') return price > 20000000;
                return true;
            });
        }

        // 6. Hiển thị kết quả
        renderProducts(filtered);

        // 7. Ẩn/Hiện khối tiêu đề danh mục
        const phoneBlock = phoneGrid.closest('.category-block');
        const accessoryBlock = accessoryGrid.closest('.category-block');
        if (phoneBlock) phoneBlock.style.display = selectedCategories.includes('phone') ? 'block' : 'none';
        if (accessoryBlock) accessoryBlock.style.display = selectedCategories.includes('accessory') ? 'block' : 'none';
    }

    if (searchBtn) searchBtn.addEventListener('click', executeFilterAndSearch);
    if (applyFilterBtn) applyFilterBtn.addEventListener('click', executeFilterAndSearch);
}
/* ==========================================================================
   4. XỬ LÝ LOGIC TRANG CHI TIẾT (detail.html) - THÔNG SỐ DÀI TỰ ĐỘNG
   ========================================================================== */
function initDetailPage() {
    const detailMain = document.querySelector('.detail-page-main');
    const mainImg = document.querySelector('.main-image img');
    if (!detailMain || !mainImg) return; 

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1; 

    const product = dbProducts.find(p => p.id === productId);
    if (!product) {
        detailMain.innerHTML = "<h2>Sản phẩm không có trên hệ thống!</h2>";
        return;
    }

    document.querySelector('.product-title-bar h2').innerText = `${product.name} | Định cấu hình phân phối chính hãng`;
    mainImg.src = product.image;
    document.querySelectorAll('.thumb-item img').forEach(img => img.src = product.image);

    const storageGroupParent = document.querySelector('.option-group:nth-of-type(1)');
    const storageGroup = storageGroupParent ? storageGroupParent.querySelector('.option-buttons') : null;
    const colorGroup = document.querySelector('.option-group:nth-of-type(2) .option-buttons');

    if (product.category === 'accessory') {
        if (storageGroupParent) storageGroupParent.style.display = 'none';
    } else {
        if (storageGroupParent) storageGroupParent.style.display = 'block';
        if (storageGroup) {
            const basePrice = product.price;
            storageGroup.innerHTML = `
                <button class="btn-opt active" data-price="${basePrice}">128GB <br> ${basePrice.toLocaleString('vi-VN')}đ</button>
                <button class="btn-opt" data-price="${basePrice + 3000000}">256GB <br> ${(basePrice + 3000000).toLocaleString('vi-VN')}đ</button>
                <button class="btn-opt" data-price="${basePrice + 7000000}">512GB <br> ${(basePrice + 7000000).toLocaleString('vi-VN')}đ</button>
            `;

            const storageButtons = storageGroup.querySelectorAll('.btn-opt');
            storageButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    storageGroup.querySelector('.btn-opt.active').classList.remove('active');
                    this.classList.add('active');
                    const selectedPrice = parseInt(this.getAttribute('data-price'));
                    alert(`Đã đổi sang dung lượng có giá: ${selectedPrice.toLocaleString('vi-VN')} đ`);
                });
            });
        }
    }

    if (colorGroup) {
        let colors = ["Đen Đặc Biệt", "Trắng Tinh Tế", "Xanh Thời Thượng"]; 
        if (product.category === 'phone') {
            if (product.brand === 'apple') colors = ["Titan Sa Mạc", "Titan Tự Nhiên", "Titan Trắng"];
            else if (product.brand === 'samsung') colors = ["Xám Tinh Vân", "Tím Indigo", "Vàng Amber"];
            else if (product.brand === 'xiaomi') colors = ["Xanh Cẩm Thạch", "Đen Nhám Aero"];
        }

        colorGroup.innerHTML = colors.map((color, idx) => `
            <button class="btn-opt ${idx === 0 ? 'active' : ''}">${color}</button>
        `).join('');

        const colorButtons = colorGroup.querySelectorAll('.btn-opt');
        colorButtons.forEach((btn, idx) => {
            btn.addEventListener('click', function() {
                colorGroup.querySelector('.btn-opt.active').classList.remove('active');
                this.classList.add('active');
                
                let finalFilter = 'none';
                const selectedColorName = this.innerText.trim();

                if (idx !== 0) {
                    switch(selectedColorName) {
                        case "Titan Tự Nhiên": finalFilter = 'grayscale(1) sepia(0.2) brightness(0.95)'; break;
                        case "Titan Trắng": case "Trắng Tinh Tế": finalFilter = 'grayscale(1) brightness(1.4)'; break;
                        case "Đen Nhám Aero": case "Đen Đặc Biệt": finalFilter = 'grayscale(1) brightness(0.4)'; break;
                        case "Tím Indigo": finalFilter = 'sepia(1) hue-rotate(235deg) saturate(2)'; break;
                        case "Vàng Amber": finalFilter = 'sepia(1) hue-rotate(5deg) saturate(2.5)'; break;
                        case "Xanh Thời Thượng": finalFilter = 'sepia(1) hue-rotate(165deg) saturate(2)'; break;
                    }
                }
                mainImg.style.filter = finalFilter;
            });
        });
    }

    // ĐỔ BẢNG THÔNG SỐ CHI TIẾT DÀI
    const specsTable = document.querySelector('.specs-table');
    if (specsTable) {
        if (product.category === 'accessory') {
            specsTable.innerHTML = `
                <tr><td><strong>Loại linh kiện</strong></td><td>Phụ kiện công nghệ cao cấp</td></tr>
                <tr><td><strong>Thương hiệu</strong></td><td>${product.brand.toUpperCase()}</td></tr>
                <tr><td><strong>Cấu hình kết nối</strong></td><td>Bluetooth v5.3 / Công nghệ sạc siêu nhanh cách điện An toàn</td></tr>
                <tr><td><strong>Chế độ bảo hành</strong></td><td>12 tháng chính hãng lỗi 1 đổi 1 tận nơi</td></tr>
            `;
        } else {
            let screen = "6.3 inches, Super Retina XDR OLED, Tần số quét 120Hz";
            let chip = "Apple A19 Pro siêu mạnh thế hệ mới";
            let ram = "8 GB";
            let cam = "Chính 48MP & Thu phóng quang học 5x sắc nét";
            let pin = "4422 mAh, Sạc từ tính MagSafe tiện lợi";
            let os = "iOS 26 mới nhất";

            if (product.brand === 'samsung') {
                screen = "6.8 inches, Dynamic AMOLED 2X, Độ phân giải QHD+";
                chip = "Snapdragon 8 Gen 3 Tích hợp Trí tuệ Nhân tạo AI";
                ram = "12 GB";
                cam = "Mắt cảm biến 200MP, Thu phóng kỹ thuật số 100x";
                pin = "5000 mAh, Sạc nhanh dây cáp 45W";
                os = "Android 16, Giao diện One UI";
            } else if (product.brand === 'xiaomi') {
                screen = "6.73 inches, LTPO AMOLED độ sáng 3000 nits";
                chip = "MediaTek Dimensity 9300+ tiến trình cao cấp";
                ram = "16 GB";
                cam = "Hệ thống 4 camera thương hiệu Leica cao cấp 50MP";
                pin = "5000 mAh, Công suất sạc siêu tốc HyperCharge 120W";
                os = "Android 16, Hệ điều hành mới HyperOS";
            }

            specsTable.innerHTML = `
                <tr><td><strong>Màn hình hiển thị</strong></td><td>${screen}</td></tr>
                <tr><td><strong>Vi xử lý (CPU)</strong></td><td>${chip}</td></tr>
                <tr><td><strong>Dung lượng RAM</strong></td><td>${ram}</td></tr>
                <tr><td><strong>Camera thu hình</strong></td><td>${cam}</td></tr>
                <tr><td><strong>Dung lượng Pin</strong></td><td>${pin}</td></tr>
                <tr><td><strong>Hệ điều hành</strong></td><td>${os}</td></tr>
            `;
        }
    }

    const btnAddToCartLarge = document.querySelector('.btn-add-to-cart-large');
    const btnBuyNow = document.querySelector('.btn-buy-now');
    if (btnAddToCartLarge) btnAddToCartLarge.onclick = () => window.addToCart(product.id);
    if (btnBuyNow) {
        btnBuyNow.onclick = () => {
            window.addToCart(product.id);
            window.location.href = 'cart.html';
        };
    }
}

/* ==========================================================================
   5. XỬ LÝ LOGIC GIỎ HÀNG VÀ THANH TOÁN (cart.html / checkout.html)
   ========================================================================== */
function initCartPage() {
    const cartTableBody = document.querySelector('.cart-table tbody');
    const totalPriceEl = document.querySelector('.cart-summary h3 span');
    if (!cartTableBody || !totalPriceEl) return;

    function renderCartRows() {
        cartTableBody.innerHTML = '';
        let totalCartPrice = 0;

        if (cart.length === 0) {
            cartTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 30px; font-weight: bold;">Giỏ hàng của bạn đang trống!</td></tr>`;
            totalPriceEl.innerText = '0 đ';
            return;
        }

        cart.forEach((item, index) => {
            const itemSubtotal = item.price * item.quantity;
            totalCartPrice += itemSubtotal;

            cartTableBody.innerHTML += `
                <tr>
                    <td><img src="${item.image}" alt="${item.name}" width="50"></td>
                    <td>${item.name}</td>
                    <td>${item.price.toLocaleString('vi-VN')} đ</td>
                    <td><input type="number" value="${item.quantity}" min="1" onchange="changeQuantity(${index}, this.value)"></td>
                    <td><button class="btn-delete" onclick="deleteCartItem(${index})"><i class="fas fa-trash"></i> Xóa</button></td>
                </tr>
            `;
        });
        totalPriceEl.innerText = totalCartPrice.toLocaleString('vi-VN') + ' đ';
    }

    window.changeQuantity = function(index, newQty) {
        let qty = parseInt(newQty);
        if (isNaN(qty) || qty < 1) qty = 1;
        cart[index].quantity = qty;
        saveCartToStorage();
        renderCartRows();
    };

    window.deleteCartItem = function(index) {
        if (confirm(`Xóa sản phẩm khỏi giỏ hàng?`)) {
            cart.splice(index, 1);
            saveCartToStorage();
            renderCartRows();
        }
    };

    renderCartRows();

    const btnCheckout = document.querySelector('.btn-checkout');
    if (btnCheckout) {
        btnCheckout.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Vui lòng chọn thêm sản phẩm trước khi thanh toán!');
                return;
            }
            window.location.href = 'checkout.html';
        });
    }
}

function initCheckoutPage() {
    const checkoutMain = document.getElementById('checkout-page-main');
    const itemsListEl = document.getElementById('checkout-items-list');
    if (!checkoutMain || !itemsListEl) return;

    let totalOrderPrice = 0;
    itemsListEl.innerHTML = '';

    cart.forEach(item => {
        const itemSubtotal = item.price * item.quantity;
        totalOrderPrice += itemSubtotal;
        itemsListEl.innerHTML += `
            <div style="display: flex; gap: 12px; align-items: center; margin-bottom:10px;">
                <img src="${item.image}" width="40" style="object-fit: contain;">
                <div style="flex:1;"><h6>${item.name}</h6><small>SL: ${item.quantity}</small></div>
                <span style="color:#ff4d4d; font-weight:bold;">${itemSubtotal.toLocaleString('vi-VN')} đ</span>
            </div>
        `;
    });

    document.getElementById('checkout-subtotal').innerText = totalOrderPrice.toLocaleString('vi-VN') + ' đ';
    document.getElementById('checkout-total').innerText = totalOrderPrice.toLocaleString('vi-VN') + ' đ';

    document.getElementById('checkout-form').addEventListener('submit', function(e) {
        e.preventDefault();
        checkoutMain.innerHTML = `
            <div style="max-width: 600px; margin: 40px auto; background: white; padding: 40px; border-radius: 8px; text-align: center; box-shadow:0 4px 15px rgba(0,0,0,0.05);">
                <h2 style="color: #28a745; font-weight: bold;"><i class="fas fa-check-circle"></i> ĐẶT HÀNG THÀNH CÔNG!</h2>
                <p>Cảm ơn bạn đã trải nghiệm mua sắm tại PhoneStore. Đơn hàng đang được đóng gói giao tới địa chỉ của bạn!</p>
                <a href="index.html" class="btn-banner" style="display:inline-block; margin-top:20px; text-decoration:none;">Quay về trang chủ</a>
            </div>
        `;
        cart = [];
        saveCartToStorage();
    });
}

/* ==========================================================================
   6. CÁC TIỆN ÍCH BỔ TRỢ (Ẩn hiện pass, Cuộn lên đầu, Xem tin tức)
   ========================================================================== */
window.togglePasswordVisibility = function(inputId) {
    const passwordInput = document.getElementById(inputId);
    if (!passwordInput) return;
    const icon = passwordInput.nextElementSibling.querySelector('i');
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        icon.className = "fas fa-eye-slash";
    } else {
        passwordInput.type = "password";
        icon.className = "fas fa-eye";
    }
};

window.viewNewsArticle = function(id) {
    alert("Hệ thống đang mở nội dung bài báo chi tiết của tác giả!");
};

function handleScrollToTopButton() {
    const toTopBtn = document.querySelector('.btn-to-top');
    if (!toTopBtn) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) toTopBtn.classList.add('show');
        else toTopBtn.classList.remove('show');
    });
}

/* ==========================================================================
   7. XỬ LÝ LOGIC ĐĂNG NHẬP & ĐĂNG KÝ (login.html)
   ========================================================================== */
function initAuthPage() {
    const loginForm = document.querySelector('.form-login form');
    const registerForm = document.querySelector('.form-register form');

    // Xử lý Đăng nhập
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const user = document.getElementById('login-username').value;
            const pass = document.getElementById('login-password').value;

            // Kiểm tra Admin
            if (user === 'admin' && pass === '123456') {
                alert('Chào Admin!');
                window.location.href = 'admin.html';
            } else {
                alert('Đăng nhập thành công (Mô phỏng)!');
                window.location.href = 'index.html';
            }
        });
    }

    // Xử lý Đăng ký
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Đăng ký tài khoản thành công!');
            // Chuyển về tab đăng nhập sau khi đăng ký xong
            document.getElementById('tab-login').checked = true;
        });
    }
}
//admin
function initAdminPage() {
    const tableBody = document.getElementById('admin-product-table');
    if (!tableBody) return;

    dbProducts.forEach(prod => {
        tableBody.innerHTML += `
            <tr>
                <td>${prod.id}</td>
                <td>${prod.name}</td>
                <td>${prod.price.toLocaleString()} đ</td>
                <td>
                    <button class="btn btn-sm btn-warning">Sửa</button>
                    <button class="btn btn-sm btn-danger">Xóa</button>
                </td>
            </tr>
        `;
    });
}
/* ==========================================================================
   8. LOGIC QUẢN LÝ SẢN PHẨM ADMIN ĐÃ ÁP DỤNG JQUERY
   ========================================================================== */
window.handleAddNewProduct = function() {
    // Dùng jQuery $().val() để lấy giá trị từ input nhanh hơn JS thuần
    const name = $('#new-name').val();
    const price = parseInt($('#new-price').val());
    const img = $('#new-img').val();

    if (!name || !price) {
        alert("Vui lòng nhập đầy đủ tên và giá!");
        return;
    }

    const newProd = {
        id: dbProducts.length + 1,
        name: name,
        price: price,
        image: img || "https://picsum.photos/200/200",
        category: "phone",
        brand: "apple"
    };

    dbProducts.push(newProd);
    localStorage.setItem('PHONE_STORE_DB', JSON.stringify(dbProducts));

    alert("Đã thêm sản phẩm thành công!");
    location.reload(); 
};

window.deleteProduct = function(id) {
    if (confirm("Bạn muốn xóa sản phẩm này?")) {
        const index = dbProducts.findIndex(p => p.id === id);
        dbProducts.splice(index, 1);
        localStorage.setItem('PHONE_STORE_DB', JSON.stringify(dbProducts));
        location.reload();
    }
};

// Cập nhật hàm initAdminPage bằng cú pháp jQuery
function initAdminPage() {
    // Dùng jQuery để chọn phần tử table body thông qua ID
    const $tableBody = $('#admin-product-table');
    if ($tableBody.length === 0) return; // Kiểm tra nếu không ở trang admin thì dừng

    const storedDb = JSON.parse(localStorage.getItem('PHONE_STORE_DB')) || dbProducts;
    
    $tableBody.empty(); // jQuery: Xóa sạch nội dung cũ trong bảng tương đương innerHTML = ''
    
    storedDb.forEach(prod => {
        // Tạo chuỗi HTML cho từng hàng
        const rowHTML = `
            <tr>
                <td>${prod.id}</td>
                <td>${prod.name}</td>
                <td>${prod.price.toLocaleString()} đ</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteProduct(${prod.id})">Xóa</button>
                </td>
            </tr>
        `;
        $tableBody.append(rowHTML); // jQuery: Thêm hàng mới vào cuối bảng cực kỳ mượt mà
    });
}
/* ==========================================================================
   9. XỬ LÝ CLICK ĐỌC BÀI BÁO TIN TỨC TRỰC TIẾP TRÊN WEB
   ========================================================================== */
window.viewNewsArticle = function(articleId) {
    const mainElement = document.querySelector('main');
    if (!mainElement) return;

    if (articleId === 1) {
        mainElement.innerHTML = `
            <div style="max-width: 850px; margin: 40px auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.06); color: #333;">
                <a href="index.html" style="display: inline-flex; align-items: center; gap: 6px; color: #ff4d4d; font-weight: bold; margin-bottom: 25px; text-decoration: none; font-size: 14px;">
                    <i class="fas fa-arrow-left"></i> Quay lại trang chủ mua sắm
                </a>
                <h1 style="font-size: 28px; line-height: 1.4; margin-bottom: 15px; color: #1a1a1a; font-weight: 800;">Đánh giá chi tiết iPhone 17 Pro: Titan Sa Mạc có đáng mua?</h1>
                <p style="color: #777; font-size: 13px; margin-bottom: 25px; border-bottom: 1px solid #eee; padding-bottom: 15px;">📅 Đăng ngày: 02/06/2026 | ✍️ Tác giả: Biên tập viên Trương Minh Khang</p>
                
                <p style="font-size: 16px; margin-bottom: 20px; font-weight: 600; line-height: 1.7; color: #222;">
                    iPhone 17 Pro năm nay đã chính thức cập bến thị trường Việt Nam mang theo một làn sóng thảo luận vô cùng sôi nổi, đặc biệt là phiên bản màu sắc mới mang tên Titan Sa Mạc.
                </p>
                
                <h3 style="font-size: 19px; color: #1a1a1a; margin: 25px 0 12px; font-weight: 700;">1. Sức hút khó cưỡng từ sắc vàng Titan Sa Mạc</h3>
                <p style="font-size: 15px; margin-bottom: 15px; line-height: 1.8; color: #444;">
                    Không giống sắc vàng gold bóng bẩy của các thế hệ trước, Titan Sa Mạc mang hơi hướng một tông màu vàng cát mịn màng kết hợp mặt lưng kính mờ nhám độc đáo. Tùy thuộc vào môi trường và góc độ ánh sáng, mặt lưng có thể thay đổi nhẹ từ sắc vàng nhẹ sang tông màu đồng trầm ấm vô cùng sang trọng và lịch lãm.
                </p>

                <h3 style="font-size: 19px; color: #1a1a1a; margin: 25px 0 12px; font-weight: 700;">2. Hiệu năng đỉnh cao của tiến trình chip Apple A19 Pro</h3>
                <p style="font-size: 15px; margin-bottom: 15px; line-height: 1.8; color: #444;">
                    Được tích hợp bộ vi xử lý Apple A19 Pro tối tân sản xuất trên tiến trình cải tiến, máy đạt điểm hiệu năng kỷ lục trên mọi bảng xếp hạng công nghệ. Toàn bộ các tác vụ nặng như edit video 4K trực tiếp hoặc chiến các tựa game thế giới mở đồ họa nặng đều diễn ra trơn tru mà không gặp phải hiện tượng quá nhiệt hay tụt giảm khung hình giật lag.
                </p>

                <h3 style="font-size: 19px; color: #1a1a1a; margin: 25px 0 12px; font-weight: 700;">3. Có nên nâng cấp ở thời điểm hiện tại?</h3>
                <p style="font-size: 15px; margin-bottom: 30px; line-height: 1.8; color: #444;">
                    Nếu bạn đang tìm kiếm một sản phẩm đỉnh cao hội tụ đủ mọi yếu tố công nghệ thời thượng từ thiết đề bền bỉ, màn hình mượt mà cho đến cụm camera thu phóng quang học siêu sắc nét, iPhone 17 Pro Titan Sa Mạc chắc chắn là sự đầu tư xứng đáng nhất năm nay.
                </p>

                <div style="text-align: center; border-top: 1px dashed #ddd; padding-top: 25px;">
                    <a href="index.html" style="display: inline-block; background: #ff4d4d; color: white; padding: 12px 35px; border-radius: 5px; font-weight: bold; text-decoration: none; font-size: 14px;">Quay Về Trang Chủ</a>
                </div>
            </div>
        `;
    } else if (articleId === 2) {
        mainElement.innerHTML = `
            <div style="max-width: 850px; margin: 40px auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.06); color: #333;">
                <a href="index.html" style="display: inline-flex; align-items: center; gap: 6px; color: #ff4d4d; font-weight: bold; margin-bottom: 25px; text-decoration: none; font-size: 14px;">
                    <i class="fas fa-arrow-left"></i> Quay lại trang chủ mua sắm
                </a>
                <h1 style="font-size: 28px; line-height: 1.4; margin-bottom: 15px; color: #1a1a1a; font-weight: 800;">Mẹo tiết kiệm pin tối đa trên các dòng điện thoại hiện nay</h1>
                <p style="color: #777; font-size: 13px; margin-bottom: 25px; border-bottom: 1px solid #eee; padding-bottom: 15px;">📅 Đăng ngày: 31/05/2026 | ✍️ Tác giả: Chuyên gia điện thoại Đặng Chí Dũng</p>
                
                <p style="font-size: 16px; margin-bottom: 20px; font-weight: 600; line-height: 1.7; color: #222;">
                    Hệ điều hành Android nổi tiếng thế giới nhờ sự đa dạng tùy biến cao. Tuy nhiên, nếu bạn không tối ưu cài đặt một cách hợp lý thì thiết bị rất dễ bị hao hụt dung lượng pin nhanh chóng bởi các phần mềm ngầm chạy liên tục.
                </p>
                
                <h3 style="font-size: 19px; color: #1a1a1a; margin: 25px 0 12px; font-weight: 700;">1. Tận dụng tối đa giao diện chế độ tối (Dark Mode)</h3>
                <p style="font-size: 15px; margin-bottom: 15px; line-height: 1.8; color: #444;">
                    Hầu hết điện thoại thông minh Android trung và cao cấp hiện nay đều dùng tấm nền màn hình AMOLED hoặc OLED. Khi bật Dark Mode, các bóng đèn LED hiển thị vùng màu đen sẽ được tắt hoàn toàn, giúp máy tiết kiệm từ 20% đến 35% điện năng so với giao diện trắng thông thường.
                </p>

                <h3 style="font-size: 19px; color: #1a1a1a; margin: 25px 0 12px; font-weight: 700;">2. Đưa các phần mềm ít dùng vào trạng thái nghỉ sâu (Deep Sleep)</h3>
                <p style="font-size: 15px; margin-bottom: 15px; line-height: 1.8; color: #444;">
                    Hãy truy cập Cài đặt > Quản lý pin > Giới hạn chạy ngầm. Tại đây bạn hãy chọn thêm các app ít khi mở (như app mua sắm, chỉnh ảnh, game giải trí) vào danh sách Đóng băng hoặc Ngủ sâu để chặn đứng việc chúng tự động kích hoạt CPU chạy nền làm hao pin chạy ngầm.
                </p>

                <h3 style="font-size: 19px; color: #1a1a1a; margin: 25px 0 12px; font-weight: 700;">3. Tắt tính năng tự động dò tìm kết nối mạng không dây liên tục</h3>
                <p style="font-size: 15px; margin-bottom: 30px; line-height: 1.8; color: #444;">
                    Ngay cả khi bạn đã tắt Wifi hoặc Bluetooth trên bảng công cụ nhanh, Android vẫn chạy ngầm chế độ quét vị trí lân cận. Hãy vào Cài đặt vị trí > Dịch vụ vị trí > Tắt tính năng "Quét tìm Wifi" và "Quét tìm Bluetooth" để tiết kiệm pin thêm đáng kể.
                </p>

                <div style="text-align: center; border-top: 1px dashed #ddd; padding-top: 25px;">
                    <a href="index.html" style="display: inline-block; background: #ff4d4d; color: white; padding: 12px 35px; border-radius: 5px; font-weight: bold; text-decoration: none; font-size: 14px;">Quay Về Trang Chủ</a>
                </div>
            </div>
        `;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// KHỞI ĐỘNG ĐỒNG BỘ MODULE TOÀN HỆ THỐNG
document.addEventListener('DOMContentLoaded', () => {
    updateCartIconCount();
    initHomepage();
    initDetailPage();
    initCartPage();
    initCheckoutPage();
    handleScrollToTopButton();
    initAdminPage();
    initAuthPage();
});