document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.setAttribute('aria-expanded', String(navLinks.classList.contains('active')));
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('ri-menu-line');
                icon.classList.add('ri-close-line');
            } else {
                icon.classList.remove('ri-close-line');
                icon.classList.add('ri-menu-line');
            }
        });
    }

    // 2. Navbar Background on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.trust-card, .media-content, .service-col, .timeline-item, .contact-container');
    revealElements.forEach(el => el.classList.add('reveal'));

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // 4. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.classList.remove('active'); // Close mobile menu if open
            if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
            if (mobileBtn) {
                const icon = mobileBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('ri-close-line');
                    icon.classList.add('ri-menu-line');
                }
            }

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });


    // 7. Contact Form Phone Verification & UX Improvements
    const inquiryForm = document.querySelector('.inquiry-form');
    if (inquiryForm) {
        // Enforce numeric input & Auto-focus next input when max length is reached within the same group
        const phoneGroups = inquiryForm.querySelectorAll('.phone-inputs');
        phoneGroups.forEach(group => {
            const inputs = group.querySelectorAll('input');
            inputs.forEach((input, index) => {
                // Limit to numbers only
                input.addEventListener('input', (e) => {
                    e.target.value = e.target.value.replace(/[^0-9]/g, '');

                    // Auto-tab to next input within the group if max length is reached
                    if (e.target.value.length >= e.target.maxLength) {
                        const nextInput = inputs[index + 1];
                        if (nextInput) {
                            nextInput.focus();
                        }
                    }
                });
            });
        });

        // Validate that both phone numbers match on form submission
        inquiryForm.addEventListener('submit', (e) => {
            const phone1 = inquiryForm.querySelector('input[name="phone1"]').value.trim();
            const phone2 = inquiryForm.querySelector('input[name="phone2"]').value.trim();
            const phone3 = inquiryForm.querySelector('input[name="phone3"]').value.trim();

            const confirm1 = inquiryForm.querySelector('input[name="phone_confirm1"]').value.trim();
            const confirm2 = inquiryForm.querySelector('input[name="phone_confirm2"]').value.trim();
            const confirm3 = inquiryForm.querySelector('input[name="phone_confirm3"]').value.trim();

            const fullPhone = `${phone1}-${phone2}-${phone3}`;
            const fullConfirm = `${confirm1}-${confirm2}-${confirm3}`;

            if (fullPhone !== fullConfirm) {
                e.preventDefault();
                alert('입력하신 연락처와 연락처 확인 번호가 일치하지 않습니다. 다시 확인해 주세요.');
                inquiryForm.querySelector('input[name="phone_confirm1"]').focus();
            }
        });
    }

    // 9. PC Version Toggle
    const pcViewBtns = document.querySelectorAll('#pcViewBtn, #heroPcViewBtn');
    if (pcViewBtns.length > 0) {
        // Update button text depending on current preference on load
        let isPC = false;
        try { isPC = localStorage.getItem('prefer-pc-version') === 'true'; } catch (_) {}
        pcViewBtns.forEach(btn => {
            if (isPC) {
                btn.innerHTML = '<i class="ri-phone-line"></i> 모바일 버전으로 보기';
            } else {
                btn.innerHTML = '<i class="ri-computer-line"></i> PC 버전으로 보기';
            }

            btn.addEventListener('click', (e) => {
                e.preventDefault();
                try {
                const currentlyPC = localStorage.getItem('prefer-pc-version') === 'true';
                if (currentlyPC) {
                    localStorage.setItem('prefer-pc-version', 'false');
                } else {
                    localStorage.setItem('prefer-pc-version', 'true');
                }
                // Reload to apply new viewport configuration immediately
                window.location.reload();
                } catch (_) { alert('브라우저 저장소를 사용할 수 없어 화면 모드를 변경할 수 없습니다.'); }
            });
        });
    }
});
