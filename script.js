        const menuData = [
            { id: 1, cat: 'main', name: 'استیک ریب‌آی واگیو', desc: 'کره ترافل، سیر برشته، مارچوبه کبابی و سس رزماری', price: 980000, tag: 'انتخاب ویژه', image: 'photo-1546833999-b9f581a1996d' },
            { id: 2, cat: 'main', name: 'فیله سی‌باس زعفرانی', desc: 'ریزوتو زعفرانی، مارچوبه گریل‌شده و امولسیون لیمو', price: 790000, tag: 'دریایی', image: 'photo-1519708227418-c8fd9a32b7a2' },
            { id: 3, cat: 'main', name: 'تالیاتله دست‌ساز ترافل', desc: 'قارچ وحشی، پنیر پارمزان ۲۴ ماهه و روغن ترافل سیاه', price: 540000, tag: 'دست‌ساز', image: 'photo-1473093295043-cdd812d0e601' },
            { id: 4, cat: 'main', name: 'سینه مرغ گریل ویژه دیار', desc: 'پوره هویج و زنجبیل، سبزیجات فصلی و سس قارچ خامه‌ای', price: 460000, tag: 'ویژه‌ی دیار', image: 'photo-1532550907401-a500c9a57435' },
            { id: 5, cat: 'starter', name: 'سالاد بوراتا و انجیر', desc: 'برگ آرگولا، فندق تست‌شده و سس وینیگرت عسل', price: 320000, tag: 'تازه و سبک', image: 'photo-1512621776951-a57141f2eefd' },
            { id: 6, cat: 'starter', name: 'آرانچینی قارچ وحشی', desc: 'مایونز ترافل، پنیر پارمزان و پیازچه تازه', price: 290000, tag: 'دست‌ساز', image: 'photo-1603105037880-880cd4edfb0d' },
            { id: 7, cat: 'starter', name: 'کالاماری کریسپی', desc: 'سس آیولی لیمو، پاپریکا دودی و سبزیجات معطر', price: 380000, tag: 'دریایی', image: 'photo-1599487488170-d11ec9c172f0' },
            { id: 8, cat: 'coffee', name: 'اسپرسو برگ طلا', desc: 'دابل اسپرسو دمی ویژه با روکش خوراکی ورق طلا', price: 145000, tag: 'قهوه‌ی ویژه', image: 'photo-1511920170033-f8396924c348' },
            { id: 9, cat: 'coffee', name: 'لاته ترافل دیار', desc: 'اسپرسو، شیر فوم‌دار مخملی و سیروپ اختصاصی', price: 160000, tag: 'ویژه‌ی دیار', image: 'photo-1461023058943-07fcbe16d735' },
            { id: 10, cat: 'coffee', name: 'فلت‌وایت رز و پسته', desc: 'اسپرسو، کرم پسته ارگانیک و عصاره گل سرخ', price: 175000, tag: 'ترکیب ویژه', image: 'photo-1509042239860-f550ce710b93' },
            { id: 11, cat: 'coffee', name: 'اسپارکلینگ هیبیسکوس', desc: 'نوشیدنی سرد گازدار با چای ترش و گیاهان معطر', price: 150000, tag: 'خنک و گوارا', image: 'photo-1544145945-f90425340c7e' },
            { id: 12, cat: 'dessert', name: 'فوندانت شکلات و طلا', desc: 'شکلات تلخ ۷۰ درصد، ورق طلا و جلاتو وانیل ماداگاسکار', price: 260000, tag: 'محبوب', image: 'photo-1578985545062-69928b1d9587' },
            { id: 13, cat: 'dessert', name: 'تارت پسته و هل', desc: 'کرم ماسکارپونه، عسل طبیعی و خلال پسته رفسنجان', price: 240000, tag: 'دست‌ساز', image: 'photo-1488477181946-6428a0291777' }
        ];

        const catTitles = {
            main: 'غذاهای اصلی',
            starter: 'پیش‌غذا و سالاد',
            coffee: 'قهوه و نوشیدنی‌های ویژه',
            dessert: 'دسرهای دست‌ساز'
        };
        const catNotes = {
            main: 'از آشپزخانه‌ی دیار',
            starter: 'شروعی خوش‌طعم',
            coffee: 'گرم، سرد و همیشه دل‌چسب',
            dessert: 'پایان شیرین لحظه‌ها'
        };
        const categoryOrder = ['main', 'starter', 'coffee', 'dessert'];
        let currentFilter = 'all';
        let searchTerm = '';

        function formatPrice(price) {
            return price.toLocaleString('fa-IR') + ' تومان';
        }

        function renderMenu() {
            const container = document.getElementById('menu-container');
            container.replaceChildren();

            const matchingItems = menuData.filter(item => {
                const matchesCategory = currentFilter === 'all' || item.cat === currentFilter;
                const searchableText = `${item.name} ${item.desc} ${catTitles[item.cat]} ${item.tag}`;
                const matchesSearch = searchableText.includes(searchTerm);
                return matchesCategory && matchesSearch;
            });

            categoryOrder.forEach(category => {
                if (currentFilter !== 'all' && currentFilter !== category) return;
                const items = matchingItems.filter(item => item.cat === category);
                if (items.length === 0) return;

                const section = document.createElement('section');
                section.className = 'menu-section';
                const heading = document.createElement('div');
                heading.className = 'section-heading';
                heading.innerHTML = `<h2 class="section-title">${catTitles[category]}</h2><span class="section-note">${catNotes[category]}</span>`;
                section.appendChild(heading);

                const grid = document.createElement('div');
                grid.className = 'menu-grid';
                items.forEach(item => {
                    const card = document.createElement('article');
                    card.className = 'menu-item';
                    const imageUrl = `https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=600&q=82`;
                    card.innerHTML = `
                        <div class="item-photo">
                            <img src="${imageUrl}" alt="${item.name}" loading="lazy">
                            <span class="item-tag">${item.tag}</span>
                        </div>
                        <div class="item-info">
                            <div class="item-name-row">
                                <h3 class="item-name">${item.name}</h3>
                                <span class="item-index">${String(item.id).padStart(2, '0')}</span>
                            </div>
                            <p class="item-desc">${item.desc}</p>
                            <div class="item-meta">
                                <span class="item-price">${formatPrice(item.price)}</span>
                                <span class="price-label">قیمت</span>
                            </div>
                        </div>`;
                    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                        card.addEventListener('pointermove', event => {
                            if (event.pointerType !== 'mouse') return;

                            const bounds = card.getBoundingClientRect();
                            const x = (event.clientX - bounds.left) / bounds.width;
                            const y = (event.clientY - bounds.top) / bounds.height;
                            card.style.setProperty('--rotate-x', `${((0.5 - y) * 10).toFixed(2)}deg`);
                            card.style.setProperty('--rotate-y', `${((x - 0.5) * 10).toFixed(2)}deg`);
                            card.style.setProperty('--glare-x', `${Math.round(x * 100)}%`);
                            card.style.setProperty('--glare-y', `${Math.round(y * 100)}%`);
                        });
                        card.addEventListener('pointerleave', () => {
                            card.style.setProperty('--rotate-x', '0deg');
                            card.style.setProperty('--rotate-y', '0deg');
                            card.style.setProperty('--glare-x', '0%');
                            card.style.setProperty('--glare-y', '50%');
                        });
                    }
                    grid.appendChild(card);
                });
                section.appendChild(grid);
                container.appendChild(section);
            });

            if (matchingItems.length === 0) {
                container.innerHTML = '<div class="empty-state">موردی با این عبارت پیدا نشد؛ جست‌وجو را تغییر دهید.</div>';
            }
        }

        document.querySelectorAll('.cat-btn').forEach(button => {
            button.addEventListener('click', () => {
                document.querySelectorAll('.cat-btn').forEach(categoryButton => {
                    const isActive = categoryButton === button;
                    categoryButton.classList.toggle('active', isActive);
                    categoryButton.setAttribute('aria-pressed', String(isActive));
                });
                currentFilter = button.dataset.cat;
                renderMenu();
            });
        });

        document.getElementById('menu-search').addEventListener('input', event => {
            searchTerm = event.target.value.trim().toLocaleLowerCase('fa');
            renderMenu();
        });

        renderMenu();
    
