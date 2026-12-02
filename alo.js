
        // 1. BASE DE DATOS DE PRODUCTOS (NORMALES Y PREMIUM)
        const PRODUCTS_DATA = {
            normales: [
                {
                    id: 'norm-1',
                    name: 'Alodog Clásica Salchicha',
                    category: 'Normales',
                    price: 55,
                    badge: 'Favorita Niños',
                    badgeColor: 'bg-brand-yellow text-brand-dark',
                    desc: 'Salchicha de pavo premium envuelta en nuestra masa artesanal dorada con panko crujiente.',
                    img: 'https://images.unsplash.com/photo-1619881590738-a111d176d906?auto=format&fit=crop&w=700&q=80'
                },
                {
                    id: 'norm-2',
                    name: 'Alodog Mitad y Mitad',
                    category: 'Normales',
                    price: 62,
                    badge: 'Más Pedida',
                    badgeColor: 'bg-brand-red text-white',
                    desc: 'Lo mejor de dos mundos: mitad queso mozzarella elástico y mitad salchicha jugosa en empanizado clásico.',
                    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80'
                },
                {
                    id: 'norm-3',
                    name: 'Alodog Full Mozzarella',
                    category: 'Normales',
                    price: 65,
                    badge: 'Cheese Pull',
                    badgeColor: 'bg-brand-yellow text-brand-dark',
                    desc: '100% barra gruesa de queso mozzarella derretido por dentro con exterior dorado y un toque ligero de azúcar.',
                    img: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=700&q=80'
                },
                {
                    id: 'norm-4',
                    name: 'Alodog Cheddar & Salchicha',
                    category: 'Normales',
                    price: 64,
                    badge: 'Cremosa',
                    badgeColor: 'bg-white/15 text-white',
                    desc: 'Salchicha tradicional bañada en abundante queso cheddar fundido y aderezo ranch de la casa.',
                    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=700&q=80'
                }
            ],
            premium: [
                {
                    id: 'prem-1',
                    name: 'Alodog Gamja (Papa en Cubos)',
                    category: 'Premium',
                    price: 75,
                    badge: 'Top #1 Coreano',
                    badgeColor: 'bg-brand-red text-white',
                    desc: 'Relleno mixto rodeado de crujientes cubitos de papa dorada y panko japonés. Textura insuperable.',
                    img: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=700&q=80'
                },
                {
                    id: 'prem-2',
                    name: 'Alodog Ramen Crunch',
                    category: 'Premium',
                    price: 75,
                    badge: 'Extra Crujiente',
                    badgeColor: 'bg-brand-yellow text-brand-dark',
                    desc: 'Empanizada con fideos ramen coreanos triturados y fritos al instante, bañada en salsa miel-mostaza.',
                    img: 'https://images.unsplash.com/photo-1619881590738-a111d176d906?auto=format&fit=crop&w=700&q=80'
                },
                {
                    id: 'prem-3',
                    name: 'Alodog Flamin’ Hot Fire',
                    category: 'Premium',
                    price: 78,
                    badge: 'Picante Intenso',
                    badgeColor: 'bg-brand-red text-white',
                    desc: 'Rellena de puro queso mozzarella, cubierta con polvo y trozos de Cheetos Flamin’ Hot + aderezo chipotle.',
                    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80'
                },
                {
                    id: 'prem-4',
                    name: 'Alodog Bacon & Cheddar Deluxe',
                    category: 'Premium',
                    price: 82,
                    badge: 'Especialidad',
                    badgeColor: 'bg-brand-yellow text-brand-dark',
                    desc: 'Mitad queso, mitad salchicha con lluvia de tocino ahumado crujiente y doble queso cheddar.',
                    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=700&q=80'
                }
            ]
        };

        // 2. OPCIONES DEL CONSTRUCTOR "ARMA TU ALODOG"
        const CUSTOM_OPTIONS = {
            rellenos: [
                { id: 'rel-salchicha', name: 'Salchicha Tradicional', price: 55, icon: '🌭' },
                { id: 'rel-mixta', name: 'Mitad Queso / Mitad Salchicha', price: 62, icon: '🧀' },
                { id: 'rel-queso', name: '100% Queso Mozzarella', price: 65, icon: '✨' }
            ],
            coberturas: [
                { id: 'cob-panko', name: 'Panko Clásico', extra: 0, desc: 'Dorado tradicional' },
                { id: 'cob-papa', name: 'Papa en Cubos (Gamja)', extra: 12, desc: 'Cubitos súper crujientes' },
                { id: 'cob-ramen', name: 'Ramen Crujiente', extra: 12, desc: 'Fideos estilo Seúl' },
                { id: 'cob-flamin', name: 'Cheetos Flamin’ Hot', extra: 14, desc: 'Picosito y vibrante' },
                { id: 'cob-doritos', name: 'Doritos Nacho Crunch', extra: 12, desc: 'Sabor queso intenso' }
            ],
            aderezos: [
                'Catsup', 'Mostaza', 'Queso Cheddar', 'Chipotle', 'Ranch', 'Miel Mostaza'
            ],
            toppings: [
                { id: 'top-azucar', name: 'Toque de Azúcar Coreana', extra: 0 },
                { id: 'top-tocino', name: 'Lluvia de Tocino Crujiente', extra: 12 },
                { id: 'top-jalapeno', name: 'Rodajas de Jalapeño', extra: 6 },
                { id: 'top-extraqueso', name: 'Doble Baño Queso Cheddar', extra: 10 }
            ]
        };

        // Estado del constructor personalizado
        let customState = {
            relleno: CUSTOM_OPTIONS.rellenos[0],
            cobertura: CUSTOM_OPTIONS.coberturas[0],
            aderezos: ['Catsup', 'Mostaza'],
            toppings: []
        };

        // Estado del carrito de compras
        let cart = [];

        // 3. NAVEGACIÓN TIPO SPA (CAMBIO DE SECCIONES/PÁGINAS)
        function navigateTo(viewId) {
            // Ocultar todas las vistas
            document.querySelectorAll('.view-section').forEach(sec => {
                sec.classList.remove('active');
            });

            // Mostrar vista seleccionada
            const targetView = document.getElementById(`view-${viewId}`);
            if (targetView) {
                targetView.classList.add('active');
            }

            // Actualizar estado activo en navegación principal
            document.querySelectorAll('.nav-link').forEach(btn => {
                btn.classList.remove('text-white', 'bg-white/10');
                btn.classList.add('text-gray-300');
            });

            const activeNavKey = ['normales', 'premium', 'personalizar'].includes(viewId) ? 'menu' : viewId;
            const activeNavBtn = document.querySelector(`.nav-link[data-nav="${activeNavKey}"]`);
            if (activeNavBtn) {
                activeNavBtn.classList.remove('text-gray-300');
                activeNavBtn.classList.add('text-white', 'bg-white/10');
            }

            // Actualizar pills de acceso directo
            document.querySelectorAll('.pill-link').forEach(pill => {
                if (pill.dataset.pill === viewId) {
                    pill.className = 'pill-link px-3 py-1 rounded-full font-bold bg-brand-yellow text-brand-dark transition-all';
                } else {
                    pill.className = 'pill-link px-3 py-1 rounded-full font-semibold bg-brand-card text-gray-300 hover:text-white transition-all';
                }
            });

            // Scroll suave hacia arriba
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Menú móvil toggle
        function toggleMobileMenu(forceState) {
            const menu = document.getElementById('mobile-menu');
            const icon = document.getElementById('mobile-menu-icon');
            const isHidden = menu.classList.contains('hidden');
            const shouldOpen = typeof forceState === 'boolean' ? forceState : isHidden;

            if (shouldOpen) {
                menu.classList.remove('hidden');
                icon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                menu.classList.add('hidden');
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        }

        // 4. RENDERIZADO DE TARJETAS DE PRODUCTO (NORMALES Y PREMIUM)
        function renderProductCards() {
            ['normales', 'premium'].forEach(cat => {
                const container = document.getElementById(`grid-${cat}`);
                if (!container) return;

                container.innerHTML = PRODUCTS_DATA[cat].map(product => `
                    <article class="group bg-brand-card hover:bg-brand-cardHover border border-white/10 hover:border-brand-yellow/40 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl">
                        <div>
                            <!-- Imagen con zoom suave y badge -->
                            <div class="relative aspect-[16/11] overflow-hidden bg-brand-dark">
                                <img 
                                    src="${product.img}" 
                                    alt="${product.name}" 
                                    onerror="this.src='https://placehold.co/600x420/1E1E1E/FFB703?text=${encodeURIComponent(product.name)}'"
                                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                >
                                <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-extrabold shadow-md ${product.badgeColor}">
                                    ${product.badge}
                                </span>
                            </div>

                            <!-- Contenido de la tarjeta -->
                            <div class="p-6 pb-4">
                                <div class="flex items-start justify-between gap-2 mb-2">
                                    <h3 class="text-xl font-extrabold text-white group-hover:text-brand-yellow transition-colors leading-snug">
                                        ${product.name}
                                    </h3>
                                </div>
                                <p class="text-sm text-gray-400 leading-relaxed">
                                    ${product.desc}
                                </p>
                            </div>
                        </div>

                        <!-- Precio y CTA -->
                        <div class="px-6 pb-6 pt-3 flex items-center justify-between border-t border-white/5 mt-2">
                            <div>
                                <span class="text-xs text-gray-500 block">Precio</span>
                                <span class="text-2xl font-black text-brand-yellow">$${product.price} <span class="text-xs font-bold text-gray-400">MXN</span></span>
                            </div>
                            <button 
                                onclick="addToCart('${product.id}', '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.category}')"
                                class="px-4 py-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm transition-all btn-glow flex items-center gap-2 active:scale-95"
                            >
                                <i class="fa-solid fa-plus"></i>
                                <span>Agregar</span>
                            </button>
                        </div>
                    </article>
                `).join('');
            });
        }

        // 5. CONSTRUCTOR INTERACTIVO ("ARMA TU ALODOG")
        function renderCustomizer() {
            // Paso 1: Rellenos
            const rellenoContainer = document.getElementById('custom-relleno-options');
            rellenoContainer.innerHTML = CUSTOM_OPTIONS.rellenos.map(item => {
                const isSelected = customState.relleno.id === item.id;
                return `
                    <button type="button" onclick="selectRelleno('${item.id}')" class="p-4 rounded-2xl border-2 text-left transition-all ${isSelected ? 'border-brand-yellow bg-brand-yellow/10' : 'border-white/10 bg-brand-dark hover:border-white/25'}">
                        <div class="text-2xl mb-2">${item.icon}</div>
                        <p class="font-bold text-white text-sm">${item.name}</p>
                        <p class="text-xs font-extrabold text-brand-yellow mt-1">Base $${item.price} MXN</p>
                    </button>
                `;
            }).join('');

            // Paso 2: Coberturas
            const coberturaContainer = document.getElementById('custom-cobertura-options');
            coberturaContainer.innerHTML = CUSTOM_OPTIONS.coberturas.map(item => {
                const isSelected = customState.cobertura.id === item.id;
                return `
                    <button type="button" onclick="selectCobertura('${item.id}')" class="p-4 rounded-2xl border-2 text-left transition-all ${isSelected ? 'border-brand-yellow bg-brand-yellow/10' : 'border-white/10 bg-brand-dark hover:border-white/25'}">
                        <div class="flex items-center justify-between mb-1">
                            <span class="font-bold text-white text-sm">${item.name}</span>
                            <span class="text-xs font-extrabold ${item.extra === 0 ? 'text-emerald-400' : 'text-brand-yellow'}">
                                ${item.extra === 0 ? 'Incluido' : `+$${item.extra}`}
                            </span>
                        </div>
                        <p class="text-xs text-gray-400">${item.desc}</p>
                    </button>
                `;
            }).join('');

            // Paso 3: Aderezos
            const aderezosContainer = document.getElementById('custom-aderezos-options');
            aderezosContainer.innerHTML = CUSTOM_OPTIONS.aderezos.map(aderezo => {
                const isSelected = customState.aderezos.includes(aderezo);
                return `
                    <button type="button" onclick="toggleAderezo('${aderezo}')" class="px-3.5 py-3 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between transition-all ${isSelected ? 'border-brand-yellow bg-brand-yellow text-brand-dark' : 'border-white/10 bg-brand-dark text-gray-300 hover:border-white/30'}">
                        <span>${aderezo}</span>
                        <i class="fa-solid ${isSelected ? 'fa-circle-check' : 'fa-circle-plus opacity-40'}"></i>
                    </button>
                `;
            }).join('');

            // Paso 4: Toppings Extra
            const toppingsContainer = document.getElementById('custom-toppings-options');
            toppingsContainer.innerHTML = CUSTOM_OPTIONS.toppings.map(top => {
                const isSelected = customState.toppings.some(t => t.id === top.id);
                return `
                    <button type="button" onclick="toggleTopping('${top.id}')" class="p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${isSelected ? 'border-brand-red bg-brand-red/15 text-white' : 'border-white/10 bg-brand-dark text-gray-300 hover:border-white/30'}">
                        <span class="text-xs sm:text-sm font-bold">${top.name}</span>
                        <span class="text-xs font-extrabold px-2 py-0.5 rounded-full ${isSelected ? 'bg-brand-red text-white' : 'bg-white/10 text-brand-yellow'}">
                            ${top.extra === 0 ? 'Gratis' : `+$${top.extra}`}
                        </span>
                    </button>
                `;
            }).join('');

            updateCustomSummary();
        }

        function selectRelleno(id) {
            customState.relleno = CUSTOM_OPTIONS.rellenos.find(r => r.id === id);
            renderCustomizer();
        }

        function selectCobertura(id) {
            customState.cobertura = CUSTOM_OPTIONS.coberturas.find(c => c.id === id);
            renderCustomizer();
        }

        function toggleAderezo(name) {
            if (customState.aderezos.includes(name)) {
                customState.aderezos = customState.aderezos.filter(a => a !== name);
            } else {
                customState.aderezos.push(name);
            }
            renderCustomizer();
        }

        function toggleTopping(id) {
            const exists = customState.toppings.some(t => t.id === id);
            if (exists) {
                customState.toppings = customState.toppings.filter(t => t.id !== id);
            } else {
                const found = CUSTOM_OPTIONS.toppings.find(t => t.id === id);
                if (found) customState.toppings.push(found);
            }
            renderCustomizer();
        }

        function calculateCustomPrice() {
            const base = customState.relleno.price;
            const cobExtra = customState.cobertura.extra;
            const topExtra = customState.toppings.reduce((sum, t) => sum + t.extra, 0);
            return base + cobExtra + topExtra;
        }

        function updateCustomSummary() {
            document.getElementById('summary-relleno').textContent = customState.relleno.name;
            document.getElementById('summary-cobertura').textContent = customState.cobertura.name;
            document.getElementById('summary-aderezos').textContent = customState.aderezos.length > 0 ? customState.aderezos.join(', ') : 'Sin aderezos';
            document.getElementById('summary-toppings').textContent = customState.toppings.length > 0 ? customState.toppings.map(t => t.name).join(', ') : 'Ninguno';
            document.getElementById('summary-price').textContent = `$${calculateCustomPrice()} MXN`;
        }

        function addCustomToCart() {
            const total = calculateCustomPrice();
            const aderezosTxt = customState.aderezos.length ? `Aderezos: ${customState.aderezos.join(', ')}` : 'Sin aderezos';
            const toppingsTxt = customState.toppings.length ? ` | Extras: ${customState.toppings.map(t => t.name).join(', ')}` : '';
            const details = `${customState.relleno.name} + ${customState.cobertura.name} (${aderezosTxt}${toppingsTxt})`;
            const uniqueId = 'custom-' + Date.now();

            addToCart(uniqueId, 'Alodog Personalizada', total, 'Personalizada', details);
        }

        // 6. CARRITO DE COMPRAS INTERACTIVO
        function addToCart(id, name, price, category, details = '') {
            const existingIndex = cart.findIndex(item => item.id === id && item.details === details);
            
            if (existingIndex > -1) {
                cart[existingIndex].qty += 1;
            } else {
                cart.push({ id, name, price, category, details, qty: 1 });
            }

            updateCartUI();
            showToast(`¡${name} agregada al carrito!`);
        }

        function updateItemQty(index, delta) {
            if (!cart[index]) return;
            cart[index].qty += delta;
            if (cart[index].qty <= 0) {
                cart.splice(index, 1);
            }
            updateCartUI();
        }

        function removeCartItem(index) {
            cart.splice(index, 1);
            updateCartUI();
        }

        function updateCartUI() {
            const badge = document.getElementById('cart-badge');
            const container = document.getElementById('cart-items-container');
            const subtotalEl = document.getElementById('cart-subtotal');
            const totalEl = document.getElementById('cart-total');

            const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
            const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

            badge.textContent = totalItems;
            subtotalEl.textContent = `$${totalPrice} MXN`;
            totalEl.textContent = `$${totalPrice} MXN`;

            if (cart.length === 0) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                        <div class="w-16 h-16 rounded-full bg-white/5 text-gray-500 flex items-center justify-center text-2xl mb-4">
                            <i class="fa-solid fa-bag-shopping"></i>
                        </div>
                        <h3 class="text-lg font-bold text-white mb-1">Tu carrito está vacío</h3>
                        <p class="text-sm text-gray-400 mb-6">¡Agrega unas deliciosas banderillas K-Corn crujientes para empezar!</p>
                        <button onclick="toggleCart(false); navigateTo('normales')" class="px-5 py-2.5 rounded-xl bg-brand-yellow text-brand-dark font-bold text-xs">
                            Explorar el Menú
                        </button>
                    </div>
                `;
                return;
            }

            container.innerHTML = cart.map((item, idx) => `
                <div class="bg-brand-dark border border-white/10 rounded-2xl p-4 flex flex-col gap-3">
                    <div class="flex items-start justify-between gap-2">
                        <div>
                            <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-brand-yellow">
                                ${item.category}
                            </span>
                            <h4 class="font-bold text-white text-sm mt-1">${item.name}</h4>
                            ${item.details ? `<p class="text-xs text-gray-400 mt-1 leading-relaxed">${item.details}</p>` : ''}
                        </div>
                        <button onclick="removeCartItem(${idx})" aria-label="Eliminar producto" class="text-gray-500 hover:text-brand-red transition-colors p-1">
                            <i class="fa-solid fa-trash-can text-sm"></i>
                        </button>
                    </div>

                    <div class="flex items-center justify-between pt-2 border-t border-white/5">
                        <span class="font-extrabold text-brand-yellow text-sm">$${item.price * item.qty} MXN</span>
                        
                        <div class="flex items-center gap-2 bg-brand-card rounded-xl p-1 border border-white/10">
                            <button onclick="updateItemQty(${idx}, -1)" class="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 text-white flex items-center justify-center text-xs font-bold">
                                <i class="fa-solid fa-minus"></i>
                            </button>
                            <span class="w-6 text-center text-xs font-extrabold text-white">${item.qty}</span>
                            <button onclick="updateItemQty(${idx}, 1)" class="w-7 h-7 rounded-lg bg-brand-yellow text-brand-dark hover:bg-brand-yellowHover flex items-center justify-center text-xs font-bold">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function toggleCart(open) {
            const backdrop = document.getElementById('cart-backdrop');
            const drawer = document.getElementById('cart-drawer');

            if (open) {
                backdrop.classList.remove('hidden');
                setTimeout(() => drawer.classList.remove('translate-x-full'), 10);
            } else {
                drawer.classList.add('translate-x-full');
                setTimeout(() => backdrop.classList.add('hidden'), 300);
            }
        }

        function checkoutOrder(method) {
            if (cart.length === 0) {
                showToast('Tu carrito está vacío. Agrega banderillas primero.');
                return;
            }

            const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
            
            if (method === 'whatsapp') {
                let text = "¡Hola *BanderillasAlodog*! Quiero hacer el siguiente pedido:%0A%0A";
                cart.forEach(item => {
                    text += `• *${item.qty}x ${item.name}* ($${item.price * item.qty} MXN)%0A`;
                    if (item.details) text += `   _${item.details}_%0A`;
                });
                text += `%0A*Total estimado: $${total} MXN*`;
                window.open(`https://wa.me/524771234567?text=${text}`, '_blank', 'noopener,noreferrer');
            }

            // Limpiar carrito y mostrar modal de éxito
            cart = [];
            updateCartUI();
            toggleCart(false);

            const modal = document.getElementById('order-modal');
            const modalMsg = document.getElementById('order-modal-msg');
            modalMsg.textContent = method === 'whatsapp' 
                ? `Hemos generado el resumen de tu pedido por $${total} MXN listo para enviar en WhatsApp.` 
                : `¡Tu orden por $${total} MXN ha sido enviada a cocina! En breve estará súper crujiente.`;
            
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeOrderModal() {
            const modal = document.getElementById('order-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // 7. FORMULARIO DE CONTACTO
        function handleContactSubmit(e) {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const msg = document.getElementById('contact-message').value.trim();

            if (!name || !email || !msg) {
                showToast('Por favor completa todos los campos.');
                return;
            }

            document.getElementById('contact-form').reset();
            const successBox = document.getElementById('contact-success');
            successBox.classList.remove('hidden');
            showToast('¡Mensaje enviado correctamente!');

            setTimeout(() => {
                successBox.classList.add('hidden');
            }, 6000);
        }

        // 8. NOTIFICACIÓN TOAST PROFESIONAL
        function showToast(message) {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            toast.className = 'bg-brand-card border border-brand-yellow/50 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-sm font-bold transform transition-all duration-300 translate-y-4 opacity-0';
            toast.innerHTML = `
                <span class="w-6 h-6 rounded-full bg-brand-yellow text-brand-dark flex items-center justify-center text-xs shrink-0">
                    <i class="fa-solid fa-check"></i>
                </span>
                <span>${message}</span>
            `;
            container.appendChild(toast);

            requestAnimationFrame(() => {
                toast.classList.remove('translate-y-4', 'opacity-0');
            });

            setTimeout(() => {
                toast.classList.add('translate-y-4', 'opacity-0');
                setTimeout(() => toast.remove(), 300);
            }, 2800);
        }

        // Inicialización al cargar la página
        window.addEventListener('DOMContentLoaded', () => {
            renderProductCards();
            renderCustomizer();
            updateCartUI();
        });