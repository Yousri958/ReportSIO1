// Fonction pour afficher la section correspondante

 function afficherSection(sectionId) {

    // Masquer toutes les sections

    var sections = document.querySelectorAll('section');

    sections.forEach(function(section) {

        section.style.display = 'none';

    });

 

    // Afficher la section s�lectionn�e

    var section = document.getElementById(sectionId);

    section.style.display = 'block';

}

 

// Fonction d'initialisation

function initialiser() {

    // Lier les �v�nements de clic aux liens du menu

    var menuLinks = document.querySelectorAll('nav a');

    menuLinks.forEach(function(link) {

        link.addEventListener('click', function(event) {

            event.preventDefault(); // Emp�cher le comportement de lien par d�faut

            var sectionId = link.getAttribute('href').substring(1);

            afficherSection(sectionId);

        });

    });

 

    // Afficher la section "Accueil" par d�faut

    afficherSection('accueil');

}

window.addEventListener('load', initialiser);