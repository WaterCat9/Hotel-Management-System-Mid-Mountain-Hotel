function submitReview() {
    var foodScore = document.getElementById('foodScore').value;
    var serviceScore = document.getElementById('serviceScore').value;
    var comments = document.getElementById('reviewComments').value.trim();

    if (!comments) {
        alert('Please share your thoughts with us.');
        return;
    }

    var reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    reviews.push({
        foodScore: parseInt(foodScore),
        serviceScore: parseInt(serviceScore),
        comments: comments,
        time: new Date().toLocaleString()
    });
    localStorage.setItem('reviews', JSON.stringify(reviews));

    alert('Thank you for your review! Your feedback helps us elevate every experience.');

    document.getElementById('foodScore').value = '5';
    document.getElementById('serviceScore').value = '5';
    document.getElementById('reviewComments').value = '';
}
