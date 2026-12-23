window.ecedi = window.ecedi || {};

window.ecedi.Parralax = function () {
    // Sélectionne toutes les divs de départ
    const startElements = document.querySelectorAll('.block-class-parralax-start');

    startElements.forEach((startEl) => {
        // 1. Créer le wrapper global
        const wrapper = document.createElement('div');
        wrapper.classList.add('parallax-wrapper');

        // 2. Insérer le wrapper juste avant l'élément de départ
        startEl.parentNode.insertBefore(wrapper, startEl);

        // 3. Parcourir et déplacer les éléments frères dans le wrapper
        let currentEl = startEl;

        while (currentEl) {
            // Sauvegarder l'élément suivant avant de déplacer l'élément actuel
            const nextEl = currentEl.nextElementSibling;

            // Vérifier si l'élément actuel est la div de fin
            const isEnd = currentEl.classList.contains('block-class-parralax-end');

            // Déplacer l'élément actuel à l'intérieur du wrapper
            wrapper.appendChild(currentEl);

            // Si c'est la div de fin, on arrête la boucle
            if (isEnd) {
                break;
            }

            // Passer à l'élément suivant
            currentEl = nextEl;
        }
        
        // Get img url
        parralaxImgSrc = startEl.querySelector('img').getAttribute('src');
        console.log(parralaxImgSrc);

        wrapper.style.backgroundImage = `url(${parralaxImgSrc})`;
    });
};
