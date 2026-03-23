let profiles = [
  {
    name: "Ziya",
    age: 24,
    location: "Kochi",
    bio: "Love traveling and coffee ☕",
    image: "https://thumbs.dreamstime.com/b/beautiful-model-brunette-long-curled-hair-luxury-fashion-style-nails-manicure-cosmetics-make-up-dense-curly-pefect-63340149.jpg",
    interests: ["Coffee", "Travel", "Music"]
  },
  {
    name: "Zara",
    age: 27,
    location: "Bangalore",
    bio: "Gym & foodie 🍔",
    image: "https://i.pinimg.com/736x/cc/80/9a/cc809a0a8e7fd9d70040d1279333fe68.jpg",
    interests: ["Cosmetics", "Food", "Gym"]
  },
  {
    name: "sam",
    age: 25,
    location: "delhi",
    bio: "sports & foodie 🍔",
    image: "https://i.pinimg.com/originals/26/d0/29/26d0292784b7592edc6321f74bf8fb79.jpg",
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