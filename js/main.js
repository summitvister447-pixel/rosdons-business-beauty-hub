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
      'Kitchen Storage Set',
      'Non-Stick Cooking Pots',
      'Kitchen Knife Set',
      'Food Storage Containers',
      'Electric Kettle',
      'Kitchen Organiser',
      'Dinner Plate Set',
      'Water Bottle Collection',
      'Food Flask',
      'Household Cleaning Tools'
    ]
  },
  {
    category:'fashion',
    label:'FASHION',
    photo:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700',
    products:[
      'Ladies Casual Outfit',
      'Men’s Smart Casual Outfit',
      'Ladies Two-Piece Set',
      'Men’s Polo Shirts',
      'Ladies Dresses',
      'Men’s T-Shirts',
      'Ladies Nightwear',
      'Men’s Trousers',
      'Ladies Sleepwear',
      'Fashion Co-Ord Sets'
    ]
  },
  {
    category:'bags',
    label:'BAGS',
    photo:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700',
    products:[
      'Elegant Handbag',
      'Classic Shoulder Bag',
      'Ladies Tote Bag',
      'Mini Fashion Handbag',
      'Crossbody Bag',
      'Office Handbag',
      'Travel Duffel Bag',
      'Backpack Collection',
      'Evening Clutch Bag',
      'Fashion Purse'
    ]
  },
  {
    category:'shoes',
    label:'FOOTWEAR',
    photo:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
    products:[
      'Classic Sneakers',
      'Ladies High Heels',
      'Ladies Flat Shoes',
      'Men’s Formal Shoes',
      'Casual Slippers',
      'Fashion Sandals',
      'Ladies Wedges',
      'Men’s Casual Sneakers',
      'Ladies Slides',
      'Fashion Loafers'
    ]
  },
  {
    category:'hair',
    label:'HAIR COLLECTION',
    photo:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700',
    products:[
      'Luxury Human Hair Wig',
      'Straight Hair Wig',
      'Curly Hair Wig',
      'Body Wave Wig',
      'Braiding Attachment',
      'Crochet Hair',
      'Ponytail Extension',
      'Hair Bundles',
      'Braided Wig',
      'Hair Accessories'
    ]
  },
  {
    category:'fragrance',
    label:'FRAGRANCE',
    photo:'https://images.unsplash.com/photo-1541643600914-78b084683601?w=700',
    products:[
      'Signature Perfume',
      'Ladies Perfume',
      'Men’s Perfume',
      'Body Mist Collection',
      'Luxury Fragrance Set',
      'Pocket Perfume',
      'Perfume Gift Set',
      'Floral Fragrance',
      'Fresh Body Spray',
      'Fragrance Collection'
    ]
  },
  {
    category:'skincare',
    label:'SKINCARE',
    photo:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700',
    products:[
      'Daily Face Cleanser',
      'Moisturising Body Lotion',
      'Facial Moisturiser',
      'Body Cream',
      'Face Serum',
      'Sunscreen',
      'Body Scrub',
      'Lip Care Collection',
      'Facial Toner',
      'Beauty Care Set'
    ]
  },
  {
    category:'cleaning',
    label:'HOME CARE',
    photo:'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=700',
    products:[
      'Liquid Laundry Detergent',
      'Washing Powder',
      'Bathing Soap Collection',
      'Dishwashing Liquid',
      'Multipurpose Cleaner',
      'Fabric Softener',
      'Toilet Cleaning Supplies',
      'Hand Wash',
      'Laundry Soap',
      'Household Cleaning Set'
    ]
  },
  {
    category:'gifts',
    label:'GIFT COLLECTION',
    photo:'https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=700',
    products:[
      'Luxury Gift Hamper',
      'Birthday Gift Package',
      'Romantic Gift Box',
      'Corporate Gift Package',
      'Beauty Gift Basket',
      'Perfume Gift Set',
      'Celebration Gift Box',
      'Personalised Gift Package',
      'Surprise Gift Hamper',
      'Special Occasion Gift Set'
    ]
  },
  {
    category:'souvenirs',
    label:'RESIN COLLECTION',
    photo:'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=700',
    products:[
      'Decorative Resin Souvenir',
      'Personalised Resin Keyholder',
      'Resin Name Plate',
      'Resin Photo Frame',
      'Resin Desk Decoration',
      'Custom Resin Keepsake',
      'Resin Jewellery Tray',
      'Decorative Resin Coaster',
      'Resin Gift Ornament',
      'Personalised Keepsake'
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
