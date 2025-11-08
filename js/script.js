let form = document.getElementById('form');
let firstNameInput = document.getElementById('firstName');
let lastNameInput = document.getElementById('lastName');
let tableBody = document.querySelector('tbody');
let dataArray = [{
    firstName: "Nouran",
 lastName: "Fayez"
}];

let editIndex = false; 

function displayUsers() {
    let data = '';
    
    for (let i = 0; i < dataArray.length; i++) {
        data += `
            <tr>
                <td>${dataArray[i].firstName}</td>
                <td>${dataArray[i].lastName}</td>
                <td>
                    <button class="btn btn-sm btn-primary edit-btn" data-index="${i}">Edit user</button>
                    <button class="btn btn-sm btn-danger remove-btn" data-index="${i}">Remove user</button>
                </td>
            </tr>
        `;
    }
    tableBody.innerHTML = data;
}

displayUsers();


form.addEventListener('submit', (e) => {
    e.preventDefault();
    let userObject = {
        firstName: firstNameInput.value,
        lastName: lastNameInput.value
    };

    if (editIndex === false) {
        dataArray.push(userObject);
    } else {
        dataArray[editIndex] = userObject;
        editIndex = false; 
        document.getElementById('btn').innerText = "Add User"; 
    }
    firstNameInput.value = '';
    lastNameInput.value = '';
    displayUsers();
});


tableBody.addEventListener('click', (e) => {
    let target = e.target;
    let index = target.getAttribute('data-index');

    if (!index) return; 

    if (target.classList.contains('remove-btn')) {
        dataArray.splice(index, 1);
        displayUsers(); 
    } 
    
    else if (target.classList.contains('edit-btn')) {
        
        let userToEdit = dataArray[index];
        firstNameInput.value = userToEdit.firstName;
        lastNameInput.value = userToEdit.lastName;
        
        editIndex = parseInt(index); 
        
        document.getElementById('btn').innerText = "Update User";
        
    }
});