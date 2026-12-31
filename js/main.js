const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
});

document.querySelectorAll('#nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.textContent = '☰';
  });
});

// ROSDON'S 100 PRODUCT DEMONSTRATION CATALOGUE
const catalogue = [
  {
    category:'household',
    label:'HOUSEHOLD',
    photo:'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=700',
    products:[
      "Stainless Steel Cooking Pot Set",
      "Non-Stick Frying Pan",
      "Glass Food Storage Jars",
      "Electric Water Kettle",
      "Four-Piece Dinner Set",
      "Kitchen Knife Collection",
      "Plastic Food Container Set",
      "Insulated Water Flask",
      "Dish Draining Rack",
      "Kitchen Spice Rack"
    ]
  },
  {
    category:'fashion',
    label:'FASHION',
    photo:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700',
    products:[
      "Ladies Floral Maxi Dress",
      "Men’s Classic Polo Shirt",
      "Ladies Two-Piece Trouser Set",
      "Men’s Slim-Fit Trousers",
      "Ladies Casual Blouse",
      "Men’s Short-Sleeve Shirt",
      "Ladies Denim Jacket",
      "Men’s Traditional Wear",
      "Ladies Satin Nightdress",
      "Unisex Casual Tracksuit"
    ]
  },
  {
    category:'bags',
    label:'BAGS',
    photo:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700',
    products:[
      "Structured Leather-Style Handbag",
      "Ladies Quilted Shoulder Bag",
      "Large Everyday Tote Bag",
      "Mini Top-Handle Handbag",
      "Adjustable Crossbody Bag",
      "Ladies Office Work Bag",
      "Travel Weekend Duffel Bag",
      "Multi-Compartment Backpack",
      "Evening Party Clutch",
      "Compact Ladies Wallet"
    ]
  },
  {
    category:'shoes',
    label:'FOOTWEAR',
    photo:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
    products:[
      "Classic White Sneakers",
      "Ladies Block-Heel Shoes",
      "Ladies Ballet Flats",
      "Men’s Leather-Style Loafers",
      "Comfortable House Slippers",
      "Ladies Strappy Sandals",
      "Ladies Wedge Sandals",
      "Men’s Lace-Up Casual Shoes",
      "Ladies Slide Sandals",
      "Men’s Formal Oxford Shoes"
    ]
  },
  {
    category:'hair',
    label:'HAIR COLLECTION',
    photo:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700',
    products:[
      "Long Straight Human Hair Wig",
      "Short Bob Hair Wig",
      "Deep Curly Hair Wig",
      "Body Wave Hair Wig",
      "Long Braiding Attachment",
      "Crochet Braid Hair",
      "Drawstring Ponytail Extension",
      "Human Hair Bundle Set",
      "Pre-Stretched Braiding Hair",
      "Decorative Hair Accessory Set"
    ]
  },
  {
    category:'fragrance',
    label:'FRAGRANCE',
    photo:'https://images.unsplash.com/photo-1541643600914-78b084683601?w=700',
    products:[
      "Classic Eau de Parfum",
      "Floral Ladies Perfume",
      "Fresh Men’s Fragrance",
      "Refreshing Body Mist",
      "Luxury Perfume Gift Collection",
      "Travel-Size Pocket Perfume",
      "Three-Piece Fragrance Set",
      "Sweet Vanilla Fragrance",
      "Fresh Citrus Body Spray",
      "Woody Scent Perfume"
    ]
  },
  {
    category:'skincare',
    label:'SKINCARE',
    photo:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700',
    products:[
      "Gentle Daily Face Wash",
      "Hydrating Body Lotion",
      "Daily Facial Moisturiser",
      "Nourishing Body Cream",
      "Hydrating Face Serum",
      "Daily Sunscreen Lotion",
      "Exfoliating Body Scrub",
      "Moisturising Lip Balm",
      "Refreshing Facial Toner",
      "Complete Skincare Gift Set"
    ]
  },
  {
    category:'cleaning',
    label:'HOME CARE',
    photo:'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=700',
    products:[
      "Liquid Laundry Detergent",
      "Automatic Washing Powder",
      "Antibacterial Bathing Soap",
      "Concentrated Dishwashing Liquid",
      "Multipurpose Surface Cleaner",
      "Fabric Softener",
      "Toilet Bowl Cleaner",
      "Liquid Hand Wash",
      "Laundry Bar Soap",
      "Household Cleaning Brush Set"
    ]
  },
  {
    category:'gifts',
    label:'GIFT COLLECTION',
    photo:'https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=700',
    products:[
      "Luxury Birthday Gift Hamper",
      "Personalised Birthday Gift Box",
      "Romantic Celebration Gift Set",
      "Corporate Appreciation Hamper",
      "Beauty Essentials Gift Basket",
      "Perfume and Accessories Gift Box",
      "Wedding Celebration Gift Package",
      "Personalised Gift Basket",
      "Chocolate and Treats Hamper",
      "Special Occasion Gift Collection"
    ]
  },
  {
    category:'souvenirs',
    label:'RESIN COLLECTION',
    photo:'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=700',
    products:[
      "Decorative Resin Keyholders",
      "Personalised Resin Name Plaque",
      "Custom Resin Photo Frame",
      "Resin Jewellery Storage Tray",
      "Decorative Resin Coaster Set",
      "Resin Desk Name Ornament",
      "Personalised Resin Keepsake",
      "Resin Serving Tray",
      "Decorative Resin Flower Ornament",
      "Custom Resin Gift Piece"
    ]
  }
];

const products = [];

catalogue.forEach((group, groupIndex) => {
  group.products.forEach((name, index) => {
    products.push({
      name,
      category:group.category,
      label:group.label,
      description:`Discover our ${name.toLowerCase()} collection. Contact us for availability and details.`,
      photo:group.photo,
      number:products.length + 1
    });
  });
});

const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const noResults = document.getElementById('noResults');

const categoryOptions = [
  ['household','Household Items'],
  ['fashion','Ladies & Gents Outfits'],
  ['bags','Bags'],
  ['shoes','Shoes'],
  ['hair','Wigs & Attachments'],
  ['fragrance','Perfumes & Body Mists'],
  ['skincare','Skincare'],
  ['cleaning','Soaps & Detergents'],
  ['gifts','Gift Packages'],
  ['souvenirs','Resin Souvenirs']
];

categoryFilter.innerHTML = `
  <option value="all">All Categories (100)</option>
  ${categoryOptions.map(([value,label]) =>
    `<option value="${value}">${label} (10)</option>`
  ).join('')}
`;

function renderProducts() {
  grid.innerHTML = products.map(product => `
    <article class="product-card"
      data-category="${product.category}"
      data-name="${product.name.toLowerCase()}">

      <div class="product-image">
        <img
          src="${product.photo}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.style.display='none'"
        >
        <small>${product.label}</small>
        <span class="product-number">
          ${String(product.number).padStart(3,'0')}
        </span>
      </div>

      <div class="product-info">
        <span>${product.label}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <a href="https://wa.me/233554087833?text=${encodeURIComponent(
          'Hello ROSDON’S, I am interested in ' + product.name +
          '. Please share the current availability and price.'
        )}" target="_blank" rel="noopener">
          Enquire for Price ↗
        </a>
      </div>
    </article>
  `).join('');
}

renderProducts();

// Search and category filters
function filterProducts() {
  const search = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  let count = 0;

  document.querySelectorAll('.product-card').forEach(card => {
    const matchesSearch = card.dataset.name.includes(search);
    const matchesCategory =
      category === 'all' || card.dataset.category === category;

    const visible = matchesSearch && matchesCategory;

    card.style.display = visible ? '' : 'none';
    if (visible) count++;
  });

  noResults.style.display = count ? 'none' : 'block';
}

searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.1});

function observeCards() {
  document.querySelectorAll('.product-card').forEach((card,index) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${(index % 4) * 60}ms`;
    observer.observe(card);
  });
}

observeCards();

document.querySelectorAll(
  '.section-heading, .category-card, .promo, .about-section, .contact-section, .trust-strip'
).forEach(element => {
  element.classList.add('reveal');
  observer.observe(element);
});

// Mobile menu
document.addEventListener('click', event => {
  if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
    nav.classList.remove('open');
    menuToggle.textContent = '☰';
  }
});
