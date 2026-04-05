// TASK 1: Display Signup Data
var signupForm = document.getElementById('signupForm');
signupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('userName').value;
    var email = document.getElementById('userEmail').value;
    document.getElementById('displayArea').innerHTML = "Name: " + name + " | Email: " + email;
});

// TASK 2: Read More
function toggleDetails() {
    var dots = document.getElementById('dots');
    var moreText = document.getElementById('moreText');
  var btnText = document.getElementById('readBtn');

    if (dots.style.display === "none") {
        dots.style.display = "inline";
        btnText.innerHTML = "Read more";
        moreText.classList.add('hide');
    } else {
        dots.style.display = "none";
        btnText.innerHTML = "Read less";
        moreText.classList.remove('hide');
    }
}

// TASK 3: Table Add, Delete, Edit
var studentForm = document.getElementById('studentForm');
var tableBody = document.querySelector('#myTable tbody');
let selectedRow = null;

studentForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('stdName').value;
    var cls = document.getElementById('stdClass').value;

    var row = tableBody.insertRow();
    row.innerHTML = `<td>${name}</td><td>${cls}</td>
                     <td><button class="edit-btn" onclick="editRow(this)">Edit</button>
                         <button class="delete-btn" onclick="deleteRow(this)">Delete</button></td>`;
    studentForm.reset();
});

function deleteRow(btn) {
    btn.parentElement.parentElement.remove();
}

function editRow(btn) {
    selectedRow = btn.parentElement.parentElement;
    document.getElementById('editName').value = selectedRow.cells[0].innerHTML;
    document.getElementById('editClass').value = selectedRow.cells[1].innerHTML;
    document.getElementById('editBox').classList.remove('hide');
}

function updateStudent() {
    selectedRow.cells[0].innerHTML = document.getElementById('editName').value;
    selectedRow.cells[1].innerHTML = document.getElementById('editClass').value;
    document.getElementById('editBox').classList.add('hide');
}