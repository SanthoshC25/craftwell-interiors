/**
 * CRAFTWELL INTERIORS - FORM VALIDATION & ENQUIRY ENGINE
 * Handles contact forms, consultation bookings, localStorage lead storage,
 * real WhatsApp redirection with pre-filled lead details, and notification toasts.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'craftwell_leads';

  // Helper: Retrieve saved leads from local storage
  function getSavedLeads() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  // Helper: Save a new lead to local storage
  function saveLead(leadData) {
    try {
      const leads = getSavedLeads();
      leadData.id = 'CW-' + Date.now();
      leadData.submittedAt = new Date().toISOString();
      leads.unshift(leadData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
      return leadData;
    } catch (e) {
      console.warn('LocalStorage unavailable for lead persistence', e);
      return leadData;
    }
  }

  // Helper: Show toast notification
  function showToast(title, message, isSuccess = true) {
    let toast = document.getElementById('cw-lead-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cw-lead-toast';
      toast.className = 'cw-toast';
      document.body.appendChild(toast);
    }

    toast.innerHTML = `
      <div class="d-flex align-items-center justify-content-between mb-2">
        <strong style="color: ${isSuccess ? 'var(--cw-accent-bronze)' : '#DC3545'}; font-size: 0.95rem;">
          <i class="bi ${isSuccess ? 'bi-check2-circle' : 'bi-exclamation-triangle'} me-2"></i>${title}
        </strong>
        <button type="button" class="btn-close btn-close-white" style="font-size: 0.65rem;" onclick="this.closest('.cw-toast').classList.remove('show')"></button>
      </div>
      <p class="mb-0" style="font-size: 0.85rem; color: var(--cw-text-light-muted); line-height: 1.5;">${message}</p>
    `;

    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 6500);
  }

  // Expose toast function globally
  window.cwShowToast = showToast;
  window.cwGetSavedLeads = getSavedLeads;

  // Initialize Contact & Consultation Forms
  document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('.cw-ajax-form');

    forms.forEach(form => {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopPropagation();

        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.innerHTML : 'Submit';

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>Processing...`;
        }

        // Collect form data
        const formData = new FormData(form);
        const lead = {
          fullName: formData.get('fullName') || '',
          email: formData.get('email') || '',
          phone: formData.get('phone') || '',
          projectType: formData.get('projectType') || 'Residential Interior',
          propertyType: formData.get('propertyType') || 'Apartment/Villa',
          location: formData.get('location') || 'Bangalore',
          budget: formData.get('budget') || 'Flexible',
          message: formData.get('message') || '',
          preferredDate: formData.get('preferredDate') || '',
          formType: form.getAttribute('data-form-type') || 'General Enquiry'
        };

        // Save lead locally
        saveLead(lead);

        // Simulate network processing and dispatch
        setTimeout(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }

          form.reset();
          form.classList.remove('was-validated');

          // Confirmation message
          showToast(
            'Enquiry Submitted Successfully',
            `Thank you, ${lead.fullName}! Our Principal Architect will review your ${lead.projectType} brief and connect with you within 24 hours.`,
            true
          );

          // WhatsApp option: if user opted or if requested, prepare direct WhatsApp link
          const waNumber = (window.CRAFTWELL_DATA && window.CRAFTWELL_DATA.company && window.CRAFTWELL_DATA.company.whatsappNumber) || '919876543210';
          const waMessage = encodeURIComponent(
            `*New Interior Design Enquiry - Craftwell Interiors*\n\n` +
            `*Name:* ${lead.fullName}\n` +
            `*Phone:* ${lead.phone}\n` +
            `*Email:* ${lead.email}\n` +
            `*Project:* ${lead.projectType}\n` +
            `*Property:* ${lead.propertyType}\n` +
            `*Location:* ${lead.location}\n` +
            `*Budget:* ${lead.budget}\n` +
            `*Brief:* ${lead.message || 'Ready for consultation'}`
          );

          const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

          // Show WhatsApp Quick Connect Modal or prompt
          const modalContainer = document.getElementById('cw-submission-modal');
          if (modalContainer) {
            const modalBody = modalContainer.querySelector('.modal-body');
            const waBtn = modalContainer.querySelector('.cw-modal-wa-btn');
            if (waBtn) waBtn.href = waUrl;
            const bsModal = new bootstrap.Modal(modalContainer);
            bsModal.show();
          }
        }, 800);
      });
    });
  });
})();
