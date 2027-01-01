/* Preview the feedback locally. Nothing is sent or stored. */
const feedbackForm = document.getElementById('feedback-form');
const comments = document.getElementById('comments');
const previewButton = document.getElementById('preview-button');
const feedbackStatus = document.getElementById('feedback-status');

comments.addEventListener('input', () => {
  comments.setCustomValidity('');
});

feedbackForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!comments.value.trim()) {
    comments.setCustomValidity('Please enter your feedback.');
    comments.reportValidity();
    return;
  }

  const response = new FormData(feedbackForm);
  document.getElementById('preview-favorite').textContent = response.get('favorite');
  document.getElementById('preview-rating').textContent = response.get('rating');
  document.getElementById('preview-comments').textContent = comments.value.trim();
  document.getElementById('feedback-preview').hidden = false;
  feedbackStatus.textContent = 'Your preview is ready. Nothing was sent or stored.';
});

previewButton.hidden = false;
