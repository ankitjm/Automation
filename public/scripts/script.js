document.addEventListener('DOMContentLoaded', () => {
    const employeeGrid = document.getElementById('employee-grid');

    // Placeholder employee data
    const employees = [
        {
            name: 'Alice',
            role: 'Text Automation Specialist',
            avatar: 'https://placehold.co/100x100/png?text=Alice'
        },
        {
            name: 'Bob',
            role: 'Voice Automation Engineer',
            avatar: 'https://placehold.co/100x100/png?text=Bob'
        },
        {
            name: 'Charlie',
            role: 'Image Automation Analyst',
            avatar: 'https://placehold.co/100x100/png?text=Charlie'
        },
        {
            name: 'David',
            role: 'Video Automation Developer',
            avatar: 'https://placehold.co/100x100/png?text=David'
        },
        {
            name: 'Eve',
            role: 'AI Integration Lead',
            avatar: 'https://placehold.co/100x100/png?text=Eve'
        },
        {
            name: 'Frank',
            role: 'Machine Learning Scientist',
            avatar: 'https://placehold.co/100x100/png?text=Frank'
        }
    ];

    // Render employee cards
    employees.forEach(employee => {
        const card = document.createElement('div');
        card.classList.add('employee-card');

        const avatar = document.createElement('img');
        avatar.src = employee.avatar;
        avatar.alt = `${employee.name}'s avatar`;

        const name = document.createElement('h3');
        name.textContent = employee.name;

        const role = document.createElement('p');
        role.classList.add('employee-role');
        role.textContent = employee.role;

        card.appendChild(avatar);
        card.appendChild(name);
        card.appendChild(role);

        employeeGrid.appendChild(card);
    });
});
