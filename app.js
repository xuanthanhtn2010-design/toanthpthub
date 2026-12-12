window.App = (function () {
  var ROUTES = {
    catalog: function (root) { window.CatalogView.render(root); },
    practice: function (root) { window.PracticeView.render(root); },
    exams: function (root) { window.ExamsView.render(root); },
    ai: function (root) { window.AiView.render(root); },
    forum: function (root) { window.ForumView.render(root); },
    account: function (root) { window.AccountView.render(root); }
  };

  function getCurrentRoute() {
    var hash = (window.location.hash || '#catalog').replace(/^#/, '').split('/')[0];
    return ROUTES[hash] ? hash : 'catalog';
  }

  function renderCurrentRoute() {
    var route = getCurrentRoute();
    var root = document.getElementById('appRoot');
    if (!root) return;

    if (route !== 'exams' && window.ExamsView && typeof window.ExamsView.stopTimer === 'function') {
      window.ExamsView.stopTimer();
    }

    document.querySelectorAll('.nav-link').forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-route') === route);
    });

    ROUTES[route](root);
    syncTopbarUser();

    var nav = document.getElementById('mainNav');
    var toggle = document.getElementById('navToggle');
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
  }

  function syncTopbarUser() {
    var user = window.Store.getState().user;
    var avatarEl = document.getElementById('topbarAvatar');
    var nameEl = document.getElementById('topbarUserName');
    if (!avatarEl || !nameEl) return;

    if (!user) {
      avatarEl.textContent = '?';
      nameEl.textContent = 'Đăng nhập';
    } else {
      if (user.avatarUrl) {
        avatarEl.innerHTML = '<img src="' + window.UI.escapeHtml(user.avatarUrl) + '" alt="Avatar">';
      } else {
        avatarEl.textContent = (user.name || 'U').trim().charAt(0).toUpperCase();
      }
      nameEl.textContent = user.name || user.email;
    }
  }

  function openAiSettingsModal() {
    var settings = window.Store.getState().settings || {};
    var bodyHtml =
      '<div class="form-group">' +
      '  <label for="modalGeminiKey">Gemini API Key (lưu cục bộ trên trình duyệt)</label>' +
      '  <input type="password" id="modalGeminiKey" class="input" placeholder="AIza..." value="' + window.UI.escapeHtml(settings.geminiApiKey || '') + '">' +
      '  <div style="font-size:12px; color:var(--text-muted); margin-top:4px;">Nếu để trống, Trợ lý AI sẽ hoạt động ở Chế độ Dự phòng Nội bộ dựa trên tài liệu và thống kê lỗi sai hiện có.</div>' +
      '</div>' +
      '<div class="form-group">' +
      '  <label for="modalGeminiModel">Model Gemini sử dụng</label>' +
      '  <select id="modalGeminiModel" class="select">' +
      '    <option value="gemini-3.5-flash-lite"' + (settings.geminiModel === 'gemini-3.5-flash-lite' || !settings.geminiModel ? ' selected' : '') + '>gemini-3.5-flash-lite (Mặc định - Nâng cấp mới nhất)</option>' +
      '    <option value="gemini-2.5-flash"' + (settings.geminiModel === 'gemini-2.5-flash' ? ' selected' : '') + '>gemini-2.5-flash</option>' +
      '  </select>' +
      '</div>';

    window.UI.openModal({
      title: 'Cài đặt Trợ lý AI Gemini',
      bodyHtml: bodyHtml,
      buttons: [
        { label: 'Hủy', className: 'btn btn-outline', onClick: window.UI.closeModal },
        {
          label: 'Lưu cài đặt',
          className: 'btn btn-primary',
          onClick: function () {
            var key = document.getElementById('modalGeminiKey').value.trim();
            var model = document.getElementById('modalGeminiModel').value;
            window.Store.updateSettings({ geminiApiKey: key, geminiModel: model });
            window.UI.closeModal();
            window.UI.toast('Đã lưu cài đặt Gemini AI.', 'success');
            if (getCurrentRoute() === 'ai') renderCurrentRoute();
          }
        }
      ]
    });
  }

  function init() {
    window.addEventListener('hashchange', renderCurrentRoute);

    var navToggle = document.getElementById('navToggle');
    var mainNav = document.getElementById('mainNav');
    if (navToggle && mainNav) {
      navToggle.addEventListener('click', function () {
        var open = mainNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    var modalClose = document.getElementById('globalModalClose');
    var modalBackdrop = document.getElementById('globalModalBackdrop');
    if (modalClose) modalClose.addEventListener('click', window.UI.closeModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', function (e) {
        if (e.target === modalBackdrop) window.UI.closeModal();
      });
    }

    var aiBtn = document.getElementById('openAiSettingsBtn');
    if (aiBtn) aiBtn.addEventListener('click', openAiSettingsModal);

    var resetBtn = document.getElementById('resetDemoDataBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        window.Store.resetDemo();
        window.UI.toast('Đã khôi phục toàn bộ dữ liệu mẫu.', 'success');
        renderCurrentRoute();
      });
    }

    renderCurrentRoute();
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    syncTopbarUser: syncTopbarUser,
    openAiSettingsModal: openAiSettingsModal,
    renderCurrentRoute: renderCurrentRoute
  };
})();
