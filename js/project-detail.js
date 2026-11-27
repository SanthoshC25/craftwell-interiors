/**
 * CRAFTWELL INTERIORS - DYNAMIC PROJECT DETAIL LOADER
 * Reads ?id=... from the URL and dynamically hydrates project-detail.html
 * with high-res gallery, architectural specs, materials palette, and story.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    if (!window.CRAFTWELL_DATA || !window.CRAFTWELL_DATA.projects) return;

    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('id') || 'the-aurora-penthouse';

    const project = window.CRAFTWELL_DATA.projects.find(p => p.id === projectId) || window.CRAFTWELL_DATA.projects[0];

    // Hydrate Document Title & Meta
    document.title = `${project.title} | Craftwell Interiors Portfolio`;

    // Hydrate Hero / Header
    const titleEl = document.getElementById('projectDetailTitle');
    if (titleEl) titleEl.textContent = project.title;

    const catEl = document.getElementById('projectDetailCat');
    if (catEl) catEl.textContent = project.categoryLabel;

    const locEl = document.getElementById('projectDetailLoc');
    if (locEl) locEl.textContent = project.location;

    const descEl = document.getElementById('projectDetailShortDesc');
    if (descEl) descEl.textContent = project.shortDesc;

    // Hydrate Meta Specs
    const areaEl = document.getElementById('projectDetailArea');
    if (areaEl) areaEl.textContent = project.area;

    const yearEl = document.getElementById('projectDetailYear');
    if (yearEl) yearEl.textContent = project.year;

    const durationEl = document.getElementById('projectDetailDuration');
    if (durationEl) durationEl.textContent = project.duration;

    const clientEl = document.getElementById('projectDetailClient');
    if (clientEl) clientEl.textContent = project.clientType;

    // Hydrate Main Image
    const mainImgEl = document.getElementById('projectDetailMainImg');
    if (mainImgEl) {
      mainImgEl.src = project.coverImage;
      mainImgEl.alt = `${project.title} - Architectural Interior`;
    }

    // Hydrate Concept & Story
    const conceptEl = document.getElementById('projectDetailConcept');
    if (conceptEl) conceptEl.textContent = project.concept;

    // Hydrate Scope
    const scopeContainer = document.getElementById('projectDetailScopeList');
    if (scopeContainer && project.scope) {
      scopeContainer.innerHTML = project.scope.map(item => `
        <li class="mb-2 d-flex align-items-center">
          <i class="bi bi-check2 text-warning me-2 fs-5"></i>
          <span>${item}</span>
        </li>
      `).join('');
    }

    // Hydrate Materials
    const materialsContainer = document.getElementById('projectDetailMaterialsList');
    if (materialsContainer && project.materials) {
      materialsContainer.innerHTML = project.materials.map(mat => `
        <span class="badge bg-light text-dark border p-2 px-3 fw-normal fs-6 me-2 mb-2">
          <i class="bi bi-circle-fill text-warning me-2" style="font-size: 0.5rem;"></i>${mat}
        </span>
      `).join('');
    }

    // Hydrate Gallery
    const galleryContainer = document.getElementById('projectDetailGallery');
    if (galleryContainer && project.gallery) {
      galleryContainer.innerHTML = project.gallery.map((imgUrl, idx) => `
        <div class="col-md-6 mb-4">
          <a href="${imgUrl}" class="cw-lightbox d-block overflow-hidden" data-gallery="project-gallery">
            <img src="${imgUrl}" alt="${project.title} Interior Detail ${idx + 1}" class="w-100 object-fit-cover" style="height: 420px; transition: transform 0.6s ease;" onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'" loading="lazy">
          </a>
        </div>
      `).join('');

      // Re-init lightbox
      if (typeof GLightbox !== 'undefined') {
        GLightbox({
          selector: '.cw-lightbox',
          touchNavigation: true,
          loop: true
        });
      }
    }

    // Related Projects
    const relatedContainer = document.getElementById('projectDetailRelated');
    if (relatedContainer) {
      const otherProjects = window.CRAFTWELL_DATA.projects.filter(p => p.id !== project.id).slice(0, 3);
      relatedContainer.innerHTML = otherProjects.map(rel => `
        <div class="col-md-4 mb-4">
          <div class="cw-project-card">
            <div class="cw-project-thumb">
              <img src="${rel.coverImage}" alt="${rel.title}" loading="lazy">
              <div class="cw-project-overlay"></div>
            </div>
            <div class="cw-project-info">
              <div>
                <span class="cw-project-cat">${rel.categoryLabel}</span>
                <h4 class="cw-project-name"><a href="project-detail.html?id=${rel.id}">${rel.title}</a></h4>
                <span class="cw-project-loc"><i class="bi bi-geo-alt me-1"></i>${rel.location}</span>
              </div>
              <a href="project-detail.html?id=${rel.id}" class="cw-project-action" aria-label="View ${rel.title}">
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      `).join('');
    }
  });
})();
