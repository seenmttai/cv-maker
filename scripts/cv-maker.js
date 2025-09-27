document.addEventListener('DOMContentLoaded', () => {
    const formConfig = [
        { id: 'personal', name: 'Personal Details', compulsory: true, fields: [ { id: 'name', label: 'Full Name', type: 'text', placeholder: 'e.g., Padam Bhansali', required: true, max: 50 }, { id: 'tagline', label: 'Tagline / Current Role', type: 'text', placeholder: 'e.g., CA Industrial Trainee | Flipkart', max: 80 }, { id: 'email', label: 'Email Address', type: 'email', placeholder: 'e.g., capadambhansali@gmail.com', required: true, max: 60 }, { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: 'e.g., +91 7228881182', required: true, max: 20 }, { id: 'location', label: 'Location', type: 'text', placeholder: 'e.g., Bengaluru, India', max: 50 }, { id: 'linkedin', label: 'LinkedIn Profile URL', type: 'url', placeholder: 'e.g., https://linkedin.com/in/padam-bhansali', max: 150 }, ]},
        { id: 'summary', name: 'Career Objective / Summary', fields: [ { id: 'text', label: 'Summary', type: 'textarea', placeholder: 'Write a brief summary...', max: 500 }, ]},
        { id: 'experience', name: 'Work Experience / Articleship', repeatable: true, fields: [ { id: 'role', label: 'Role / Position', type: 'text', placeholder: 'e.g., Article Trainee', max: 100 }, { id: 'company', label: 'Company / Firm Name', type: 'text', placeholder: 'e.g., BDO India LLP', max: 100 }, { id: 'location', label: 'Location', type: 'text', placeholder: 'e.g., Bengaluru', max: 50 }, { id: 'dates', label: 'Dates', type: 'text', placeholder: 'e.g., March 2024 – Present', max: 50 }, { id: 'description', label: 'Description / Key Responsibilities', type: 'textarea', placeholder: 'Enter each point on a new line.', max: 1000 }, ]},
        { id: 'education', name: 'Education', repeatable: true, fields: [ { id: 'degree', label: 'Degree / Examination', type: 'text', placeholder: 'e.g., CA Intermediate', max: 100 }, { id: 'institute', label: 'Institute / Board', type: 'text', placeholder: 'e.g., ICAI', max: 100 }, { id: 'year', label: 'Year', type: 'text', placeholder: 'e.g., Nov 2023', max: 20 }, { id: 'score', label: 'Score / % / CGPA', type: 'text', placeholder: 'e.g., 222/400', max: 30 }, { id: 'remarks', label: 'Remarks', type: 'text', placeholder: 'e.g., Cleared in 1st Attempt', max: 100 }, ]},
        { id: 'leadership', name: 'Positions of Leadership', repeatable: true, fields: [ { id: 'role', label: 'Role / Position', type: 'text', placeholder: 'e.g., Event Head', max: 100 }, { id: 'organization', label: 'Organization / Club', type: 'text', placeholder: 'e.g., Economics Exhibition...', max: 100 }, { id: 'dates', label: 'Dates', type: 'text', placeholder: 'e.g., 2020', max: 50 }, { id: 'description', label: 'Description', type: 'textarea', placeholder: 'Enter each point on a new line.', max: 500 }, ]},
        { id: 'courses', name: 'Courses & Certifications', repeatable: true, fields: [ { id: 'name', label: 'Course / Certification Name', type: 'text', placeholder: 'e.g., Financial Modeling, CA Monk', max: 100 }, { id: 'description', label: 'Description / Key Learnings', type: 'text', placeholder: 'e.g., Developed proficiency in data visualization...', max: 300 }, ]},
        { id: 'skills', name: 'Skills', repeatable: true, fields: [ { id: 'category', label: 'Skill Category', type: 'text', placeholder: 'e.g., IT Skills, Languages', max: 50 }, { id: 'list', label: 'Skills (comma-separated)', type: 'text', placeholder: 'e.g., MS Excel, Power BI', max: 300 }, ]},
        { id: 'achievements', name: 'Achievements & Awards', fields: [ { id: 'description', label: 'Achievements', type: 'textarea', placeholder: 'List each achievement on a new line.', max: 1000 }, ]},
        { id: 'extracurricular', name: 'Extra-Curricular Activities', fields: [ { id: 'description', label: 'Activities', type: 'textarea', placeholder: 'List each activity on a new line.', max: 1000 }, ]},
        { id: 'hobbies', name: 'Interests & Hobbies', fields: [ { id: 'description', label: 'Hobbies', type: 'textarea', placeholder: 'Describe your hobbies...', max: 500 }, ]},
    ];

    let cvData = {};
    const formEl = document.getElementById('cv-form');

    async function loadTemplates() {
        const modalViewer = document.querySelector('#demo-modal .cv-viewer');
        if (!modalViewer) {
            console.error("Modal CV viewer not found!");
            return;
        }

        try {
            const promises = [];
            for (let i = 1; i <= 9; i++) {
                promises.push(fetch(`cvs/cv-${i}.htmlr`).then(response => {
                    if (!response.ok) throw new Error(`Failed to load cv-${i}.htmlr`);
                    return response.text();
                }));
            }
            
            const templatesHTML = await Promise.all(promises);

            modalViewer.innerHTML = templatesHTML.join('');
            console.log("All CV templates loaded successfully.");

        } catch (error) {
            console.error("Error loading CV templates:", error);
            modalViewer.innerHTML = `<p style="color: red; text-align: center;">Error: Could not load CV templates. Please check the file paths and network connection.</p>`;
        }
    }



    const escapeHTML = str => str ? str.replace(/[&<>'"]/g, tag => ({'&': '&amp;','<': '&lt;','>': '&gt;',"'": '&#39;','"': '&quot;'}[tag] || tag)) : '';
    const textToLi = (text, attrs = '') => (text || '').split('\n').filter(line => line.trim() !== '').map(line => `<li ${attrs}>${escapeHTML(line.trim())}</li>`).join('');
    const sectionRenderers = {
        summary: (data) => ({ title: "CAREER OBJECTIVE", content: escapeHTML(data.text).replace(/\n/g, '<br>') }),
        education: (data) => ({ title: "ACADEMIC QUALIFICATIONS", content: `<table><thead><tr><th>Degree</th><th>Institute</th><th>Year</th><th>Score</th><th>Remarks</th></tr></thead><tbody>${data.map(e => `<tr data-priority="6"><td>${escapeHTML(e.degree)}</td><td>${escapeHTML(e.institute)}</td><td>${escapeHTML(e.year)}</td><td>${escapeHTML(e.score)}</td><td>${escapeHTML(e.remarks)}</td></tr>`).join('')}</tbody></table>` }),
        experience: (data) => ({ title: "WORK EXPERIENCE", content: data.map(e => `<div class="work-item" data-priority="7"><h3><strong>${escapeHTML(e.role)}</strong> at ${escapeHTML(e.company)} (${escapeHTML(e.dates)})</h3><ul>${textToLi(e.description, 'data-priority="7"')}</ul></div>`).join('') }),
        leadership: (data) => ({ title: "POSITIONS OF LEADERSHIP", content: data.map(l => `<div class="leadership-item" data-priority="4"><h3><strong>${escapeHTML(l.role)}</strong>, ${escapeHTML(l.organization)} (${escapeHTML(l.dates)})</h3><ul>${textToLi(l.description, 'data-priority="4"')}</ul></div>`).join('') }),
        courses: (data) => ({ title: "COURSES & CERTIFICATIONS", content: `<div class="courses-grid">${data.map(c => `<div class="course-title" data-priority="3">${escapeHTML(c.name)}</div><div data-priority="3">${escapeHTML(c.description)}</div>`).join('')}</div>` }),
        skills: (data) => ({ title: "ADDITIONAL SKILLS", content: `<div class="skills-grid">${data.map(s => `<div data-priority="5"><strong>${escapeHTML(s.category)}</strong></div><div data-priority="5">${escapeHTML(s.list)}</div>`).join('')}</div>` }),
        achievements: (data) => ({ title: "ACHIEVEMENTS & AWARDS", content: `<ul data-priority="2">${textToLi(data.description)}</ul>` }),
        extracurricular: (data) => ({ title: "EXTRA-CURRICULAR ACTIVITIES", content: `<ul data-priority="2">${textToLi(data.description)}</ul>` }),
        hobbies: (data) => ({ title: "INTERESTS & HOBBIES", content: `<ul data-priority="1">${textToLi(data.description)}</ul>` }),
    };
    const sectionPriority = ['experience', 'education', 'leadership', 'courses', 'skills', 'achievements', 'extracurricular', 'hobbies', 'summary'];

    function hasContent(data) { if (!data) return false; if (Array.isArray(data)) return data.length > 0; return Object.values(data).some(val => val && val.trim() !== ''); }
    function populateTemplate(card) { card.querySelectorAll('[data-cv="name"]').forEach(el => el.textContent = cvData.personal.name || 'Your Name'); card.querySelectorAll('[data-cv="tagline"]').forEach(el => el.textContent = cvData.personal.tagline || ''); const { phone, email, linkedin, location } = cvData.personal; for (let i = 1; i <= 9; i++) { const contactEl = card.querySelector(`[data-cv="contact-info-${i}"]`); if (contactEl) { contactEl.innerHTML = `<span>${escapeHTML(phone)}</span> | <span>${escapeHTML(email)}</span> | <span>${escapeHTML(linkedin)}</span>`; } } const filledSections = sectionPriority.filter(id => hasContent(cvData[id])); const slots = card.querySelectorAll('[data-cv-section-slot]'); let availableContent = [...filledSections]; slots.forEach(slot => { const preferredContentId = slot.dataset.cvSectionSlot; let contentIdToRender = null; const preferredIndex = availableContent.indexOf(preferredContentId); if (preferredIndex > -1) { contentIdToRender = availableContent.splice(preferredIndex, 1)[0]; } else if (availableContent.length > 0) { contentIdToRender = availableContent.shift(); } if (contentIdToRender) { const renderer = sectionRenderers[contentIdToRender]; if (renderer) { const { title, content } = renderer(cvData[contentIdToRender]); const titleEl = slot.querySelector('[data-cv-section-title]'); const contentEl = slot.querySelector('[data-cv-section-content]'); if (titleEl) titleEl.innerHTML = title; if (contentEl) contentEl.innerHTML = content; slot.classList.remove('hidden'); } } else { slot.classList.add('hidden'); } }); }
    function createForm() { formConfig.forEach(section => { const details = document.createElement('details'); details.className = 'form-section'; if (section.compulsory) details.open = true; const summary = document.createElement('summary'); summary.textContent = section.name; details.appendChild(summary); const content = document.createElement('div'); content.className = 'form-section-content'; content.id = `form-section-${section.id}`; details.appendChild(content); if (section.repeatable) { const addButton = document.createElement('button'); addButton.type = 'button'; addButton.className = 'add-item-btn'; addButton.innerHTML = `<i class="fas fa-plus"></i> Add ${section.name}`; addButton.addEventListener('click', () => addRepeatableItem(section.id)); content.appendChild(addButton); } else { section.fields.forEach(field => content.appendChild(createFormGroup(section.id, field))); } formEl.appendChild(details); }); initializeData(); }
    function createFormGroup(sectionId, field, index = null) { const group = document.createElement('div'); group.className = 'form-group'; const label = document.createElement('label'); label.textContent = field.label; group.appendChild(label); const inputId = index !== null ? `${sectionId}-${index}-${field.id}` : `${sectionId}-${field.id}`; let input; if (field.type === 'textarea') { input = document.createElement('textarea'); } else { input = document.createElement('input'); input.type = field.type; } input.id = inputId; input.placeholder = field.placeholder || ''; if (field.required) input.required = true; if (field.max) input.maxLength = field.max; group.appendChild(input); return group; }
    function addRepeatableItem(sectionId, initialData = {}) { const section = formConfig.find(s => s.id === sectionId); if (!section) return; const index = cvData[sectionId].length; cvData[sectionId].push(initialData); const container = document.getElementById(`form-section-${sectionId}`); const itemDiv = document.createElement('div'); itemDiv.className = 'repeatable-item'; itemDiv.dataset.index = index; const removeBtn = document.createElement('button'); removeBtn.type = 'button'; removeBtn.className = 'remove-item-btn'; removeBtn.innerHTML = '<i class="fas fa-times"></i>'; removeBtn.title = 'Remove item'; removeBtn.addEventListener('click', () => removeRepeatableItem(sectionId, index)); itemDiv.appendChild(removeBtn); section.fields.forEach(field => { const formGroup = createFormGroup(sectionId, field, index); itemDiv.appendChild(formGroup); formGroup.querySelector('input, textarea').value = initialData[field.id] || ''; }); container.insertBefore(itemDiv, container.querySelector('.add-item-btn')); }
    function removeRepeatableItem(sectionId, index) { if (!confirm('Are you sure you want to remove this item?')) return; cvData[sectionId].splice(index, 1); rebuildFormAndRender(); }
    function rebuildFormAndRender() { const oldData = JSON.parse(JSON.stringify(cvData)); formEl.innerHTML = ''; createForm(); Object.keys(oldData).forEach(sectionId => { const section = formConfig.find(s => s.id === sectionId); if (!section) return; if (section.repeatable) { oldData[sectionId].forEach(itemData => addRepeatableItem(sectionId, itemData)); } else { section.fields.forEach(field => { const input = document.getElementById(`${sectionId}-${field.id}`); if (input && oldData[sectionId]) input.value = oldData[sectionId][field.id] || ''; }); } }); updateDensityCounter(); updateLivePreview(); }
    function initializeData() { formConfig.forEach(section => { if (section.repeatable) { cvData[section.id] = []; } else { cvData[section.id] = {}; section.fields.forEach(field => cvData[section.id][field.id] = ''); } }); }
    formEl.addEventListener('input', (e) => { const input = e.target; const path = input.id.split('-'); if (path.length === 2) { cvData[path[0]][path[1]] = input.value; } else if (path.length === 3) { cvData[path[0]][path[1]][path[2]] = input.value; } updateDensityCounter(); updateLivePreview(); });
    function updateDensityCounter() { let score = 0; if (hasContent(cvData.personal)) score += 5; if (hasContent(cvData.summary)) score += 10; score += (cvData.experience?.length || 0) * 20; score += (cvData.education?.length || 0) * 10; score += (cvData.leadership?.length || 0) * 8; score += (cvData.skills?.length || 0) * 5; score += (cvData.courses?.length || 0) * 5; if (hasContent(cvData.achievements)) score += 5; if (hasContent(cvData.extracurricular)) score += 4; if (hasContent(cvData.hobbies)) score += 2; const percentage = Math.min(100, (score / 150) * 100); document.getElementById('density-bar').style.width = `${percentage}%`; }
    function manageOverflow(templateEl) { if (!templateEl) return; templateEl.querySelectorAll('[data-priority]').forEach(el => el.style.display = ''); const isOverflowing = templateEl.scrollHeight > templateEl.clientHeight + 2; if (templateEl.closest('.template-card.active')) { document.getElementById('overflow-warning').classList.toggle('active', isOverflowing); } if (isOverflowing) { const removableItems = Array.from(templateEl.querySelectorAll('[data-priority]')).sort((a, b) => (b.dataset.priority - a.dataset.priority) || (b.getBoundingClientRect().top - a.getBoundingClientRect().top)); for (const item of removableItems) { item.style.display = 'none'; if (templateEl.scrollHeight <= templateEl.clientHeight + 2) break; } } }
    const demoModal = document.getElementById('demo-modal');
    const showDemoBtn = document.getElementById('show-demo-btn');
    const closeDemoBtn = document.getElementById('close-demo-btn');
    showDemoBtn.addEventListener('click', () => { document.querySelectorAll('.template-card .cv-template').forEach(populateTemplate); demoModal.classList.add('active'); showCv(currentIndex); });
    closeDemoBtn.addEventListener('click', () => demoModal.classList.remove('active'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') demoModal.classList.remove('active'); });
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const counterDisplay = document.getElementById('cv-counter');
    let currentIndex = 0;
    const A4_WIDTH_PX = 793.7;
    function centerCvScroll() { const container = document.querySelector('.template-card.active .cv-container'); if (container) { const scrollableWidth = container.scrollWidth - container.clientWidth; if (scrollableWidth > 0) { container.scrollLeft = scrollableWidth / 2; } } }
    function computeDesktopScale() { if (window.innerWidth <= 768) return; const container = document.querySelector('.template-card.active .cv-container'); if (!container) return; const scale = Math.min(0.9, (container.clientWidth - 48) / A4_WIDTH_PX); document.documentElement.style.setProperty('--cv-scale', scale.toFixed(3)); }
    function showCv(index) { const templates = document.querySelectorAll('.template-card'); templates.forEach((t, i) => t.classList.toggle('active', i === index)); counterDisplay.textContent = `Template ${index + 1} of ${templates.length}`; currentIndex = index; populateTemplate(templates[index].querySelector('.cv-template')); computeDesktopScale(); setTimeout(() => { centerCvScroll(); manageOverflow(templates[index].querySelector('.cv-template')); }, 50); }
    nextBtn.addEventListener('click', () => { const templates = document.querySelectorAll('.template-card'); showCv((currentIndex + 1) % templates.length) });
    prevBtn.addEventListener('click', () => { const templates = document.querySelectorAll('.template-card'); showCv((currentIndex - 1 + templates.length) % templates.length) });
    document.addEventListener('click', e => {
        if (e.target.matches('.download-btn, .download-btn *')) {
            const btn = e.target.closest('.download-btn');
            const targetId = btn.dataset.target;
            const sourceEl = document.getElementById(targetId);
            const cvName = (cvData.personal.name || 'CV').trim().replace(/[\s,]+/g, '_');
            const opt = { margin: [0, 0, 0, 0], filename: `CV_${cvName}.pdf`, image: { type: 'jpeg', quality: 0.98 }, html2canvas: { scale: 3, useCORS: true, onclone: (clonedDoc) => { const node = clonedDoc.getElementById(targetId); if (!node) return; node.style.height = '297mm'; node.style.overflow = 'hidden'; node.querySelectorAll('[data-priority]').forEach(el => el.style.display = ''); node.style.display = 'block'; node.offsetHeight; if (node.scrollHeight > node.clientHeight + 2) { const removableItems = Array.from(node.querySelectorAll('[data-priority]')).sort((a, b) => (b.dataset.priority - a.dataset.priority) || (b.getBoundingClientRect().top - a.getBoundingClientRect().top)); while (node.scrollHeight > node.clientHeight + 2) { const itemToHide = removableItems.shift(); if (itemToHide) { itemToHide.style.display = 'none'; } else { break; } } } } }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' } };
            html2pdf().from(sourceEl).set(opt).save();
        }
    });
    const livePreviewContainer = document.getElementById('live-preview-container');
    const templateSelector = document.getElementById('template-selector');
    let livePreviewCV = null;
    function updateLivePreview() { const selectedIndex = templateSelector.value; const sourceTemplate = document.querySelector(`#cv-template-${parseInt(selectedIndex) + 1}`); if (!sourceTemplate) { livePreviewContainer.innerHTML = '<p style="text-align: center; color: #999;">Loading preview...</p>'; return; } const newPreview = sourceTemplate.cloneNode(true); newPreview.id = 'live-preview-cv'; livePreviewContainer.innerHTML = ''; const contentWrapper = document.createElement('div'); contentWrapper.className = 'cv-content'; contentWrapper.appendChild(newPreview); livePreviewContainer.appendChild(contentWrapper); livePreviewCV = newPreview; populateTemplate(livePreviewCV); manageOverflow(livePreviewCV); computeLivePreviewScale(); }
    function computeLivePreviewScale() { if (!livePreviewContainer) return; const scale = Math.min(0.9, (livePreviewContainer.clientWidth - 48) / A4_WIDTH_PX); document.documentElement.style.setProperty('--live-cv-scale', scale.toFixed(3)); }
    templateSelector.addEventListener('change', updateLivePreview);
    window.addEventListener('resize', () => { if (demoModal.classList.contains('active')) { computeDesktopScale(); centerCvScroll(); } computeLivePreviewScale(); });
    window.rebuildFormAndRender = rebuildFormAndRender; window.cvData = cvData;


    async function initializeApp() {
        await loadTemplates();
        
        createForm();
        updateDensityCounter();
        updateLivePreview();
    }

    initializeApp();
});