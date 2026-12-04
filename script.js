
// Get all gallery images
const images = Array.from(
    document.querySelectorAll(".gallery img")
);

let currentIndex = 0;

// Open Lightbox
function openLightbox(img) {
    currentIndex = images.indexOf(img);

    showImage();

    document.getElementById("lightbox").style.display = "flex";
}

// Close Lightbox
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// Display Image
function showImage() {
    document.getElementById("lightboxImage").src =
        images[currentIndex].src;
}

// Next and Previous Images
function changeImage(direction) {
    currentIndex =
        (currentIndex + direction + images.length) % images.length;

    showImage();
}

// Image Category Filter
function filterImages(category) {
    images.forEach(img => {
        img.style.display =
            category === "all" ||
            img.classList.contains(category)
                ? "block"
                : "none";
    });
}

function showImage() {
    document.getElementById("lightboxImage").src =
        images[currentIndex].src;
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction) {
    currentIndex =
        (currentIndex + direction + images.length) % images.length;

    showImage();
}

function filterImages(category) {

    images.forEach(img => {

        if (category === "all" ||
            img.classList.contains(category)) {

            img.style.display = "block";

        } else {

            img.style.display = "none";

        }

    });

}
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    console.log(searchInput.value);
});

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    images.forEach(img => {

        const category = img.className.toLowerCase();

        if (category.includes(searchText)) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }

    });

});
function showImage() {
    document.getElementById("lightboxImage").src =
        images[currentIndex].src;

    document.getElementById("downloadImage").href =
        images[currentIndex].src;
}
function toggleMode() {
    document.body.classList.toggle("dark-mode");
}
document.getElementById("imageUpload").addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (file) {
        const img = document.createElement("img");

        img.src = URL.createObjectURL(file);
        img.alt = file.name;

        img.onclick = function() {
            openLightbox(img);
        };

        document.querySelector(".gallery").appendChild(img);

        images.push(img);
    }

});