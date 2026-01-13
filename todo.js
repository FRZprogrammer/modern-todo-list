document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // 1. Capture Form Data
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const course = document.getElementById('course').value;
    const email = document.getElementById('email').value;

    // 2. Validate course selection
    if(!course) {
        alert("Please select a course");
        return;
    }

    // 3. Create Table Row
    const tableBody = document.querySelector('#studentTable tbody');
    const newRow = document.createElement('tr');

    newRow.innerHTML = `
        <td>${name}</td>
        <td>${age}</td>
        <td>${course}</td>
        <td>${gender}</td>
        <td style="color: #00f2fe;">${email}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    // 4. Add to Table
    tableBody.appendChild(newRow);

    // 5. Reset Form
    this.reset();

    // 6. Delete Logic
    newRow.querySelector('.delete-btn').addEventListener('click', () => {
        newRow.style.opacity = '0';
        setTimeout(() => newRow.remove(), 300);
    });
});