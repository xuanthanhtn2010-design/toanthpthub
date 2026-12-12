window.UI = (function () {
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMarkdown(text) {
    if (!text) return '';
    // Preserve LaTeX segments ($...$ and $$...$$) before escaping/formatting markdown
    var mathTokens = [];
    var protectedText = String(text).replace(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g, function (match) {
      var token = '@@MATH_' + mathTokens.length + '@@';
      mathTokens.push(match);
      return token;
    });

    var escaped = escapeHtml(protectedText);

    // Inline code
    escaped = escaped.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    // Bold **...**
    escaped = escaped.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    // Italic *...*
    escaped = escaped.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

    // Simple bullet lines and paragraphs
    var lines = escaped.split(/\r?\n/);
    var out = [];
    var inList = false;
    lines.forEach(function (line) {
      var trimmed = line.trim();
      if (/^[-*]\s+/.test(trimmed)) {
        if (!inList) {
          out.push('<ul>');
          inList = true;
        }
        out.push('<li>' + trimmed.replace(/^[-*]\s+/, '') + '</li>');
      } else {
        if (inList) {
          out.push('</ul>');
          inList = false;
        }
        if (trimmed === '') {
          out.push('<br>');
        } else {
          out.push('<p style="margin: 0 0 8px;">' + line + '</p>');
        }
      }
    });
    if (inList) out.push('</ul>');

    var html = out.join('');
    html = html.replace(/@@MATH_(\d+)@@/g, function (_, idx) {
      return escapeHtml(mathTokens[Number(idx)] || '');
    });
    return html;
  }

  function renderMath(rootElement) {
    var target = rootElement || document.body;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(target, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          throwOnError: false
        });
      } catch (err) {
        console.warn('KaTeX render warning:', err);
      }
    }
  }

  function openModal(options) {
    var backdrop = document.getElementById('globalModalBackdrop');
    var titleEl = document.getElementById('globalModalTitle');
    var bodyEl = document.getElementById('globalModalBody');
    var footerEl = document.getElementById('globalModalFooter');
    if (!backdrop) return;

    titleEl.textContent = options.title || 'Thông báo';
    if (typeof options.bodyHtml === 'string') {
      bodyEl.innerHTML = options.bodyHtml;
    } else {
      bodyEl.textContent = options.bodyText || '';
    }

    footerEl.innerHTML = '';
    var buttons = options.buttons || [
      { label: 'Đóng', className: 'btn btn-outline', onClick: closeModal }
    ];
    buttons.forEach(function (b) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = b.className || 'btn btn-primary';
      btn.textContent = b.label;
      btn.addEventListener('click', function () {
        if (typeof b.onClick === 'function') b.onClick();
        else closeModal();
      });
      footerEl.appendChild(btn);
    });

    backdrop.hidden = false;
    renderMath(bodyEl);
  }

  function closeModal() {
    var backdrop = document.getElementById('globalModalBackdrop');
    if (backdrop) backdrop.hidden = true;
  }

  function toast(message, type) {
    var container = document.getElementById('toastContainer');
    if (!container) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3200);
  }

  return {
    escapeHtml: escapeHtml,
    formatMarkdown: formatMarkdown,
    renderMath: renderMath,
    openModal: openModal,
    closeModal: closeModal,
    toast: toast
  };
})();
