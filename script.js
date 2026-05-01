// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('.fa-solid.fa-bars');
    const nav = document.querySelector('#main-nav');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuBtn.classList.toggle('fa-times');
        });
    }

    // About -> reveal skills on Read More
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        const readMoreBtn = aboutSection.querySelector('.btn-primary');
        if (readMoreBtn) {
            // make sure it's keyboard accessible if it's an anchor
            readMoreBtn.setAttribute('role', 'button');
            readMoreBtn.setAttribute('aria-expanded', 'false');
            readMoreBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const expanded = aboutSection.classList.toggle('expanded');
                readMoreBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
                readMoreBtn.textContent = expanded ? 'Show Less' : 'Read More';
                // move focus to skills when expanding for accessibility
                if (expanded) {
                    const firstSkill = aboutSection.querySelector('.skills .skill');
                    if (firstSkill) {
                        if (!firstSkill.hasAttribute('tabindex')) firstSkill.setAttribute('tabindex', '-1');
                        firstSkill.focus({ preventScroll: false });
                    }
                }
            });
        }
    }
});

