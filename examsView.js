window.ExamsView = (function () {
  var viewState = {
    mode: 'list', // 'list' | 'taking' | 'upload'
    activeExamId: null,
    answers: {}, // questionId -> 'A'|'B'|'C'|'D' | {a,b,c,d} | string
    submittedResult: null,
    categoryFilter: 'all', // 'all' | 'official' | 'mock'
    eraFilter: 'all', // 'all' | '2025-2026' | '2017-2024' | '2010-2016'
    searchQuery: '',
    remainingSeconds: 0,
    totalSeconds: 0,
    timerId: null
  };

  function getExamById(id) {
    return (window.Store.getState().exams || []).find(function (e) { return e.id === id; });
  }

  function formatSeconds(sec) {
    var s = Math.max(0, Math.floor(sec));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    var pad = function (n) { return String(n).padStart(2, '0'); };
    if (h > 0) return pad(h) + ':' + pad(m) + ':' + pad(r);
    return pad(m) + ':' + pad(r);
  }

  function stopTimer() {
    if (viewState.timerId) {
      clearInterval(viewState.timerId);
      viewState.timerId = null;
    }
  }

  function updateTimerDisplay() {
    var txt = formatSeconds(viewState.remainingSeconds);
    var urgent = viewState.remainingSeconds <= 300;
    document.querySelectorAll('[data-exam-timer]').forEach(function (el) {
      el.textContent = txt;
      el.classList.toggle('timer-urgent', urgent);
    });
  }

  function startTimer(exam, root) {
    stopTimer();
    var mins = exam.durationMinutes || 90;
    viewState.totalSeconds = mins * 60;
    viewState.remainingSeconds = viewState.totalSeconds;
    viewState.timerId = setInterval(function () {
      if (viewState.mode !== 'taking' || viewState.submittedResult) {
        stopTimer();
        return;
      }
      viewState.remainingSeconds -= 1;
      updateTimerDisplay();
      if (viewState.remainingSeconds <= 0) {
        stopTimer();
        var graded = gradeExam(exam);
        viewState.submittedResult = graded;
        window.Store.saveExamResult(graded);
        window.UI.toast('Hết giờ làm bài! Hệ thống đã tự động nộp bài. Điểm: ' + graded.score.toFixed(2) + ' / 10', 'warning');
        render(root);
      }
    }, 1000);
  }

  function render(root) {
    var state = window.Store.getState();
    if (viewState.mode === 'taking' && viewState.activeExamId) {
      renderTakingExam(root, state);
    } else if (viewState.mode === 'upload') {
      stopTimer();
      renderUploadExam(root);
    } else {
      stopTimer();
      renderExamList(root, state);
    }
    window.UI.renderMath(root);
  }

  function renderExamList(root, state) {
    var exams = state.exams || [];
    var results = (state.examResults || []).filter(function (r) { return !r.isPractice; });
    var q = viewState.searchQuery.trim().toLowerCase();

    var filtered = exams.filter(function (ex) {
      if (viewState.categoryFilter !== 'all' && (ex.category || 'mock') !== viewState.categoryFilter) return false;
      if (viewState.eraFilter !== 'all' && (ex.era || '2025-2026') !== viewState.eraFilter) return false;
      if (q) {
        var text = (ex.title + ' ' + (ex.description || '') + ' ' + (ex.author || '') + ' ' + (ex.year || '')).toLowerCase();
        if (text.indexOf(q) === -1) return false;
      }
      return true;
    });

    var html = [];
    html.push('<div class="page-header">');
    html.push('  <div>');
    html.push('    <h1>Thi thử & Chấm điểm Trực tiếp (THPTQG 2010 – 2026)</h1>');
    html.push('    <p>Kho đề thi chính thức và đề thi thử THPT Quốc gia từ năm 2010 đến 2026 với đồng hồ bấm giờ chính xác (180 phút giai đoạn 2010–2016; 90 phút giai đoạn 2017–2026) và chấm điểm tức thì.</p>');
    html.push('  </div>');
    html.push('  <button type="button" class="btn btn-outline-light" id="openExamUploadBtn">+ Giáo viên tải đề mới</button>');
    html.push('</div>');

    // Filter toolbar
    html.push('<div class="toolbar card">');
    html.push('  <div style="flex:1; min-width:220px;">');
    html.push('    <input type="search" class="input" id="examSearchInput" placeholder="Tìm theo năm (2010..2026), mã đề, sở GD..." value="' + window.UI.escapeHtml(viewState.searchQuery) + '">');
    html.push('  </div>');
    html.push('  <div style="min-width:190px;">');
    html.push('    <select class="select" id="examCategoryFilter">');
    html.push('      <option value="all"' + (viewState.categoryFilter === 'all' ? ' selected' : '') + '>Tất cả loại đề (' + exams.length + ')</option>');
    html.push('      <option value="official"' + (viewState.categoryFilter === 'official' ? ' selected' : '') + '>Đề thi thật (Chính thức)</option>');
    html.push('      <option value="mock"' + (viewState.categoryFilter === 'mock' ? ' selected' : '') + '>Đề thi thử & Minh họa</option>');
    html.push('    </select>');
    html.push('  </div>');
    html.push('  <div style="min-width:220px;">');
    html.push('    <select class="select" id="examEraFilter">');
    html.push('      <option value="all"' + (viewState.eraFilter === 'all' ? ' selected' : '') + '>Mọi giai đoạn (2010 – 2026)</option>');
    html.push('      <option value="2025-2026"' + (viewState.eraFilter === '2025-2026' ? ' selected' : '') + '>2025 – 2026 (90p · GDPT 2018)</option>');
    html.push('      <option value="2017-2024"' + (viewState.eraFilter === '2017-2024' ? ' selected' : '') + '>2017 – 2024 (90p · Trắc nghiệm)</option>');
    html.push('      <option value="2010-2016"' + (viewState.eraFilter === '2010-2016' ? ' selected' : '') + '>2010 – 2016 (180p · Chuyển đổi)</option>');
    html.push('    </select>');
    html.push('  </div>');
    html.push('</div>');

    if (filtered.length === 0) {
      html.push('<div class="card"><p style="color:var(--text-muted); margin:0;">Không tìm thấy đề thi phù hợp với bộ lọc.</p></div>');
    } else {
      html.push('<div class="grid-3" style="margin-bottom:24px;">');
      filtered.forEach(function (ex) {
        var prevResults = results.filter(function (r) { return r.examId === ex.id; });
        var latest = prevResults[0];
        var isFav = window.Store.isFavorite('exam', ex.id);
        var isOfficial = ex.category === 'official';

        html.push('<div class="card topic-card">');
        html.push('  <div>');
        html.push('    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px;">');
        html.push('      <span class="badge ' + (isOfficial ? 'badge-success' : 'badge-steel') + '">' + (isOfficial ? 'Thi thật ' + (ex.year || '') : 'Thi thử ' + (ex.year || '')) + '</span>');
        html.push('      <span class="badge">⏱ ' + (ex.durationMinutes || 90) + ' phút · ' + ex.questions.length + ' câu</span>');
        html.push('    </div>');
        html.push('    <h2 style="margin:0 0 6px; font-size:17px; color:var(--navy);">' + window.UI.escapeHtml(ex.title) + '</h2>');
        html.push('    <p style="margin:0 0 10px; font-size:13px; color:var(--text-muted);">' + window.UI.escapeHtml(ex.description || '') + '</p>');
        if (latest) {
          html.push('    <div class="card-muted" style="padding:10px 12px; font-size:13px;">');
          html.push('      Điểm gần nhất: <strong>' + latest.score.toFixed(2) + ' / 10</strong> (Đúng ' + latest.correctCount + '/' + latest.totalQuestions + ')');
          html.push('    </div>');
        }
        html.push('  </div>');
        html.push('  <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-top:10px; border-top:1px solid var(--ice);">');
        html.push('    <span style="font-size:12px; color:var(--text-muted);">' + window.UI.escapeHtml(ex.author || 'Bộ GD&ĐT') + '</span>');
        html.push('    <div style="display:flex; gap:6px;">');
        html.push('      <button type="button" class="btn btn-outline btn-sm" data-fav-exam="' + ex.id + '">' + (isFav ? '★' : '☆') + '</button>');
        html.push('      <button type="button" class="btn btn-primary btn-sm" data-start-exam="' + ex.id + '">Làm bài →</button>');
        html.push('    </div>');
        html.push('  </div>');
        html.push('</div>');
      });
      html.push('</div>');
    }

    if (results.length > 0) {
      html.push('<div class="card">');
      html.push('  <h3 style="margin-top:0; color:var(--navy);">Lịch sử điểm thi thử gần đây</h3>');
      html.push('  <div class="doc-list">');
      results.slice(0, 8).forEach(function (r) {
        html.push('    <div class="doc-item">');
        html.push('      <div>');
        html.push('        <strong style="color:var(--navy);">' + window.UI.escapeHtml(r.examTitle) + '</strong>');
        html.push('        <div class="doc-meta">Nộp lúc: ' + window.UI.escapeHtml(r.submittedAt) + (r.elapsedText ? ' · Thời gian làm: ' + r.elapsedText : '') + ' · Đúng: ' + r.correctCount + ' · Sai: ' + r.wrongCount + ' · Bỏ trống: ' + r.blankCount + '</div>');
        html.push('      </div>');
        html.push('      <span class="badge ' + (r.score >= 5 ? 'badge-success' : 'badge-warning') + '" style="font-size:14px;">' + r.score.toFixed(2) + ' / 10</span>');
        html.push('    </div>');
      });
      html.push('  </div>');
      html.push('</div>');
    }

    root.innerHTML = html.join('\n');

    var searchEl = document.getElementById('examSearchInput');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        viewState.searchQuery = this.value;
        render(root);
        var next = document.getElementById('examSearchInput');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
    }

    var catEl = document.getElementById('examCategoryFilter');
    if (catEl) {
      catEl.addEventListener('change', function () {
        viewState.categoryFilter = this.value;
        render(root);
      });
    }

    var eraEl = document.getElementById('examEraFilter');
    if (eraEl) {
      eraEl.addEventListener('change', function () {
        viewState.eraFilter = this.value;
        render(root);
      });
    }

    document.getElementById('openExamUploadBtn').addEventListener('click', function () {
      viewState.mode = 'upload';
      render(root);
    });

    root.querySelectorAll('[data-start-exam]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var examId = btn.getAttribute('data-start-exam');
        var ex = getExamById(examId);
        viewState.mode = 'taking';
        viewState.activeExamId = examId;
        viewState.answers = {};
        viewState.submittedResult = null;
        if (ex) {
          window.Store.recordHistory({
            kind: 'exam',
            id: ex.id,
            title: ex.title,
            route: '#exams',
            meta: (ex.durationMinutes || 90) + ' phút · ' + ex.questions.length + ' câu hỏi'
          });
          startTimer(ex, root);
        }
        render(root);
      });
    });

    root.querySelectorAll('[data-fav-exam]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ex = getExamById(btn.getAttribute('data-fav-exam'));
        if (!ex) return;
        var added = window.Store.toggleFavorite({
          kind: 'exam',
          id: ex.id,
          title: ex.title,
          route: '#exams',
          meta: 'Đề thi ' + (ex.year || '') + ' · ' + (ex.durationMinutes || 90) + ' phút'
        });
        window.UI.toast(added ? 'Đã thêm đề thi vào Yêu thích.' : 'Đã xóa khỏi Yêu thích.', 'success');
        render(root);
      });
    });
  }

  function gradeExam(exam) {
    var correctCount = 0;
    var wrongCount = 0;
    var blankCount = 0;
    var details = [];

    exam.questions.forEach(function (q) {
      var userAns = viewState.answers[q.id];
      var answered = false;
      var isCorrect = false;

      if (q.type === 'mcq') {
        answered = !!userAns;
        isCorrect = answered && userAns === q.answer;
      } else if (q.type === 'true_false') {
        var obj = userAns || {};
        var keys = ['a', 'b', 'c', 'd'];
        answered = keys.some(function (k) { return typeof obj[k] === 'boolean'; });
        isCorrect = answered && keys.every(function (k) { return obj[k] === q.answer[k]; });
      } else {
        var normUser = String(userAns || '').trim().replace(',', '.');
        var normAns = String(q.answer || '').trim().replace(',', '.');
        answered = normUser.length > 0;
        isCorrect = answered && normUser.toLowerCase() === normAns.toLowerCase();
      }

      if (!answered) blankCount += 1;
      else if (isCorrect) correctCount += 1;
      else wrongCount += 1;

      details.push({
        questionId: q.id,
        number: q.number,
        topicId: q.topicId,
        answered: answered,
        isCorrect: isCorrect,
        userAnswer: userAns
      });
    });

    var total = exam.questions.length || 1;
    var score = Number(((correctCount / total) * 10).toFixed(2));
    var usedSec = Math.max(0, (viewState.totalSeconds || 0) - (viewState.remainingSeconds || 0));

    return {
      id: 'res_' + Date.now(),
      examId: exam.id,
      examTitle: exam.title,
      durationMinutes: exam.durationMinutes || 90,
      elapsedText: formatSeconds(usedSec),
      totalQuestions: total,
      correctCount: correctCount,
      wrongCount: wrongCount,
      blankCount: blankCount,
      score: score,
      submittedAt: window.Store.formatNow(),
      details: details
    };
  }

  function renderTakingExam(root, state) {
    var exam = getExamById(viewState.activeExamId);
    if (!exam) {
      stopTimer();
      viewState.mode = 'list';
      render(root);
      return;
    }

    var res = viewState.submittedResult;
    var html = [];

    html.push('<div class="toolbar card" style="justify-content:space-between;">');
    html.push('  <button type="button" class="btn btn-outline btn-sm" id="backToExamListBtn">← Danh sách đề thi</button>');
    html.push('  <div style="font-weight:700; color:var(--navy); text-align:center;">' + window.UI.escapeHtml(exam.title) + '</div>');
    html.push('  <div style="display:flex; align-items:center; gap:8px;">');
    html.push('    <span class="badge badge-steel">' + exam.questions.length + ' câu · ' + (exam.durationMinutes || 90) + ' phút</span>');
    if (!res) {
      html.push('    <span class="exam-timer-pill" data-exam-timer>' + formatSeconds(viewState.remainingSeconds) + '</span>');
    }
    html.push('  </div>');
    html.push('</div>');

    if (res) {
      html.push('<div class="card" style="margin-bottom:18px; border-left:5px solid var(--steel);">');
      html.push('  <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">');
      html.push('    <div>');
      html.push('      <h2 style="margin:0 0 4px; color:var(--navy);">Kết quả chấm bài: ' + res.score.toFixed(2) + ' / 10</h2>');
      html.push('      <div style="font-size:15px;">Đúng: <strong style="color:var(--success);">' + res.correctCount + '</strong> · Sai: <strong style="color:var(--danger);">' + res.wrongCount + '</strong> · Chưa làm: <strong>' + res.blankCount + '</strong> · Thời gian làm: <strong>' + (res.elapsedText || '00:00') + '</strong></div>');
      html.push('    </div>');
      html.push('    <div style="display:flex; gap:8px;">');
      html.push('      <button type="button" class="btn btn-outline btn-sm" id="retakeExamBtn">Làm lại đề này</button>');
      html.push('      <button type="button" class="btn btn-primary btn-sm" id="goToAiAnalysisBtn">Phân tích lỗi sai bằng AI →</button>');
      html.push('    </div>');
      html.push('  </div>');
      html.push('</div>');
    }

    html.push('<div class="exam-layout">');
    html.push('  <div>');
    exam.questions.forEach(function (q, idx) {
      var detail = res ? res.details.find(function (d) { return d.questionId === q.id; }) : null;
      var cardCls = 'question-card';
      if (detail) cardCls += detail.isCorrect ? ' is-correct' : ' is-wrong';

      html.push('<div class="' + cardCls + '" id="questionCard_' + q.id + '">');
      html.push('  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">');
      html.push('    <strong style="color:var(--navy);">Câu ' + (q.number || (idx + 1)) + '</strong>');
      if (detail) {
        html.push('    <span class="badge ' + (detail.isCorrect ? 'badge-success' : 'badge-danger') + '">' +
          (detail.isCorrect ? '✓ Đúng' : (detail.answered ? '✕ Sai' : '• Chưa làm')) + '</span>');
      } else {
        var typeLabel = q.type === 'true_false' ? 'Đúng / Sai' : (q.type === 'short_answer' ? 'Trả lời ngắn' : 'Trắc nghiệm');
        html.push('    <span class="badge">' + typeLabel + '</span>');
      }
      html.push('  </div>');
      html.push('  <div style="margin-bottom:10px;">' + window.UI.formatMarkdown(q.stem) + '</div>');

      if (q.type === 'mcq') {
        html.push('  <div class="option-list">');
        ['A', 'B', 'C', 'D'].forEach(function (letter) {
          if (!q.options || q.options[letter] == null) return;
          var isSelected = viewState.answers[q.id] === letter;
          var optCls = 'option-item';
          if (!res && isSelected) optCls += ' selected';
          if (res) {
            if (letter === q.answer) optCls += ' correct-ans';
            else if (isSelected && letter !== q.answer) optCls += ' wrong-ans';
          }
          html.push('    <label class="' + optCls + '">');
          html.push('      <input type="radio" name="ans_' + q.id + '" value="' + letter + '"' + (isSelected ? ' checked' : '') + (res ? ' disabled' : '') + '>');
          html.push('      <span><strong>' + letter + '.</strong> ' + window.UI.escapeHtml(q.options[letter]) + '</span>');
          html.push('    </label>');
        });
        html.push('  </div>');
      } else if (q.type === 'true_false') {
        var tfUser = viewState.answers[q.id] || {};
        html.push('  <div class="option-list">');
        ['a', 'b', 'c', 'd'].forEach(function (k) {
          if (!q.statements || !q.statements[k]) return;
          var curVal = tfUser[k];
          var rowStyle = '';
          if (res) {
            rowStyle = (curVal === q.answer[k]) ? 'background:var(--success-bg); border-color:var(--success);' : 'background:var(--danger-bg); border-color:var(--danger);';
          }
          html.push('    <div class="tf-row" style="' + rowStyle + '">');
          html.push('      <div style="flex:1; min-width:220px;"><strong>' + k + ')</strong> ' + window.UI.escapeHtml(q.statements[k]) + '</div>');
          html.push('      <div class="tf-buttons">');
          html.push('        <label class="badge" style="cursor:pointer;"><input type="radio" name="tf_' + q.id + '_' + k + '" value="true"' + (curVal === true ? ' checked' : '') + (res ? ' disabled' : '') + '> Đúng</label>');
          html.push('        <label class="badge" style="cursor:pointer;"><input type="radio" name="tf_' + q.id + '_' + k + '" value="false"' + (curVal === false ? ' checked' : '') + (res ? ' disabled' : '') + '> Sai</label>');
          html.push('      </div>');
          html.push('    </div>');
        });
        html.push('  </div>');
      } else {
        var saVal = viewState.answers[q.id] || '';
        html.push('  <div style="max-width:280px;">');
        html.push('    <input type="text" class="input" data-sa-input="' + q.id + '" placeholder="Nhập đáp án ngắn..." value="' + window.UI.escapeHtml(saVal) + '"' + (res ? ' disabled' : '') + '>');
        html.push('  </div>');
      }

      if (res) {
        var correctDisplay = q.type === 'true_false'
          ? ['a', 'b', 'c', 'd'].map(function (k) { return k + ':' + (q.answer[k] ? 'Đúng' : 'Sai'); }).join(', ')
          : q.answer;
        html.push('  <div class="explanation-box">');
        html.push('    <div><strong>Đáp án đúng:</strong> ' + window.UI.escapeHtml(correctDisplay) + '</div>');
        if (q.explanation) {
          html.push('    <div style="margin-top:4px;"><strong>Sửa lỗi / Lời giải:</strong> ' + window.UI.escapeHtml(q.explanation) + '</div>');
        }
        html.push('  </div>');
      }

      html.push('</div>');
    });
    html.push('  </div>');

    // Sidebar navigator + Countdown clock
    html.push('  <aside class="card exam-sidebar">');
    if (!res) {
      html.push('    <div class="card-muted" style="text-align:center; margin-bottom:12px;">');
      html.push('      <div style="font-size:12px; color:var(--text-muted);">Thời gian còn lại</div>');
      html.push('      <div class="exam-timer-big" data-exam-timer>' + formatSeconds(viewState.remainingSeconds) + '</div>');
      html.push('    </div>');
    }
    html.push('    <h3 style="margin-top:0; color:var(--navy);">Bảng câu hỏi</h3>');
    var answeredCount = Object.keys(viewState.answers).filter(function (k) {
      var v = viewState.answers[k];
      if (!v) return false;
      if (typeof v === 'object') return Object.keys(v).length > 0;
      return String(v).trim().length > 0;
    }).length;
    html.push('    <div style="font-size:13px; color:var(--text-muted);">Đã chọn: <strong>' + answeredCount + '/' + exam.questions.length + '</strong> câu</div>');

    html.push('    <div class="q-nav-grid">');
    exam.questions.forEach(function (q, idx) {
      var btnCls = 'q-nav-btn';
      if (res) {
        var d = res.details.find(function (x) { return x.questionId === q.id; });
        btnCls += (d && d.isCorrect) ? ' correct' : ' wrong';
      } else if (viewState.answers[q.id]) {
        btnCls += ' answered';
      }
      html.push('      <button type="button" class="' + btnCls + '" data-jump-q="' + q.id + '">' + (q.number || (idx + 1)) + '</button>');
    });
    html.push('    </div>');

    if (!res) {
      html.push('    <button type="button" class="btn btn-primary" style="width:100%;" id="submitExamBtn">Nộp bài & Chấm điểm</button>');
    } else {
      html.push('    <button type="button" class="btn btn-outline" style="width:100%;" id="sidebarRetakeBtn">Làm lại đề</button>');
    }
    html.push('  </aside>');
    html.push('</div>');

    root.innerHTML = html.join('\n');
    updateTimerDisplay();

    document.getElementById('backToExamListBtn').addEventListener('click', function () {
      stopTimer();
      viewState.mode = 'list';
      render(root);
    });

    root.querySelectorAll('[data-jump-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var el = document.getElementById('questionCard_' + btn.getAttribute('data-jump-q'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    if (!res) {
      exam.questions.forEach(function (q) {
        if (q.type === 'mcq') {
          root.querySelectorAll('input[name="ans_' + q.id + '"]').forEach(function (radio) {
            radio.addEventListener('change', function () {
              viewState.answers[q.id] = this.value;
              render(root);
            });
          });
        } else if (q.type === 'true_false') {
          ['a', 'b', 'c', 'd'].forEach(function (k) {
            root.querySelectorAll('input[name="tf_' + q.id + '_' + k + '"]').forEach(function (radio) {
              radio.addEventListener('change', function () {
                if (!viewState.answers[q.id] || typeof viewState.answers[q.id] !== 'object') {
                  viewState.answers[q.id] = {};
                }
                viewState.answers[q.id][k] = (this.value === 'true');
                render(root);
              });
            });
          });
        } else {
          var saInput = root.querySelector('[data-sa-input="' + q.id + '"]');
          if (saInput) {
            saInput.addEventListener('input', function () {
              viewState.answers[q.id] = this.value;
            });
          }
        }
      });

      document.getElementById('submitExamBtn').addEventListener('click', function () {
        stopTimer();
        var graded = gradeExam(exam);
        viewState.submittedResult = graded;
        window.Store.saveExamResult(graded);
        window.UI.toast('Đã nộp bài! Điểm của bạn: ' + graded.score.toFixed(2) + ' / 10', 'success');
        render(root);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      var retakeHandler = function () {
        viewState.answers = {};
        viewState.submittedResult = null;
        startTimer(exam, root);
        render(root);
      };
      var r1 = document.getElementById('retakeExamBtn');
      var r2 = document.getElementById('sidebarRetakeBtn');
      if (r1) r1.addEventListener('click', retakeHandler);
      if (r2) r2.addEventListener('click', retakeHandler);

      var aiBtn = document.getElementById('goToAiAnalysisBtn');
      if (aiBtn) {
        aiBtn.addEventListener('click', function () {
          window.location.hash = '#ai';
        });
      }
    }
  }

  function renderUploadExam(root) {
    var html = [];
    html.push('<div class="toolbar">');
    html.push('  <button type="button" class="btn btn-outline btn-sm" id="backFromUploadBtn">← Quay lại danh sách đề</button>');
    html.push('</div>');

    html.push('<div class="card">');
    html.push('  <h1 style="margin-top:0; color:var(--navy); font-size:22px;">Giáo viên Tải lên & Tự động Mã hóa Đề thi</h1>');
    html.push('  <p style="color:var(--text-muted);">Dán nội dung đề thi (`Câu 1:`, `A.`, `B.`, `C.`, `D.`, hoặc `a) b) c) d)` Đúng/Sai) và đáp án (`1.A 2.B...` hoặc từng dòng kèm lời giải). Hệ thống `ExamParser` sẽ tự động chuyển thành bài thi tương tác.</p>');

    html.push('  <div class="form-row">');
    html.push('    <div class="form-group">');
    html.push('      <label for="newExamTitle">Tên đề thi</label>');
    html.push('      <input type="text" id="newExamTitle" class="input" placeholder="VD: Đề Thi Thử Sở GD Hà Nội 2026 — Lần 2">');
    html.push('    </div>');
    html.push('    <div class="form-group">');
    html.push('      <label for="newExamDuration">Thời gian làm bài (phút)</label>');
    html.push('      <input type="number" id="newExamDuration" class="input" value="90" min="5" max="240">');
    html.push('    </div>');
    html.push('  </div>');

    html.push('  <div class="form-group">');
    html.push('    <label for="newExamText">Nội dung câu hỏi (hoặc chọn file .txt/.md)</label>');
    html.push('    <input type="file" id="examTxtFile" accept=".txt,.md" style="margin-bottom:8px;">');
    html.push('    <textarea id="newExamText" class="textarea" rows="8" placeholder="Câu 1: Cho hàm số $y = x^2 - 2x$. Giá trị nhỏ nhất của hàm số bằng:\nA. -1\nB. 0\nC. 1\nD. 2"></textarea>');
    html.push('  </div>');

    html.push('  <div class="form-group">');
    html.push('    <label for="newExamAnswers">Đáp án & Lời giải</label>');
    html.push('    <textarea id="newExamAnswers" class="textarea" rows="4" placeholder="1. A - Đỉnh parabol tại $x=1$ cho $y_{min} = -1$.\n2. B"></textarea>');
    html.push('  </div>');

    html.push('  <div style="display:flex; gap:10px; flex-wrap:wrap;">');
    html.push('    <button type="button" class="btn btn-outline" id="previewParsedExamBtn">Xem trước câu hỏi đã mã hóa</button>');
    html.push('    <button type="button" class="btn btn-primary" id="saveParsedExamBtn">Lưu vào hệ thống thi thử</button>');
    html.push('  </div>');
    html.push('  <div id="parsedExamPreview" style="margin-top:18px;"></div>');
    html.push('</div>');

    root.innerHTML = html.join('\n');

    document.getElementById('backFromUploadBtn').addEventListener('click', function () {
      viewState.mode = 'list';
      render(root);
    });

    document.getElementById('examTxtFile').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        document.getElementById('newExamText').value = String(reader.result || '');
      };
      reader.readAsText(f, 'UTF-8');
    });

    document.getElementById('previewParsedExamBtn').addEventListener('click', function () {
      var qText = document.getElementById('newExamText').value;
      var aText = document.getElementById('newExamAnswers').value;
      var parsed = window.ExamParser.parseExam(qText, aText);
      var box = document.getElementById('parsedExamPreview');
      if (parsed.length === 0) {
        box.innerHTML = '<div class="card-muted">Không nhận diện được câu hỏi nào. Hãy bắt đầu mỗi câu bằng `Câu 1:`, `Câu 2:`...</div>';
        return;
      }
      box.innerHTML = '<div class="card-muted"><strong>Đã nhận diện ' + parsed.length + ' câu hỏi:</strong><ul style="margin:8px 0 0;">' +
        parsed.map(function (q) {
          return '<li><strong>Câu ' + q.number + '</strong> [' + q.type + ' · ' + q.topicId + ']: ' + window.UI.escapeHtml(q.stem.slice(0, 90)) + ' (Đáp án: <code>' + window.UI.escapeHtml(JSON.stringify(q.answer)) + '</code>)</li>';
        }).join('') +
        '</ul></div>';
      window.UI.renderMath(box);
    });

    document.getElementById('saveParsedExamBtn').addEventListener('click', function () {
      var title = document.getElementById('newExamTitle').value.trim();
      var duration = Number(document.getElementById('newExamDuration').value) || 90;
      var qText = document.getElementById('newExamText').value;
      var aText = document.getElementById('newExamAnswers').value;

      if (!title) {
        window.UI.toast('Vui lòng nhập tên đề thi.', 'error');
        return;
      }
      var questions = window.ExamParser.parseExam(qText, aText);
      if (questions.length === 0) {
        window.UI.toast('Chưa có câu hỏi hợp lệ để lưu.', 'error');
        return;
      }

      var user = window.Store.getState().user;
      window.Store.addExam({
        id: 'exam_' + Date.now(),
        year: new Date().getFullYear(),
        category: 'mock',
        era: '2025-2026',
        title: title,
        description: questions.length + ' câu hỏi được mã hóa tự động.',
        durationMinutes: duration,
        createdAt: new Date().toISOString().slice(0, 10),
        author: user ? user.name : 'Giáo viên',
        questions: questions
      });

      window.UI.toast('Đã lưu đề thi "' + title + '" (' + questions.length + ' câu).', 'success');
      viewState.mode = 'list';
      render(root);
    });
  }

  return {
    render: render,
    stopTimer: stopTimer
  };
})();
