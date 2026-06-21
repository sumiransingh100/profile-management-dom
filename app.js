const inp1 = document.querySelector("#name");
const inp2 = document.querySelector("#email");
const submitBtn = document.querySelector("#submit_btn");
const form = document.querySelector("form");
const displayBox = document.querySelector(".display_section");
const imgLink = document.querySelector("#url");

let editingIndex = null;

const users = [
  {
    "id": 1,
    "name": "Aman Sharma",
    "email": "aman.sharma@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    "id": 2,
    "name": "Priya Verma",
    "email": "priya.verma@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    "id": 3,
    "name": "Rahul Singh",
    "email": "rahul.singh@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    "id": 4,
    "name": "Sneha Gupta",
    "email": "sneha.gupta@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    "id": 5,
    "name": "Karan Yadav",
    "email": "karan.yadav@gmail.com",
    "imgUrl": "https://randomuser.me/api/portraits/men/5.jpg"
  }
]

const ui = () => {
  displayBox.innerHTML = "";
  users.forEach((elem, index) => {
    displayBox.innerHTML += ` <div class="card">
                                <div class="img_part">
                                    <img src="${elem.imgUrl}" alt="img missing">
                                </div>
                                <div class="details">
                                    <h3>Name : ${elem.name}</h3>
                                    <h4>Email : ${elem.email}</h4>
                                </div>
                                <div class="btns">
                                    <button class="edit">Edit</button>
                                    <button class="del" onClick="deleteCard(${index})">Delete</button>
                                </div>
                            </div>`
});
}
ui();

// Event delegation for Edit button
displayBox.addEventListener("click", (e) => {
  if(e.target.classList.contains("edit")) {
    const card = e.target.closest(".card");
    const index = Array.from(displayBox.querySelectorAll(".card")).indexOf(card);
    
    editingIndex = index;
    inp1.value = users[index].name;
    inp2.value = users[index].email;
    imgLink.value = users[index].imgUrl;
    
    submitBtn.textContent = "Update";
  }
});

form.addEventListener("submit", (events) => {
    events.preventDefault();

    const name = inp1.value;
    const email = inp2.value;
    const imgUrl = imgLink.value;

    if(name.trim() === "" && email.trim() === "") return;

    if(editingIndex !== null) {
      // Update existing user
      users[editingIndex].name = name;
      users[editingIndex].email = email;
      users[editingIndex].imgUrl = imgUrl;
      editingIndex = null;
      submitBtn.textContent = "Submit";
    } else {
      // Add new user
      users.push({
        name: name,
        email: email,
        imgUrl: imgUrl
      });
    }

    ui();
    form.reset();
});


let deleteCard = (index) => {
  users.splice(index, 1);
  ui();
}