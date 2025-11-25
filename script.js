const links = {
    channel: '',
    notes: {
        physics: '',
        chemistry: '',
        maths: ''
    },
    lectures: {
        organic: '',
        inorganic: '',
        physical: ''
    },
    social: {
        linkedin: '',
        instagram: '',
        youtube: ''
    }
};

document.getElementById('channelBtn').addEventListener('click', function(e) {
    e.preventDefault();
    if (links.channel) {
        window.open(links.channel, '_blank');
    } else {
        alert('Please add your YouTube channel link in script.js');
    }
});

const cardButtons = document.querySelectorAll('.card-button');
cardButtons.forEach(button => {
    button.addEventListener('click', function() {
        const type = this.getAttribute('data-type');
        const subject = this.getAttribute('data-subject');

        const link = links[type][subject];

        if (link) {
            window.open(link, '_blank');
        } else {
            alert(`Please add your ${subject} ${type} link in script.js`);
        }
    });
});

document.getElementById('linkedinLink').addEventListener('click', function(e) {
    e.preventDefault();
    if (links.social.linkedin) {
        window.open(links.social.linkedin, '_blank');
    } else {
        alert('Please add your LinkedIn link in script.js');
    }
});

document.getElementById('instagramLink').addEventListener('click', function(e) {
    e.preventDefault();
    if (links.social.instagram) {
        window.open(links.social.instagram, '_blank');
    } else {
        alert('Please add your Instagram link in script.js');
    }
});

document.getElementById('youtubeLink').addEventListener('click', function(e) {
    e.preventDefault();
    if (links.social.youtube) {
        window.open(links.social.youtube, '_blank');
    } else {
        alert('Please add your YouTube link in script.js');
    }
});

const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(20px)';

    setTimeout(() => {
        heroContent.style.transition = 'all 0.8s ease';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 100);
});
