const attachmentData = [
    {
        id: 'secure',
        title: 'Secure',
        content: 'Characterized by trust, emotional availability, and a comfortable balance of independence and closeness. (Goal state)',
        icon: 'check2-square'
    },
    {
        id: 'anxious',
        title: 'Anxious-Preoccupied',
        content: 'Characterized by a fear of abandonment, high need for closeness, and frequent worry about the relationship.',
        icon: 'question-circle'
    },
    {
        id: 'avoidant',
        title: 'Dismissive-Avoidant',
        content: 'Characterized by emotional distance, a strong preference for independence, and minimizing the importance of relationships.',
        icon: 'x-square'
    },
    {
        id: 'disorganized',
        title: 'Fearful-Avoidant (Disorganized)',
        content: 'Characterized by a chaotic mix of anxious and avoidant behaviors, desiring closeness but fearing it simultaneously.',
        icon: 'exclamation-octagon'
    }
];

const quoteImages = [
    { src: 'images/quote 1.jpg', alt: 'Healing Quote 1' },
    { src: 'images/quote 2.jpg', alt: 'Healing Quote 2' },
    { src: 'images/quote 3.jpg', alt: 'Healing Quote 3' }
];

function initializeWebsiteContent() {
    const tabGroup = document.getElementById('attachment-tabs');
    const tabContentContainer = document.createElement('div');
    
    //
    attachmentData.forEach(style => {
        // create the Tab Header element
        const tabHeader = document.createElement('sl-tab');
        tabHeader.slot = 'nav';
        tabHeader.panel = style.id;
        tabHeader.innerHTML = `<sl-icon name="${style.icon}"></sl-icon> ${style.title}`;
        tabGroup.appendChild(tabHeader);

        const tabPanel = document.createElement('sl-tab-panel');
        tabPanel.name = style.id;
        tabPanel.innerHTML = `<h3>${style.title} Style</h3><p>${style.content}</p>`;
        tabGroup.appendChild(tabPanel);
    });

    const galleryCarousel = document.getElementById('quote-gallery');
    quoteImages.forEach(image => {
        const carouselItem = document.createElement('sl-carousel-item');
        
        carouselItem.innerHTML = `<img src="${image.src}" alt="${image.alt}" style="width: 100%; height: auto; display: block;">`;
        galleryCarousel.appendChild(carouselItem);
    });
}

gsap.registerPlugin(ScrollTrigger);


function setupScrollAnimations() {
    // select all sections that need to be animated
    const sections = document.querySelectorAll('.scroll-animate');

    // Loop through each section and apply a ScrollTrigger animation
    sections.forEach((section, index) => {
        // initial state: element is slightly moved down and transparent
        gsap.set(section, { y: 50, autoAlpha: 0 });

        // the ScrollTrigger to animate 
        ScrollTrigger.create({
            trigger: section,
            start: 'top 85%', 
            end: 'bottom top',
            onEnter: () => gsap.to(section, { 
                y: 0, 
                autoAlpha: 1, 
                duration: 1.2, 
                ease: 'power3.out' 
            }),
            once: true, 
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initializeWebsiteContent();
    setupScrollAnimations();
    // the reminder alert is set to auto-close via the 'duration' attribute in html,
    // but you could add more complex closing logic here if needed.
});