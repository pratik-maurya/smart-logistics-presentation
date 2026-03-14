(function () {
    var match = window.location.pathname.match(/slide(\d+)\.html$/i);

    if (!match) {
        return;
    }

    var current = Number(match[1]);
    var totalSlides = 15;
    var nav = document.createElement('div');
    nav.className = 'slide-nav';
    var previousTarget = current > 1 ? 'slide' + (current - 1) + '.html' : null;
    var nextTarget = current < totalSlides ? 'slide' + (current + 1) + '.html' : null;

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
        createButton('Previous', previousTarget, '&larr;', current === 1, 'previous')
    );
    nav.appendChild(
        createButton('Next', nextTarget, '&rarr;', current === totalSlides, 'next')
    );

    document.addEventListener('DOMContentLoaded', function () {
        document.body.appendChild(nav);
    });

    document.addEventListener('keydown', function (event) {
        if (event.defaultPrevented) {
            return;
        }

        var target = event.target;
        var tagName = target && target.tagName ? target.tagName.toLowerCase() : '';
        var isTypingTarget = target && (
            target.isContentEditable ||
            tagName === 'input' ||
            tagName === 'textarea' ||
            tagName === 'select'
        );

        if (isTypingTarget) {
            return;
        }

        if (event.key === 'ArrowLeft' && previousTarget) {
            window.location.href = previousTarget;
        }

        if (event.key === 'ArrowRight' && nextTarget) {
            window.location.href = nextTarget;
        }
    });
})();
