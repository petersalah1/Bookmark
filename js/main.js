const bookName = document.querySelector('#bookName');
const websiteUrl = document.querySelector('#websiteUrl');
const btnSupmit = document.querySelector('.btnSupmit');
const tbody = document.querySelector('.tbody');
const searchInput = document.querySelector('#searchInput');
const alertBox = document.querySelector('.alert');

let allUrls = JSON.parse(localStorage.getItem('allUrls')) || [];
displayAllSites();

// Validate URL
function isValidUrl(url) {
    return /^(http:\/\/|https:\/\/)?[a-zA-Z0-9.-]+\.[a-z]{2,}$/.test(url);
}

btnSupmit.addEventListener('click', function() {

    if (!bookName.value.trim() || !websiteUrl.value.trim()) {
        alertBox.textContent = "Please fill in the fields!";
        alertBox.classList.replace('d-none', 'd-block');
        return;
    }

    if (!isValidUrl(websiteUrl.value)) {
        alertBox.textContent = "Invalid URL!";
        alertBox.classList.replace('d-none', 'd-block');
        return;
    }

    alertBox.classList.replace('d-block', 'd-none');

    const site = {
        name: bookName.value.trim(),
        url: websiteUrl.value.trim()
    };

    allUrls.push(site);
    localStorage.setItem('allUrls', JSON.stringify(allUrls));

    displayAllSites();
    clearInputs();
});

function displayAllSites(list = allUrls) {
    let box = list.map((site, i) => `
        <tr>
            <th>${i + 1}</th>
            <td>${site.name}</td>
            <td><button onclick="visitSite(${i})" class="btn btn-warning btnVisit">Visit</button></td>
            <td><button onclick="deleteElement(${i})" class="btn btn-danger">Delete</button></td>
        </tr>
    `).join("");

    tbody.innerHTML = box;
}

function visitSite(idx) {
    let url = allUrls[idx].url;
    if (!url.startsWith('http')) url = "https://" + url;
    window.open(url, "_blank");
}

function deleteElement(idx) {
    allUrls.splice(idx, 1);
    localStorage.setItem('allUrls', JSON.stringify(allUrls));
    displayAllSites();
}

function clearInputs() {
    bookName.value = "";
    websiteUrl.value = "";
}

searchInput.addEventListener('keyup', function(e){
    const key = e.target.value.toLowerCase();
    const filtered = allUrls.filter(s => s.name.toLowerCase().includes(key));
    displayAllSites(filtered);
});
