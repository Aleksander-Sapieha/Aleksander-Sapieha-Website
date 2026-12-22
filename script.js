function countCredits() {
    let credits = document.querySelectorAll('ol li').length;
    document.getElementById('credits').textContent = credits;
}

countCredits();