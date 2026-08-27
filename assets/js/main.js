/**
 * ==========================================================================
 * TỆP JAVASCRIPT XỬ LÝ TƯƠNG TÁC CHO TRANG PORTFOLIO
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. XỬ LÝ MENU DI ĐỘNG (MOBILE NAVIGATION DRAWER)
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');       // Nút bấm mở menu trên di động
    const mobileMenuDrawer = document.getElementById('mobile-menu-drawer'); // Khung menu trượt
    const mobileMenuClose = document.getElementById('mobile-menu-close');   // Nút đóng menu
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');   // Các liên kết trong menu di động

    // Hàm mở menu di động
    function openMobileMenu() {
        if (mobileMenuDrawer) {
            mobileMenuDrawer.classList.remove('hidden');
            setTimeout(() => {
                mobileMenuDrawer.classList.remove('opacity-0', 'pointer-events-none');
                mobileMenuDrawer.querySelector('.drawer-content')?.classList.remove('translate-x-full');
            }, 10);
        }
    }

    // Hàm đóng menu di động
    function closeMobileMenu() {
        if (mobileMenuDrawer) {
            mobileMenuDrawer.classList.add('opacity-0', 'pointer-events-none');
            mobileMenuDrawer.querySelector('.drawer-content')?.classList.add('translate-x-full');
            setTimeout(() => {
                mobileMenuDrawer.classList.add('hidden');
            }, 300);
        }
    }

    // Gắn sự kiện mở/đóng menu
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', openMobileMenu);
    }
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMobileMenu);
    }
    
    // Tự động đóng menu khi người dùng bấm vào một liên kết điều hướng bất kỳ
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Tự động đóng khi nhấn vào vùng bóng mờ phía ngoài menu
    if (mobileMenuDrawer) {
        mobileMenuDrawer.addEventListener('click', (e) => {
            if (e.target === mobileMenuDrawer) {
                closeMobileMenu();
            }
        });
    }

    /* ==========================================================================
       2. TỰ ĐỘNG ĐÁNH DẤU MỤC MENU THEO VỊ TRÍ CUỘN TRANG (ACTIVE NAV ON SCROLL)
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120; // Trừ khoảng cách trừ hao của thanh Header cố định
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        // Thêm hiệu ứng gạch chân màu xanh chuối cho mục đang xem
                        link.classList.add('text-electric-lime', 'border-b-2', 'border-electric-lime');
                        link.classList.remove('text-on-surface-variant');
                    } else {
                        // Xóa hiệu ứng cho các mục khác
                        link.classList.remove('text-electric-lime', 'border-b-2', 'border-electric-lime');
                        link.classList.add('text-on-surface-variant');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

    /* ==========================================================================
       3. XỬ LÝ GỬI BIỂU MẪU LIÊN HỆ & HIỂN THỊ THÔNG BÁO TOAST
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    // Hàm hiển thị thông báo góc dưới màn hình
    function showToast(message, isError = false) {
        if (!toast) return;
        if (toastMessage) toastMessage.textContent = message;
        
        const toastIcon = toast.querySelector('.toast-icon');
        if (toastIcon) {
            toastIcon.textContent = isError ? 'error' : 'check_circle';
            toastIcon.className = `material-symbols-outlined text-[20px] ${isError ? 'text-red-400' : 'text-electric-lime'}`;
        }

        toast.classList.add('show');
        // Tự động ẩn thông báo sau 4 giây
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    // Xử lý sự kiện khi bấm nút gửi tin nhắn
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Ngăn chặn tải lại trang web mặc định
            
            const nameInput = contactForm.querySelector('input[name="name"]');
            const emailInput = contactForm.querySelector('input[name="email"]');
            const messageInput = contactForm.querySelector('textarea[name="message"]');
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            // Kiểm tra tính hợp lệ của dữ liệu nhập
            if (!nameInput?.value.trim() || !emailInput?.value.trim() || !messageInput?.value.trim()) {
                showToast('Vui lòng điền đầy đủ các trường thông tin!', true);
                return;
            }

            // Tạo hiệu ứng xoay đang xử lý gửi
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Đang gửi...</span> <span class="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>`;

            // Giả lập gửi dữ liệu thành công sau 800ms
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                contactForm.reset(); // Xóa sạch dữ liệu đã nhập trong form
                showToast('Cảm ơn bạn! Tin nhắn của bạn đã được gửi thành công.');
            }, 800);
        });
    }

    /* ==========================================================================
       4. XỬ LÝ SỰ KIỆN KHI BẤM NÚT TẢI CV (ÉP TẢI FILE VỀ MÁY 100%, KHÔNG MỞ TAB)
       ========================================================================== */
    const downloadCvBtns = document.querySelectorAll('.btn-download-cv');
    downloadCvBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            showToast('Đang tải xuống CV của Đặng Ngọc Hiếu...');

            const filename = 'Dang-Ngoc-Hieu-CV.pdf';
            const link = document.createElement('a');
            link.style.display = 'none';
            
            // Sử dụng dữ liệu luồng nhị phân base64 để ép trình duyệt lưu file về máy
            if (typeof CV_BASE64 !== 'undefined' && CV_BASE64) {
                link.href = CV_BASE64;
            } else {
                link.href = 'Dang-Ngoc-Hieu-TopCV.vn-270826.161723.pdf';
            }
            
            link.setAttribute('download', filename);
            document.body.appendChild(link);
            link.click();
            
            setTimeout(() => {
                if (document.body.contains(link)) {
                    document.body.removeChild(link);
                }
            }, 1000);
        });
    });

    /* ==========================================================================
       5. HIỆU ỨNG THANH TIẾN ĐỘ % KỸ NĂNG & BỘ ĐẾM SỐ (SKILL BARS & NUMBER COUNTERS)
       ========================================================================== */
    const progressBars = document.querySelectorAll('.skill-progress-bar');
    const statCounters = document.querySelectorAll('.stat-counter');

    function animateCounter(counterElement) {
        const target = parseInt(counterElement.getAttribute('data-target') || '0', 10);
        const suffix = counterElement.getAttribute('data-suffix') || '';
        const duration = 1200; // ms
        const startTime = performance.now();

        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Easing function (easeOutExpo)
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentVal = Math.floor(easeProgress * target);

            counterElement.textContent = `${currentVal}${suffix}`;
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                counterElement.textContent = `${target}${suffix}`;
            }
        }
        requestAnimationFrame(updateNumber);
    }

    if ('IntersectionObserver' in window) {
        const progressObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const targetWidth = entry.target.getAttribute('data-width');
                    if (targetWidth) {
                        entry.target.style.width = targetWidth; // Tự động kéo thanh chạy đến % tương ứng
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        progressBars.forEach(bar => progressObserver.observe(bar));

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        statCounters.forEach(counter => counterObserver.observe(counter));
    } else {
        // Dự phòng cho trình duyệt cũ
        progressBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            if (targetWidth) bar.style.width = targetWidth;
        });
        statCounters.forEach(counter => {
            const target = counter.getAttribute('data-target');
            const suffix = counter.getAttribute('data-suffix') || '';
            counter.textContent = `${target}${suffix}`;
        });
    }

    /* ==========================================================================
       6. HIỆU ỨNG GÕ CHỮ ĐỘNG Ở HERO SECTION (TYPEWRITER EFFECT)
       ========================================================================== */
    const typewriterElement = document.getElementById('hero-typewriter');
    if (typewriterElement) {
        const roles = [
            'Kỹ Sư Phần Mềm (Software Engineer)',
            'Fullstack Web Developer (PHP & Laravel)',
            'Chuyên Viên Kiểm Thử (QA / Tester)',
            'Thiết Kế Cơ Sở Dữ Liệu & ERD'
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 70;

        function typeLoop() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 35; // Xóa nhanh hơn khi gõ
            } else {
                typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 70;
            }

            // Đã gõ xong toàn bộ câu
            if (!isDeleting && charIndex === currentRole.length) {
                typingSpeed = 1800; // Tạm dừng đọc câu
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length; // Chuyển sang chức danh tiếp theo
                typingSpeed = 400; // Tạm dừng trước khi gõ câu mới
            }

            setTimeout(typeLoop, typingSpeed);
        }

        setTimeout(typeLoop, 500);
    }

    /* ==========================================================================
       7. HIỆU ỨNG CUỘN TRANG XUẤT HIỆN MƯỢT MÀ (SCROLL REVEAL OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('is-revealed'));
    }

    /* ==========================================================================
       8. HIỆU ỨNG ÁNH SÁNG PHẢN QUANG THEO CHUỘT (GLASS CARD SPOTLIGHT)
       ========================================================================== */
    const spotlightCards = document.querySelectorAll('.glass-card, .glass-panel');
    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    /* ==========================================================================
       9. NÚT CUỘN NHANH LÊN ĐẦU TRANG & VÒNG TRÒN TIẾN ĐỘ CUỘN (BACK TO TOP)
       ========================================================================== */
    const backToTopBtn = document.getElementById('back-to-top');
    const progressCircle = document.querySelector('#back-to-top svg circle');
    const circumference = 2 * Math.PI * 22; // r = 22 => chu vi ~ 138.2

    if (progressCircle) {
        progressCircle.style.strokeDasharray = `${circumference}`;
        progressCircle.style.strokeDashoffset = `${circumference}`;
    }

    function handleScrollProgress() {
        const scrollY = window.pageYOffset;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = totalHeight > 0 ? scrollY / totalHeight : 0;

        if (backToTopBtn) {
            if (scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }

        if (progressCircle) {
            const offset = circumference - (scrollPercent * circumference);
            progressCircle.style.strokeDashoffset = `${offset}`;
        }
    }

    window.addEventListener('scroll', handleScrollProgress, { passive: true });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================================================
       10. XỬ LÝ CHUYỂN ĐỔI GIAO DIỆN SÁNG / TỐI (DARK / LIGHT THEME TOGGLE)
       ========================================================================== */
    const themeToggleBtns = document.querySelectorAll('#theme-toggle-btn, #mobile-theme-toggle-btn, #mobile-quick-theme-btn');
    const themeIcons = document.querySelectorAll('.theme-icon');
    const themeModeTexts = document.querySelectorAll('.theme-mode-text');

    function updateThemeUI(isDark) {
        themeIcons.forEach(icon => {
            // Khi đang ở theme tối => icon hiển thị mặt trời (light_mode) để chuyển sang sáng
            // Khi đang ở theme sáng => icon hiển thị mặt trăng (dark_mode) để chuyển sang tối
            icon.textContent = isDark ? 'light_mode' : 'dark_mode';
        });
        themeModeTexts.forEach(text => {
            text.textContent = isDark ? 'Giao diện Tối' : 'Giao diện Sáng';
        });
    }

    // Khởi tạo trạng thái icon ban đầu
    const isInitiallyDark = document.documentElement.classList.contains('dark') || !document.documentElement.classList.contains('light');
    updateThemeUI(isInitiallyDark);

    themeToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const isDark = document.documentElement.classList.contains('dark') || !document.documentElement.classList.contains('light');
            if (isDark) {
                document.documentElement.classList.remove('dark');
                document.documentElement.classList.add('light');
                localStorage.setItem('theme', 'light');
                updateThemeUI(false);
            } else {
                document.documentElement.classList.add('dark');
                document.documentElement.classList.remove('light');
                localStorage.setItem('theme', 'dark');
                updateThemeUI(true);
            }
        });
    });
});
