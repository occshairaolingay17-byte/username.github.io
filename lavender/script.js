// View More button
const viewMoreBtn = document.getElementById('viewMoreBtn');
const moreInfo = document.getElementById('moreInfo');
viewMoreBtn.addEventListener('click', () => {
    if (moreInfo.style.display === 'none') {
        moreInfo.style.display = 'block';
        viewMoreBtn.textContent = 'View Less';
    } else {
        moreInfo.style.display = 'none';
        viewMoreBtn.textContent = 'View More';
    }
});

// Skill ring animation on hover
const circumference = 2 * Math.PI * 32;

document.querySelectorAll('.skill-card').forEach(card => {
    const percent = parseInt(card.getAttribute('data-percent'));
    const ring = card.querySelector('.ring-fill');
    if (!ring) return;
    const offset = circumference - (percent / 100) * circumference;
    card.addEventListener('mouseenter', () => { ring.style.strokeDashoffset = offset; });
    card.addEventListener('mouseleave', () => { ring.style.strokeDashoffset = circumference; });
});

// Education data
const educationData = {
    tertiary: {
        title: 'Opol Community College',
        logo: 'images/occ.logo.jpeg',
        photo: null,
        description: 'Opol Community College is a public higher education institution located in Opol. It offers affordable and accessible college programs, particularly in fields like information technology, education, and other community-focused courses, aiming to develop skilled, competent, and socially responsible graduates.',
        location: 'Poblacion, Opol, Misamis Oriental',
        mapUrl: 'https://www.google.com/maps/search/Opol+Community+College+Opol+Misamis+Oriental'
    },
    secondary: {
        title: 'Baungon National High School',
        logo: 'images/bnhs logo.png',
        photo: 'images/bnhs.jpg',
        description: 'Baungon National High School is a public secondary school located in Baungon. It provides quality education for junior and senior high school students, focusing on academic excellence, character development, and community involvement to prepare learners for future careers and responsible citizenship.',
        location: 'Purok-3, Imbatug, Baungon, Bukidnon',
        mapUrl: 'https://www.google.com/maps/search/Baungon+National+High+School+Imbatug+Baungon+Bukidnon'
    },
    primary: {
        title: 'Imbatug Central Elementary School',
        logo: 'images/ices logo.jpeg',
        photo: 'images/ices.jpg',
        description: 'Imbatug Central Elementary School is a public elementary school located in Imbatug. It provides foundational education for young learners, focusing on basic literacy, numeracy, and values formation while promoting a safe and supportive learning environment for the community.',
        location: 'Imbatug, Baungon, Bukidnon',
        mapUrl: 'https://www.google.com/maps/search/Imbatug+Central+Elementary+School+Baungon+Bukidnon'
    }
};

// Education Modal
const eduModal = document.getElementById('eduModal');
const closeEduModal = document.getElementById('closeEduModal');

document.querySelectorAll('.achievement-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const data = educationData[btn.getAttribute('data-level')];
        document.getElementById('eduModalTitle').textContent = data.title;
        document.getElementById('eduModalLogo').src = data.logo;
        document.getElementById('eduModalDesc').textContent = data.description;
        document.getElementById('eduModalLocation').textContent = data.location;
        document.getElementById('eduModalMapLink').href = data.mapUrl;

        const photoEl = document.getElementById('eduModalPhoto');
        if (data.photo) {
            photoEl.src = data.photo;
            photoEl.style.display = 'block';
            photoEl.parentElement.style.display = 'block';
        } else {
            photoEl.style.display = 'none';
            photoEl.parentElement.style.display = 'none';
        }

        eduModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

closeEduModal.addEventListener('click', () => {
    eduModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});
eduModal.addEventListener('click', e => { if (e.target === eduModal) { eduModal.style.display = 'none'; document.body.style.overflow = 'auto'; } });

// Project data
const projectData = {
    ordering: {
        title: 'Ordering Management System',
        image: 'images/ORDIRNG_MS.png',
        description: 'An Ordering Management System is software used to manage customer orders, inventory, and sales. It helps businesses process orders faster, track items, and improve accuracy.',
        process: [
            { step: 1, label: 'Order Placement', detail: 'Customer places an order' },
            { step: 2, label: 'Order Processing', detail: 'System records and verifies the order' },
            { step: 3, label: 'Inventory Check', detail: 'Stock is updated automatically' },
            { step: 4, label: 'Fulfillment', detail: 'Order is prepared and shipped/delivered' },
            { step: 5, label: 'Payment', detail: 'Payment is processed' },
            { step: 6, label: 'Reporting', detail: 'Sales and order data are analyzed' }
        ]
    },
    dental: {
        title: 'Dental Management System',
        image: 'images/ORDIRNG_MS.png',
        description: 'A Dental Management System is software used by dental clinics to manage patient records, appointments, treatments, billing, and reports in one system. It helps improve efficiency, accuracy, and patient care.',
        process: [
            { step: 1, label: 'Patient Registration', detail: 'Enter patient details and records' },
            { step: 2, label: 'Appointment Scheduling', detail: 'Book and manage visits' },
            { step: 3, label: 'Treatment', detail: 'Record procedures and patient progress' },
            { step: 4, label: 'Billing & Payment', detail: 'Generate and process payments' },
            { step: 5, label: 'Reports', detail: 'Create reports for clinic performance' }
        ]
    },
    hotel: {
        title: 'Hotel Reservation Management System',
        image: 'images/HOTEL_MS.png',
        description: 'A Hotel Reservation Management System is software used to manage hotel bookings, guest information, room availability, and reports. It helps automate tasks, reduce errors, and provide fast, real-time service.',
        process: [
            { step: 1, label: 'Search & Book', detail: 'Guest checks available rooms and makes a reservation' },
            { step: 2, label: 'Confirm', detail: 'System saves booking and updates availability' },
            { step: 3, label: 'Check-In', detail: 'Guest arrives and occupies the room' },
            { step: 4, label: 'Stay', detail: 'Services and charges are recorded' },
            { step: 5, label: 'Check-Out', detail: 'Bill is paid and room becomes available' },
            { step: 6, label: 'Report', detail: 'System generates reports for management' }
        ]
    }
};

// Project modal (reuse existing modal)
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalGallery = document.getElementById('modalGallery');
const closeModal = document.querySelector('.close-modal');

document.querySelectorAll('.hobby-card').forEach(btn => {
    btn.addEventListener('click', () => {
        const data = projectData[btn.getAttribute('data-hobby')];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalGallery.innerHTML = '';

        const imgDiv = document.createElement('div');
        imgDiv.className = 'project-img-wrap';
        imgDiv.innerHTML = '<img src="' + data.image + '" alt="' + data.title + '" style="width:100%;border-radius:14px;object-fit:cover;max-height:320px;">';
        modalGallery.appendChild(imgDiv);

        const descDiv = document.createElement('div');
        descDiv.className = 'project-desc';
        descDiv.innerHTML = '<p>' + data.description + '</p>';
        modalGallery.appendChild(descDiv);

        const processDiv = document.createElement('div');
        processDiv.className = 'project-process';
        processDiv.innerHTML = '<h4>Process</h4><div class="process-steps">' +
            data.process.map(p =>
                '<div class="process-step"><div class="process-num">' + p.step + '</div><div class="process-text"><strong>' + p.label + '</strong><span>' + p.detail + '</span></div></div>'
            ).join('') +
        '</div>';
        modalGallery.appendChild(processDiv);

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

closeModal.addEventListener('click', closeModalFunc);
window.addEventListener('click', e => { if (e.target === modal) closeModalFunc(); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeModalFunc();
        if (eduModal.style.display === 'block') { eduModal.style.display = 'none'; document.body.style.overflow = 'auto'; }
    }
});

document.getElementById('submitBtn').addEventListener('click', () => {
    const fullname = document.getElementById('fullname');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    if (fullname.value.trim() && email.value.trim() && message.value.trim()) {
        alert('Thank you ' + fullname.value.trim() + '! Your message has been sent.');
        fullname.value = ''; email.value = ''; message.value = '';
    } else {
        alert('Please fill in all fields.');
    }
});

document.querySelectorAll('.nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});
