const pets = [
  { name: "Buddy", breed: "Labrador", gender: "Male", age: 2, img: "dog1.webp" },
  { name: "Mittens", breed: "Persian Cat", gender: "Female", age: 3, img: "cat1.jpg" },
  { name: "Rocky", breed: "German Shepherd", gender: "Male", age: 5, img: "dog2.webp" },
  { name: "Samba", breed: "Golden Retriver", gender: "Male", age: 4, img: "dog3.jpeg" },
  { name: "Zui", breed: "Serbian Hamster", gender: "Male", age: "5 months", img: "hamster.jpeg"},
  { name: "Moon", breed: "Sphynx", gender: "Female", age: 5, img: "cat2.jpg" },
  { name: "Dan", breed: "Rabbit", gender: "Male", age: 2, img: "rabbit.webp" }
];

const vets = [
  { name: "Dr. Sharma", spec: "Surgery", img: "vet1.webp" },
  { name: "Dr. Khan", spec: "Dermatology", img: "vet2.jpeg" },
  { name: "Dr. Surve", spec: "General Care", img: "vet3.jpeg" }
];

const walkers = [
  { name: "Ansh", charge: "₹200/hr", time: "7-8 in morning", area: "Andheri", contact: "9123456789", img: "walker1.jpg" },
  { name: "Priti", charge: "₹250/hr", time: "5-6 in Evening", area: "Bandra", contact: "9876543210", img: "walker2.jpg"},
  { name: "Danish", charge: "₹270/hr", time: "5:30-6:30 in moning", area: "Powai", contact: "9321543240", img: "walker3.jpg" }
];


function generatePassword() {
  return Math.floor(1000 + Math.random() * 9000);
}



if (document.getElementById("pet-list")) {
  pets.forEach(pet => {
    document.getElementById("pet-list").innerHTML += `
      <div class="card">
        <img src="${pet.img}" width="150">
        <h3>${pet.name}</h3>
        <p>Breed: ${pet.breed}</p>
        <p>Gender: ${pet.gender}</p>
        <p>Age: ${pet.age}</p>
      </div>
    `;
  });

  document.getElementById("adopt-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("adoption request sent successfully, check your mail for updates.");
    this.reset();
  });
}


if (document.getElementById("vet-list")) {
  vets.forEach(vet => {
    document.getElementById("vet-list").innerHTML += `
      <div class="card">
        <img src="${vet.img}" width="150">
        <h3>${vet.name}</h3>
        <p>Specialisation: ${vet.spec}</p>
      </div>
    `;
  });

  document.getElementById("vet-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Appointment booked successfully. check your mail for confirmation.");
    this.reset();
  });
}

if (document.getElementById("walker-list")) {
  walkers.forEach(walker => {
    document.getElementById("walker-list").innerHTML += `
      <div class="card">
        <img src="${walker.img}" width="150">
        <h3>${walker.name}</h3>
        <p>Charge: ${walker.charge}</p>
        <p>Time: ${walker.time}</p>
        <p>Area: ${walker.area}</p>
        <p>Contact: ${walker.contact}</p>
        <button onclick="confirmHire('${walker.name}')">Hire Now</button>
      </div>
    `;
  });
}

if (document.getElementById("signup-form")) {
  document.getElementById("signup-form").addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("signup-name").value.trim();
    let email = document.getElementById("signup-email").value.trim();
    let pass = document.getElementById("signup-password").value.trim();
    let confirm = document.getElementById("signup-confirm").value.trim();

    
    if (pass.length !== 8) {
    alert("pqssword must be 8 digits long");
    return;
}

    if (pass !== confirm) {
      alert("passwords do not match");
      return;
    }

    alert("sugn Up successful, welcome " + name);
    this.reset();
  });
}

if (document.getElementById("login-form")) {
  document.getElementById("login-form").addEventListener("submit", function(e) {
    e.preventDefault();
    let email = document.getElementById("login-email").value.trim();
    let pass = document.getElementById("login-password").value.trim();

    if (pass.length !== 8) {
    alert("password must be exactly 8 digits long");
    return;
}

    alert("lpgin successful, welcome back, " + email);
    this.reset();
  });
}


function confirmHire(name) {
  let confirmHire = confirm(`are you sure you want to hire ${name}?`);
  if (confirmHire) {
    alert(`${name} has been hired, share this code with walker: ${generatePassword()}`);
  }
}
