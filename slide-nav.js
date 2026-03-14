(function () {
    var match = window.location.pathname.match(/slide(\d+)\.html$/i);

    if (!match) {
        return;
    }

    var current = Number(match[1]);
    var totalSlides = 15;
    var nav = document.createElement('div');
    nav.className = 'slide-nav';

    function createButton(label, target, icon, disabled, modifier) {
        var element = document.createElement(disabled ? 'span' : 'a');
        element.className = 'slide-nav__button slide-nav__button--' + modifier +
            (disabled ? ' slide-nav__button--disabled' : '');
        element.innerHTML = icon + '<span>' + label + '</span>';

        if (!disabled) {
            element.href = target;
        }

        return element;
    }

    nav.appendChild(
        createButton('Previous', 'slide' + (current - 1) + '.html', '&larr;', current === 1, 'previous')
    );
    nav.appendChild(
        createButton('Next', 'slide' + (current + 1) + '.html', '&rarr;', current === totalSlides, 'next')
    );

    document.addEventListener('DOMContentLoaded', function () {
        document.body.appendChild(nav);
    });
})();
