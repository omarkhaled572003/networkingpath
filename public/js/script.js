// script.js

// Toggle hamburger menu functionality
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Dynamic courses display
const courses = [
    { id: 1, name: 'Course 1', description: 'Description for course 1' },
    { id: 2, name: 'Course 2', description: 'Description for course 2' },
    { id: 3, name: 'Course 3', description: 'Description for course 3' }
];

const coursesContainer = document.getElementById('courses-container');
courses.forEach(course => {
    const courseElement = document.createElement('div');
    courseElement.classList.add('course');
    courseElement.innerHTML = `<h3>${course.name}</h3><p>${course.description}</p>`;
    coursesContainer.appendChild(courseElement);
});