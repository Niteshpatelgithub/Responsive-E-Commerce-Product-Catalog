// Simple toast notification system
let toastTimeout = null;

export const showToast = (message, type = 'success') => {
  // Remove existing toast if any
  const existingToast = document.getElementById('toast');
  if (existingToast) {
    existingToast.remove();
    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = `fixed bottom-4 right-4 z-50 px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slide-up ${
    type === 'success'
      ? 'bg-green-500 text-white'
      : type === 'error'
      ? 'bg-red-500 text-white'
      : 'bg-indigo-500 text-white'
  }`;

  // Add icon based on type
  const icon = document.createElement('div');
  if (type === 'success') {
    icon.innerHTML = `
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
      </svg>
    `;
  } else if (type === 'error') {
    icon.innerHTML = `
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    `;
  }
  toast.appendChild(icon);

  // Add message
  const messageText = document.createElement('span');
  messageText.textContent = message;
  toast.appendChild(messageText);

  // Append to body
  document.body.appendChild(toast);

  // Auto remove after 3 seconds
  toastTimeout = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-x-full');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3000);
};

