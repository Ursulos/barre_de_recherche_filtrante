const data = [
    "JavaScript",
    "Python",
    "Java",
    "C++",
    "Ruby",
    "Go",
    "Rust",
    "PHP",
    "Swift",
    "Kotlin",
    "TypeScript",
    "Dart"
];

const searchInput = document.getElementById("search");
const list = document.getElementById("list");
const empty = document.getElementById("empty");

function displayItems(items) {
    list.innerHTML = "";

    if (items.length === 0) {
        empty.style.display = "block";
        return;
    }

    empty.style.display = "none";

    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

searchInput.addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();

    const filtered = data.filter(item =>
        item.toLowerCase().includes(value)
    );

    displayItems(filtered);
});

// affichage initial
displayItems(data);