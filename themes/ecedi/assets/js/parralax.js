window.ecedi = window.ecedi || {};

window.ecedi.Parralax = function () {
    const parallaxStartElements = document.querySelectorAll('.block-class-parralax-start');

    parallaxStartElements.forEach((startEl) => {
        const wrapper = document.createElement('div');
        wrapper.classList.add('parallax-wrapper');

        startEl.parentNode.insertBefore(wrapper, startEl);

        // Move siblings elements in wrapper
        let currentEl = startEl;
        while (currentEl) {
            // Save next element before moving the current
            const nextEl = currentEl.nextElementSibling;

            // Move element and break loop if it should be the last
            wrapper.appendChild(currentEl);
            if (currentEl.classList.contains('block-class-parralax-end')) {
                break;
            }

            currentEl = nextEl;
        }
    });
};
