/**
 * 승강기 AI 판단 보조 시스템 - 메인 애플리케이션
 * 
 * 핵심 기능:
 * 1. 시나리오 매핑 (텍스트/이미지 입력 기반)
 * 2. JSON 응답 렌더링
 * 3. CTA 버튼 → 모달 팝업
 * 4. 100% 재현 가능한 데모 동작
 */

class ElevatorAIDemo {
  constructor() {
    // DOM Elements
    this.chatContainer = document.getElementById('chatContainer');
    this.welcomeSection = document.getElementById('welcomeSection');
    this.messagesArea = document.getElementById('messagesArea');
    this.userInput = document.getElementById('userInput');
    this.sendBtn = document.getElementById('sendBtn');
    this.attachBtn = document.getElementById('attachBtn');
    this.uploadDropdown = document.getElementById('uploadDropdown');
    this.modalOverlay = document.getElementById('modalOverlay');
    this.modal = document.getElementById('modal');
    this.modalTitle = document.getElementById('modalTitle');
    this.modalBody = document.getElementById('modalBody');
    this.modalClose = document.getElementById('modalClose');
    this.modalConfirm = document.getElementById('modalConfirm');
    this.toast = document.getElementById('toast');
    this.toastMessage = document.getElementById('toastMessage');

    // State
    this.isDropdownOpen = false;
    this.conversationStarted = false;

    // Reset buttons
    this.logoBtn = document.getElementById('logoBtn');
    this.resetBtn = document.getElementById('resetBtn');

    // File inputs for real image upload
    this.numberPlateFileInput = document.getElementById('numberPlateFileInput');
    this.controlPanelFileInput = document.getElementById('controlPanelFileInput');

    // Initialize
    this.init();
  }

  init() {
    this.bindEvents();
    console.log('[App] Elevator AI Demo initialized');
  }

  bindEvents() {
    // Send message
    this.sendBtn.addEventListener('click', () => this.handleSendMessage());
    this.userInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.handleSendMessage();
      }
    });

    // Welcome section image upload buttons - trigger file input
    document.getElementById('uploadNumberPlate').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('[App] Number plate upload button clicked');
      this.numberPlateFileInput.click();
    });
    document.getElementById('uploadControlPanel').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('[App] Control panel upload button clicked');
      this.controlPanelFileInput.click();
    });

    // File input change handlers
    this.numberPlateFileInput.addEventListener('change', (e) => {
      console.log('[App] Number plate file selected:', e.target.files);
      this.handleFileSelected(e, 'NUMBER_PLATE');
    });
    this.controlPanelFileInput.addEventListener('change', (e) => {
      console.log('[App] Control panel file selected:', e.target.files);
      this.handleFileSelected(e, 'CONTROL_PANEL');
    });

    // Reset / Home buttons
    this.logoBtn.addEventListener('click', () => this.resetConversation());
    this.resetBtn.addEventListener('click', () => this.resetConversation());

    // Attach button dropdown
    this.attachBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleDropdown();
    });

    // Dropdown items - trigger file input
    document.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', () => {
        const type = item.dataset.type;
        if (type === 'NUMBER_PLATE') {
          this.numberPlateFileInput.click();
        } else if (type === 'CONTROL_PANEL') {
          this.controlPanelFileInput.click();
        }
        this.closeDropdown();
      });
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
      if (!this.uploadDropdown.contains(e.target) && e.target !== this.attachBtn) {
        this.closeDropdown();
      }
    });

    // Modal close
    this.modalClose.addEventListener('click', () => this.closeModal());
    this.modalConfirm.addEventListener('click', () => this.closeModal());
    this.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.modalOverlay) {
        this.closeModal();
      }
    });

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
        this.closeDropdown();
      }
    });
  }

  // ========================================
  // Input Handling
  // ========================================

  handleSendMessage() {
    const text = this.userInput.value.trim();
    if (!text) return;

    this.userInput.value = '';
    this.processTextInput(text);
  }

  processTextInput(text) {
    this.startConversation();
    this.addUserMessage(text);
    
    // Route to scenario
    const scenarioId = scenarioRouter.routeByText(text);
    const scenario = scenarioRouter.getScenario(scenarioId);
    
    console.log(`[App] Text input routed to: ${scenarioId}`);
    
    // Simulate AI thinking
    this.showTypingIndicator();
    
    setTimeout(() => {
      this.removeTypingIndicator();
      this.addAIMessage(scenario);
      this.scrollToBottom();
    }, 800 + Math.random() * 500);
  }

  handleFileSelected(event, imageType) {
    console.log('[App] handleFileSelected called, imageType:', imageType);
    const file = event.target.files[0];
    if (!file) {
      console.log('[App] No file selected');
      return;
    }
    
    console.log('[App] File selected:', file.name, file.type, file.size);
    
    // Reset file input for re-upload
    event.target.value = '';
    
    // Read and display the actual image
    const reader = new FileReader();
    reader.onload = (e) => {
      console.log('[App] FileReader loaded');
      const imageDataUrl = e.target.result;
      this.processImageUpload(imageType, imageDataUrl, file.name);
    };
    reader.onerror = (e) => {
      console.error('[App] FileReader error:', e);
    };
    reader.readAsDataURL(file);
  }

  processImageUpload(imageType, imageDataUrl, fileName) {
    this.startConversation();
    
    // Add user message with actual image preview
    const imageLabel = imageType === 'NUMBER_PLATE' ? '번호판 이미지' : '제어반 이미지';
    const imageIcon = imageType === 'NUMBER_PLATE' ? 'fa-id-card' : 'fa-server';
    
    this.addUserImageMessageWithPreview(imageDataUrl, imageLabel, imageIcon, fileName);
    
    // Route to scenario
    const scenarioId = scenarioRouter.routeByImage(imageType);
    const scenario = scenarioRouter.getScenario(scenarioId);
    
    console.log(`[App] Image input routed to: ${scenarioId}`);
    
    // Simulate AI processing
    this.showTypingIndicator();
    
    setTimeout(() => {
      this.removeTypingIndicator();
      this.addAIMessage(scenario);
      this.scrollToBottom();
    }, 1500 + Math.random() * 500);
  }

  // Legacy method for placeholder images (kept for compatibility)
  handleImageUpload(imageType) {
    this.startConversation();
    
    // Add user message with image preview
    const imageLabel = imageType === 'NUMBER_PLATE' ? '번호판 이미지' : '제어반 이미지';
    const imageIcon = imageType === 'NUMBER_PLATE' ? 'fa-id-card' : 'fa-server';
    
    this.addUserImageMessage(imageType, imageLabel, imageIcon);
    
    // Route to scenario
    const scenarioId = scenarioRouter.routeByImage(imageType);
    const scenario = scenarioRouter.getScenario(scenarioId);
    
    console.log(`[App] Image input routed to: ${scenarioId}`);
    
    // Simulate AI processing
    this.showTypingIndicator();
    
    setTimeout(() => {
      this.removeTypingIndicator();
      this.addAIMessage(scenario);
      this.scrollToBottom();
    }, 1200 + Math.random() * 500);
  }

  // ========================================
  // Conversation Management
  // ========================================

  startConversation() {
    if (!this.conversationStarted) {
      this.conversationStarted = true;
      this.welcomeSection.style.display = 'none';
      this.messagesArea.classList.add('active');
    }
  }

  resetConversation() {
    // Clear all messages
    this.messagesArea.innerHTML = '';
    
    // Reset state
    this.conversationStarted = false;
    
    // Show welcome section
    this.welcomeSection.style.display = 'block';
    this.messagesArea.classList.remove('active');
    
    // Clear input
    this.userInput.value = '';
    
    // Close any open modals/dropdowns
    this.closeModal();
    this.closeDropdown();
    
    // Scroll to top
    this.chatContainer.scrollTop = 0;
    
    console.log('[App] Conversation reset');
  }

  // ========================================
  // Message Rendering
  // ========================================

  addUserMessage(text) {
    const messageEl = document.createElement('div');
    messageEl.className = 'message user';
    messageEl.innerHTML = `
      <div class="message-content">
        <div class="message-bubble">${this.escapeHtml(text)}</div>
      </div>
      <div class="message-avatar">
        <i class="fas fa-user"></i>
      </div>
    `;
    this.messagesArea.appendChild(messageEl);
    this.scrollToBottom();
  }

  addUserImageMessage(imageType, label, icon) {
    const messageEl = document.createElement('div');
    messageEl.className = 'message user';
    
    // Demo placeholder image
    const placeholderSvg = imageType === 'NUMBER_PLATE' 
      ? this.createPlaceholderSvg('번호판', '#3b82f6')
      : this.createPlaceholderSvg('제어반', '#8b5cf6');
    
    messageEl.innerHTML = `
      <div class="message-content">
        <div class="image-preview">
          ${placeholderSvg}
          <div class="image-label">
            <i class="fas ${icon}"></i>
            <span>${label}</span>
          </div>
        </div>
      </div>
      <div class="message-avatar">
        <i class="fas fa-user"></i>
      </div>
    `;
    this.messagesArea.appendChild(messageEl);
    this.scrollToBottom();
  }

  createPlaceholderSvg(text, color) {
    return `
      <svg width="200" height="140" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="140" fill="${color}15"/>
        <rect x="1" y="1" width="198" height="138" stroke="${color}" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
        <text x="100" y="65" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="14" fill="${color}" font-weight="500">${text}</text>
        <text x="100" y="85" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="11" fill="${color}99">데모 이미지</text>
      </svg>
    `;
  }

  addUserImageMessageWithPreview(imageDataUrl, label, icon, fileName) {
    const messageEl = document.createElement('div');
    messageEl.className = 'message user';
    
    messageEl.innerHTML = `
      <div class="message-content">
        <div class="image-preview real-image">
          <img src="${imageDataUrl}" alt="${label}">
          <div class="image-label">
            <i class="fas ${icon}"></i>
            <span>${label}</span>
          </div>
        </div>
      </div>
      <div class="message-avatar">
        <i class="fas fa-user"></i>
      </div>
    `;
    this.messagesArea.appendChild(messageEl);
    this.scrollToBottom();
  }

  addAIMessage(scenario) {
    const messageEl = document.createElement('div');
    messageEl.className = 'message ai';
    
    const response = scenario.response;
    const role = scenario.role;
    
    messageEl.innerHTML = `
      <div class="message-avatar">
        <i class="fas fa-robot"></i>
      </div>
      <div class="message-content">
        <div class="message-bubble">
          ${this.renderRoleBadge(role)}
          ${this.renderJudgementSummary(response.judgementSummary)}
          ${this.renderInfoSections(response.infoSections)}
          ${this.renderReasoning(response.reasoning)}
          ${this.renderUncertainty(response.uncertainty)}
          ${this.renderConditions(response.conditions)}
          ${this.renderResponsibilityBoundary(response.responsibilityBoundary)}
          ${this.renderActions(response.actions)}
        </div>
      </div>
    `;
    
    this.messagesArea.appendChild(messageEl);
    
    // Bind action buttons
    this.bindActionButtons(messageEl);
    
    // 긴 콘텐츠 렌더링 후 스크롤
    this.scrollToBottom();
  }

  // ========================================
  // Response Component Rendering
  // ========================================

  renderRoleBadge(role) {
    const roleLabels = {
      MANAGER: { label: '관리주체', icon: 'fa-building' },
      SELF_CHECK: { label: '자체점검', icon: 'fa-clipboard-check' },
      INSPECTOR: { label: '검사자', icon: 'fa-user-shield' },
      SYSTEM: { label: '시스템', icon: 'fa-cog' }
    };
    
    const roleInfo = roleLabels[role] || roleLabels.SYSTEM;
    
    return `
      <span class="response-role ${role}">
        <i class="fas ${roleInfo.icon}"></i>
        ${roleInfo.label}
      </span>
    `;
  }

  renderJudgementSummary(summary) {
    if (!summary) return '';
    return `
      <div class="judgement-summary">
        <h3><i class="fas fa-gavel"></i>${this.escapeHtml(summary)}</h3>
      </div>
    `;
  }

  renderInfoSections(infoSections) {
    if (!infoSections || infoSections.length === 0) return '';
    
    return infoSections.map(section => `
      <div class="response-section info-section">
        <div class="section-title">
          <i class="fas ${section.icon}"></i>${this.escapeHtml(section.title)}
        </div>
        <div class="info-card">
          <div class="info-items">
            ${section.items.map(item => `
              <div class="info-item">
                <span class="info-label">${this.escapeHtml(item.label)}</span>
                <span class="info-value ${item.highlight ? 'highlight-' + item.highlight : ''}">${this.escapeHtml(item.value)}</span>
              </div>
            `).join('')}
          </div>
          ${section.note ? `<div class="info-note"><i class="fas fa-info-circle"></i>${this.escapeHtml(section.note)}</div>` : ''}
        </div>
      </div>
    `).join('');
  }

  renderReasoning(reasoning) {
    if (!reasoning || reasoning.length === 0) return '';
    return `
      <div class="response-section">
        <div class="section-title"><i class="fas fa-list-ul"></i>판단 근거</div>
        <ul class="reasoning-list">
          ${reasoning.map(r => `<li>${this.escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  renderUncertainty(uncertainty) {
    if (!uncertainty) return '';
    return `
      <div class="response-section">
        <div class="uncertainty-box">
          <i class="fas fa-exclamation-circle"></i>
          <p>${this.escapeHtml(uncertainty)}</p>
        </div>
      </div>
    `;
  }

  renderConditions(conditions) {
    if (!conditions || conditions.length === 0) return '';
    return `
      <div class="response-section">
        <div class="section-title"><i class="fas fa-code-branch"></i>조건부 판단</div>
        <div class="conditions-list">
          ${conditions.map(c => `
            <div class="condition-item">
              <div class="condition-if">
                <strong>IF</strong>
                <span>${this.escapeHtml(c.if)}</span>
              </div>
              <div class="condition-then">
                <strong>THEN</strong>
                <span>${this.escapeHtml(c.then)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderResponsibilityBoundary(boundary) {
    if (!boundary) return '';
    return `
      <div class="response-section">
        <div class="section-title"><i class="fas fa-shield-alt"></i>책임 경계</div>
        <div class="responsibility-box">
          <i class="fas fa-info-circle"></i>
          <p>${this.escapeHtml(boundary)}</p>
        </div>
      </div>
    `;
  }

  renderActions(actions) {
    if (!actions || actions.length === 0) return '';
    return `
      <div class="actions-section">
        <div class="actions-grid">
          ${actions.map(a => `
            <button class="action-btn-cta" data-action-id="${a.actionId}">
              <i class="fas fa-arrow-right"></i>
              ${this.escapeHtml(a.label)}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ========================================
  // Action Button Handling
  // ========================================

  bindActionButtons(container) {
    container.querySelectorAll('.action-btn-cta').forEach(btn => {
      btn.addEventListener('click', () => {
        const actionId = btn.dataset.actionId;
        this.handleActionClick(actionId);
      });
    });
  }

  handleActionClick(actionId) {
    const popupData = getPopupData(actionId);
    if (!popupData) {
      console.error(`[App] Popup data not found for: ${actionId}`);
      return;
    }
    
    console.log(`[App] Opening modal for: ${actionId}`);
    this.openModal(popupData);
  }

  // ========================================
  // Modal Management
  // ========================================

  openModal(popupData) {
    this.modalTitle.textContent = popupData.title;
    this.modalBody.innerHTML = this.renderModalBody(popupData.body);
    this.modalOverlay.classList.add('active');
    
    // Handle modal size
    if (popupData.size === 'lg') {
      this.modal.classList.add('modal-lg');
    } else {
      this.modal.classList.remove('modal-lg');
    }
    
    // Store popup data for toast handling
    this.currentPopupData = popupData;
    
    // Bind sample buttons if any
    this.bindModalSampleButtons();
  }

  closeModal() {
    this.modalOverlay.classList.remove('active');
    this.modal.classList.remove('modal-lg');
    
    // Show toast if configured
    if (this.currentPopupData && this.currentPopupData.showToast) {
      this.showToast(this.currentPopupData.toastMessage || '완료되었습니다.');
    }
    
    this.currentPopupData = null;
  }

  renderModalBody(body) {
    if (!body || !body.sections) return '';
    
    return body.sections.map(section => {
      switch (section.type) {
        case 'PARAGRAPH':
          return `<p class="modal-paragraph">${this.escapeHtml(section.text)}</p>`;
          
        case 'BULLETS':
          return `
            <ul class="modal-bullets">
              ${section.items.map(item => `<li>${this.escapeHtml(item)}</li>`).join('')}
            </ul>
          `;
          
        case 'NUMBERED':
          return `
            <ol class="modal-numbered">
              ${section.items.map(item => `<li>${this.escapeHtml(item)}</li>`).join('')}
            </ol>
          `;
          
        case 'CALLOUT':
          return `
            <div class="modal-callout ${section.tone}">
              <i class="fas ${this.getCalloutIcon(section.tone)}"></i>
              <p>${this.escapeHtml(section.text)}</p>
            </div>
          `;
          
        case 'CHECKLIST':
          return `
            <ul class="modal-checklist">
              ${section.items.map(item => `
                <li>
                  <input type="checkbox" id="check-${Math.random().toString(36).substr(2, 9)}">
                  <span>${this.escapeHtml(item.label)}</span>
                  <span class="severity-badge ${item.severityHint}">${item.severityHint}</span>
                </li>
              `).join('')}
            </ul>
          `;
          
        case 'TABLE':
          return `
            <table class="modal-table">
              <thead>
                <tr>
                  ${section.columns.map(col => `<th>${this.escapeHtml(col)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${section.rows.map(row => `
                  <tr>
                    ${row.map(cell => `<td>${this.escapeHtml(cell)}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `;
          
        case 'SAMPLE_BUTTONS':
          return `
            <div class="modal-sample-buttons">
              ${section.items.map(item => `
                <button class="modal-sample-btn" data-query="${this.escapeHtml(item.label)}">
                  <i class="fas fa-comment-dots"></i>
                  ${this.escapeHtml(item.label)}
                </button>
              `).join('')}
            </div>
          `;

        case 'IMAGE':
          return `
            <div class="modal-image-container">
              <img src="${section.src}" alt="${this.escapeHtml(section.alt || '')}" class="modal-image" onclick="window.open('${section.src}', '_blank')">
              ${section.caption ? `<p class="modal-image-caption">${this.escapeHtml(section.caption)}</p>` : ''}
            </div>
          `;
          
        default:
          return '';
      }
    }).join('');
  }

  getCalloutIcon(tone) {
    const icons = {
      INFO: 'fa-info-circle',
      WARNING: 'fa-exclamation-triangle',
      SUCCESS: 'fa-check-circle',
      DANGER: 'fa-times-circle'
    };
    return icons[tone] || icons.INFO;
  }

  bindModalSampleButtons() {
    this.modalBody.querySelectorAll('.modal-sample-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const query = btn.dataset.query;
        this.closeModal();
        setTimeout(() => {
          this.processTextInput(query);
        }, 300);
      });
    });
  }

  // ========================================
  // Toast Notification
  // ========================================

  showToast(message) {
    this.toastMessage.textContent = message;
    this.toast.classList.add('active');
    
    setTimeout(() => {
      this.toast.classList.remove('active');
    }, 3000);
  }

  // ========================================
  // Dropdown Management
  // ========================================

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
    
    if (this.isDropdownOpen) {
      // Position dropdown above the attach button
      const rect = this.attachBtn.getBoundingClientRect();
      this.uploadDropdown.style.bottom = (window.innerHeight - rect.top + 10) + 'px';
      this.uploadDropdown.style.left = rect.left + 'px';
      this.uploadDropdown.classList.add('active');
    } else {
      this.uploadDropdown.classList.remove('active');
    }
  }

  closeDropdown() {
    this.isDropdownOpen = false;
    this.uploadDropdown.classList.remove('active');
  }

  // ========================================
  // Typing Indicator
  // ========================================

  showTypingIndicator() {
    const typingEl = document.createElement('div');
    typingEl.className = 'message ai typing-message';
    typingEl.innerHTML = `
      <div class="message-avatar">
        <i class="fas fa-robot"></i>
      </div>
      <div class="message-content">
        <div class="message-bubble">
          <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    `;
    this.messagesArea.appendChild(typingEl);
    this.scrollToBottom();
  }

  removeTypingIndicator() {
    const typingEl = this.messagesArea.querySelector('.typing-message');
    if (typingEl) {
      typingEl.remove();
    }
  }

  // ========================================
  // Utilities
  // ========================================

  scrollToBottom() {
    // 즉시 스크롤
    this.chatContainer.scrollTop = this.chatContainer.scrollHeight;
    
    // 렌더링 완료 후 다시 스크롤 (긴 콘텐츠 대응)
    requestAnimationFrame(() => {
      this.chatContainer.scrollTop = this.chatContainer.scrollHeight;
    });
    
    // 이미지 로딩 등 비동기 콘텐츠 대응
    setTimeout(() => {
      this.chatContainer.scrollTop = this.chatContainer.scrollHeight;
    }, 100);
  }

  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new ElevatorAIDemo();
});
