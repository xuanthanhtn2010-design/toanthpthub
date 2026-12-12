window.AiView = (function () {
  var selectedDocIds = [];
  var isSending = false;

  function render(root) {
    var state = window.Store.getState();
    var docs = state.documents || [];
    var results = state.examResults || [];
    var errorStats = window.GeminiService.computeErrorStats(results, state.exams);
    var hasKey = !!(state.settings && state.settings.geminiApiKey && state.settings.geminiApiKey.trim());
    var modelName = (state.settings && state.settings.geminiModel) || 'gemini-3.5-flash-lite';

    var html = [];
    html.push('<div class="page-header">');
    html.push('  <div>');
    html.push('    <h1>Trợ lý AI Gemini & Thống kê Lỗi sai</h1>');
    html.push('    <p>Hỏi đáp toán học dựa trên tài liệu giáo viên tải lên, hướng dẫn cách ôn tập và phân tích tỷ lệ lỗi sai qua các bài thi thử.</p>');
    html.push('  </div>');
    html.push('  <button type="button" class="btn btn-outline-light btn-sm" id="aiViewConfigBtn">⚙ ' + (hasKey ? 'Đã kết nối ' + window.UI.escapeHtml(modelName) : 'Chế độ Dự phòng Nội bộ') + '</button>');
    html.push('</div>');

    html.push('<div class="ai-layout">');
    // Left column: Document context & Exam error statistics
    html.push('  <div style="display:flex; flex-direction:column; gap:18px;">');
    html.push('    <div class="card">');
    html.push('      <h3 style="margin-top:0; color:var(--navy); font-size:16px;">Tài liệu làm ngữ cảnh cho AI (' + docs.length + ')</h3>');
    html.push('      <div style="max-height:220px; overflow-y:auto; display:grid; gap:8px;">');
    docs.forEach(function (doc) {
      var checked = selectedDocIds.indexOf(doc.id) !== -1;
      html.push('        <label style="display:flex; align-items:flex-start; gap:8px; font-size:13px; cursor:pointer;">');
      html.push('          <input type="checkbox" data-ai-doc="' + doc.id + '"' + (checked ? ' checked' : '') + '>');
      html.push('          <span><strong>' + window.UI.escapeHtml(doc.title) + '</strong><br><span style="color:var(--text-muted);">' + window.UI.escapeHtml(doc.ext) + ' · ' + window.UI.escapeHtml(doc.sizeText) + '</span></span>');
      html.push('        </label>');
    });
    html.push('      </div>');
    html.push('    </div>');

    html.push('    <div class="card">');
    html.push('      <h3 style="margin-top:0; color:var(--navy); font-size:16px;">Thống kê Lỗi sai Thi thử</h3>');
    if (results.length === 0) {
      html.push('      <p style="font-size:13px; color:var(--text-muted); margin-bottom:0;">Chưa có dữ liệu thi thử. Hãy hoàn thành ít nhất 1 đề ở mục <strong>Thi thử & Chấm điểm</strong> để xem biểu đồ tỷ lệ sai theo chuyên đề.</p>');
    } else {
      var latest = results[0];
      html.push('      <div class="card-muted" style="margin-bottom:12px; font-size:13px;">');
      html.push('        Đã nộp <strong>' + results.length + ' đề</strong> · Điểm gần nhất: <strong>' + latest.score.toFixed(2) + ' / 10</strong>');
      html.push('      </div>');
      html.push('      <div style="display:grid; gap:10px;">');
      errorStats.forEach(function (st) {
        html.push('        <div>');
        html.push('          <div style="display:flex; justify-content:space-between; font-size:13px;">');
        html.push('            <span>' + window.UI.escapeHtml(st.topicName) + '</span>');
        html.push('            <strong>' + st.errorRate + '% (' + st.wrongOrBlank + '/' + st.total + ')</strong>');
        html.push('          </div>');
        html.push('          <div class="stat-bar-track"><div class="stat-bar-fill" style="width:' + st.errorRate + '%; background:' + (st.errorRate >= 50 ? 'var(--danger)' : 'var(--steel)') + ';"></div></div>');
        html.push('        </div>');
      });
      html.push('      </div>');
    }
    html.push('    </div>');
    html.push('  </div>');

    // Right column: Chat window
    html.push('  <div class="card chat-window">');
    html.push('    <div class="chat-header">');
    html.push('      <div><strong style="color:var(--navy);">Hội thoại với Gemini AI</strong><div style="font-size:12px; color:var(--text-muted);">' + (hasKey ? 'Model đang chọn: ' + window.UI.escapeHtml(modelName) : 'Đang dùng Chế độ Dự phòng Nội bộ (nhập API Key để dùng Gemini trực tiếp)') + '</div></div>');
    html.push('      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">');
    html.push('        <select id="aiInlineModelSelect" class="select" style="width:auto; padding:5px 10px; font-size:12.5px;" title="Chọn model Gemini">');
    html.push('          <option value="gemini-3.5-flash-lite"' + (modelName === 'gemini-3.5-flash-lite' ? ' selected' : '') + '>gemini-3.5-flash-lite (Mặc định)</option>');
    html.push('          <option value="gemini-2.5-flash"' + (modelName === 'gemini-2.5-flash' ? ' selected' : '') + '>gemini-2.5-flash</option>');
    html.push('        </select>');
    html.push('        <button type="button" class="btn btn-outline btn-sm" id="clearAiChatBtn">Xóa lịch sử chat</button>');
    html.push('      </div>');
    html.push('    </div>');

    html.push('    <div class="chat-messages" id="aiChatMessages">');
    (state.aiMessages || []).forEach(function (msg) {
      var cls = msg.role === 'user' ? 'user' : 'assistant';
      html.push('      <div class="chat-bubble ' + cls + '">');
      html.push(msg.role === 'user' ? window.UI.escapeHtml(msg.content) : window.UI.formatMarkdown(msg.content));
      html.push('      </div>');
    });
    if (isSending) {
      html.push('      <div class="chat-bubble assistant"><em>Đang suy nghĩ và phân tích...</em></div>');
    }
    html.push('    </div>');

    html.push('    <div class="chat-chips">');
    html.push('      <button type="button" class="chip-btn" data-ai-chip="Phân tích lỗi sai thi thử và gợi ý các chuyên đề cần ôn tập">Phân tích lỗi sai thi thử</button>');
    html.push('      <button type="button" class="chip-btn" data-ai-chip="Hướng dẫn cách sử dụng hiệu quả các tài liệu tôi đã chọn">Hướng dẫn sử dụng tài liệu</button>');
    html.push('      <button type="button" class="chip-btn" data-ai-chip="Tổng hợp công thức trọng tâm phần Hàm số và Tích phân">Tổng hợp kiến thức ôn tập</button>');
    html.push('    </div>');

    html.push('    <form class="chat-input-bar" id="aiChatForm">');
    html.push('      <input type="text" class="input" id="aiPromptInput" placeholder="Nhập câu hỏi Toán học hoặc yêu cầu tóm tắt tài liệu..." required>');
    html.push('      <button type="submit" class="btn btn-primary"' + (isSending ? ' disabled' : '') + '>Gửi</button>');
    html.push('    </form>');
    html.push('  </div>');
    html.push('</div>');

    root.innerHTML = html.join('\n');
    window.UI.renderMath(root);

    var msgBox = document.getElementById('aiChatMessages');
    if (msgBox) msgBox.scrollTop = msgBox.scrollHeight;

    document.getElementById('aiViewConfigBtn').addEventListener('click', function () {
      if (window.App && typeof window.App.openAiSettingsModal === 'function') {
        window.App.openAiSettingsModal();
      }
    });

    root.querySelectorAll('[data-ai-doc]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var id = chk.getAttribute('data-ai-doc');
        if (chk.checked) {
          if (selectedDocIds.indexOf(id) === -1) selectedDocIds.push(id);
        } else {
          selectedDocIds = selectedDocIds.filter(function (x) { return x !== id; });
        }
      });
    });

    document.getElementById('clearAiChatBtn').addEventListener('click', function () {
      window.Store.clearAiMessages();
      render(root);
    });

    var inlineModelEl = document.getElementById('aiInlineModelSelect');
    if (inlineModelEl) {
      inlineModelEl.addEventListener('change', function () {
        window.Store.updateSettings({ geminiModel: this.value });
        window.UI.toast('Đã chuyển model AI sang ' + this.value, 'success');
        render(root);
      });
    }

    async function sendPrompt(text) {
      var trimmed = String(text || '').trim();
      if (!trimmed || isSending) return;
      window.Store.addAiMessage({
        id: 'u_' + Date.now(),
        role: 'user',
        createdAt: new Date().toISOString(),
        content: trimmed
      });
      isSending = true;
      render(root);

      var reply = await window.GeminiService.askGemini(trimmed, selectedDocIds);
      window.Store.addAiMessage({
        id: 'a_' + Date.now(),
        role: 'assistant',
        createdAt: new Date().toISOString(),
        content: reply.text
      });
      isSending = false;
      render(root);
    }

    root.querySelectorAll('[data-ai-chip]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        sendPrompt(chip.getAttribute('data-ai-chip'));
      });
    });

    document.getElementById('aiChatForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('aiPromptInput');
      sendPrompt(input.value);
    });
  }

  return {
    render: render
  };
})();
