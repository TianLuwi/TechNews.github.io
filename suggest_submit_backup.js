// Backup of suggest.html submit handler and related image handling (created 2026-01-09)

// Note: this file is a snapshot — to restore, copy the relevant parts back into suggest.html

let selectedImageDataURL = null;
const postImageInput = document.getElementById('postImage');
const imagePreview = document.getElementById('imagePreview');
const removeImageBtn = document.getElementById('removeImageBtn');

if (postImageInput) {
    postImageInput.addEventListener('change', function(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            postImageInput.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = function(ev) {
            selectedImageDataURL = ev.target.result;
            if (imagePreview) {
                imagePreview.innerHTML = `<img src="${selectedImageDataURL}" alt="preview" />`;
                imagePreview.setAttribute('aria-hidden','false');
            }
            if (removeImageBtn) removeImageBtn.style.display = 'inline-block';
        };
        reader.readAsDataURL(file);
    });
}

if (removeImageBtn) {
    removeImageBtn.addEventListener('click', function() {
        selectedImageDataURL = null;
        if (postImageInput) postImageInput.value = '';
        if (imagePreview) { imagePreview.innerHTML = 'No image'; imagePreview.setAttribute('aria-hidden','true'); }
        removeImageBtn.style.display = 'none';
    });
}

// Suggest-form submit handler
(function attachSuggestHandler(){
    const form = document.getElementById('suggestForm');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('postTitle').value.trim();
        const content = document.getElementById('postContent').value.trim();
        const tags = document.getElementById('postTags').value.trim();
        const name = document.getElementById('yourName').value.trim();
        const email = document.getElementById('yourEmail').value.trim();
        
        if (!title || !content || !name || !email) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Create suggestion object
        const suggestion = {
            id: Date.now(),
            title: title,
            content: content,
            tags: tags,
            image: selectedImageDataURL || null,
            authorName: name,
            authorEmail: email,
            submittedBy: (localStorage.getItem('userLoggedIn') === 'true') ? (localStorage.getItem('username') || 'User') : 'Guest',
            submittedAt: new Date().toISOString(),
            status: 'pending' // pending, approved, rejected
        };
        
        // Save to localStorage
        let suggestions = JSON.parse(localStorage.getItem('postSuggestions') || '[]');
        suggestions.push(suggestion);
        localStorage.setItem('postSuggestions', JSON.stringify(suggestions));

        // mark latest suggestion so admin can highlight it
        try { localStorage.setItem('lastSuggestionId', String(suggestion.id)); } catch (e) { /* ignore */ }
        
        // Show success message
        const successEl = document.getElementById('successMessage');
        if (successEl) successEl.style.display = 'block';
        
        // Clear form
        if (typeof clearForm === 'function') clearForm();
        
        // Scroll to top to show success message
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Notify other pages (admin) that suggestions changed
        try { window.dispatchEvent(new Event('postSuggestionsChanged')); } catch (e) { /* ignore */ }

        // If the submitter is an admin, open the admin panel to review immediately
        if (localStorage.getItem('isAdmin')) {
            try { window.open('admin.html', '_blank'); } catch (e) { /* ignore */ }
        }

        alert('Thank you for your suggestion! Our admin team will review it soon.');
    });
})();
