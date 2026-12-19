
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
    });
}

const items = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    items.forEach(item => observer.observe(item));
} else {
    items.forEach(item => item.classList.add('visible'));
}

const form = document.querySelector('#contact-form');

if (form) {
    form.addEventListener('submit', event => {
        event.preventDefault();

        const data = new FormData(form);
        const subject = encodeURIComponent(
            'Contacto desde la web de Keylor5661Games'
        );
        const body = encodeURIComponent(
            `Nombre: ${data.get('name')}\nEmail: ${data.get('email')}\n\nMensaje:\n${data.get('message')}`
        );

        window.location.href =
            `mailto:support.keylor5661games@gmail.com?subject=${subject}&body=${body}`;
    });
}
