"use strict";

const products = [
  {
    id: 1,
    name: "iPhone 16 Pro Max 256GB",
    category: "Điện thoại",
    price: 34990000,
    description: "Chip A18 Pro mạnh mẽ, khung viền Titan, camera 48MP.",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&q=85"
  },
  {
    id: 2,
    name: "MacBook Air M3 13 inch",
    category: "Laptop",
    price: 27490000,
    description: "Thiết kế mỏng nhẹ, pin đến 18 giờ, màn hình Liquid Retina.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&q=85"
  },
  {
    id: 3,
    name: "Tai nghe Sony WH-1000XM5",
    category: "Âm thanh",
    price: 7990000,
    description: "Chống ồn chủ động, âm thanh Hi-Res, thời lượng pin 30 giờ.",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=900&q=85"
  },
  {
    id: 4,
    name: "Bàn phím cơ Keychron K2 Pro",
    category: "Phụ kiện",
    price: 2350000,
    description: "Hỗ trợ QMK/VIA, kết nối Bluetooth 5.1 và cáp Type-C.",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=900&q=85"
  },
  {
    id: 5,
    name: "Chuột không dây Logitech MX Master 3S",
    category: "Phụ kiện",
    price: 2490000,
    description: "Cảm biến 8000 DPI và con lăn MagSpeed cuộn siêu tốc.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=900&q=85"
  },
  {
    id: 6,
    name: "iPad Pro M4 11 inch Wi-Fi",
    category: "Máy tính bảng",
    price: 28990000,
    description: "Màn hình Ultra Retina XDR OLED, thiết kế mỏng và nhẹ.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=900&q=85"
  }
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const errorMessage = document.getElementById("errorMessage");
const resultCount = document.getElementById("resultCount");
const clearButton = document.getElementById("clearBtn");
const currencyFormatter = new Intl.NumberFormat("vi-VN");

const searchableProducts = products.map((product) => ({
  ...product,
  normalizedName: product.name.toLocaleLowerCase("vi")
}));

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image-wrap";

  const image = document.createElement("img");
  image.className = "product-image";
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";

  const category = document.createElement("span");
  category.className = "product-category";
  category.textContent = product.category;

  const info = document.createElement("div");
  info.className = "product-info";

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;

  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = product.description;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = `${currencyFormatter.format(product.price)} ₫`;

  imageWrap.append(image, category);
  info.append(name, description, price);
  card.append(imageWrap, info);
  return card;
}

function renderProducts(items) {
  const fragment = document.createDocumentFragment();
  items.forEach((product) => fragment.appendChild(createProductCard(product)));
  productList.replaceChildren(fragment);

  errorMessage.hidden = items.length > 0;
  resultCount.textContent = `${items.length} sản phẩm`;
}

function handleSearch() {
  const keyword = searchInput.value.trim().toLocaleLowerCase("vi");
  clearButton.hidden = searchInput.value.length === 0;

  if (keyword === "") {
    renderProducts(products);
    return;
  }

  const matches = searchableProducts.filter((product) =>
    product.normalizedName.includes(keyword)
  );

  if (matches.length === 0) {
    renderProducts([]);
    errorMessage.textContent = `Không tìm thấy sản phẩm phù hợp với từ khóa "${searchInput.value.trim()}".`;
    return;
  }

  renderProducts(matches);
}

searchInput.addEventListener("input", handleSearch);

clearButton.addEventListener("click", () => {
  searchInput.value = "";
  handleSearch();
  searchInput.focus();
});

renderProducts(products);
