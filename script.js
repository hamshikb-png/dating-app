let profiles = [
  {
    name: "Ziya",
    age: 24,
    location: "Kochi",
    bio: "Love traveling and coffee ☕",
    image: "https://img.freepik.com/free-vector/smiling-woman-with-glasses_1308-177859.jpg?semt=ais_hybrid&w=740&q=80",
    interests: ["Coffee", "Travel", "Music"]
  },
  {
    name: "Zara",
    age: 27,
    location: "Bangalore",
    bio: "Gym & foodie 🍔",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDkvAQOug9o8m9Jper7P0vi91p3dp7UT2v3A&s",
    interests: ["Cosmetics", "Food", "Gym"]
  },
  {
    name: "sam",
    age: 25,
    location: "delhi",
    bio: "sports & foodie 🍔",
    image: "https://img.freepik.com/free-vector/portrait-boy-with-brown-hair-brown-eyes_1308-146018.jpg",
    interests: ["Cosmetics", "Food", "Gym"]
  }
];

let currentIndex = 0;

function loadProfile() {
  const user = profiles[currentIndex];

  document.getElementById("profile-img").src = user.image;
  document.getElementById("name").innerText = `${user.name}, ${user.age}`;
  document.getElementById("location").innerText = user.location;
  document.getElementById("bio").innerText = user.bio;

  const tagsDiv = document.getElementById("tags");
  tagsDiv.innerHTML = "";

  user.interests.forEach(tag => {
    const span = document.createElement("span");
    span.innerText = tag;
    tagsDiv.appendChild(span);
  });
}

function nextProfile() {
  currentIndex++;

  if (currentIndex >= profiles.length) {
    document.getElementById("card").innerHTML = "<h2>No more profiles 😢</h2>";
  } else {
    loadProfile();
  }
}

function handleLike() {
  document.getElementById("message").innerText = "Matched! 💛";

  setTimeout(() => {
    document.getElementById("message").innerText = "";
    nextProfile();
  }, 800);
}

function handlePass() {
  nextProfile();
}


loadProfile();