window.PracticeView = (function () {
  var viewState = {
    activeGroupId: 'toan-12-tap-1',
    selectedLessonIds: {}, // lessonId -> true
    searchQuery: '',
    bankInfo: null, // { totalQuestions, countsByLesson, source }
    quiz: null, // { source, exactCount, supplementedCount, questions, startedAt }
    answers: {}, // questionId -> 'A'|'B'|'C'|'D'
    submittedResult: null,
    isLoading: false
  };

  function getLessonById(id) {
    return (window.CURRICULUM.topics || []).find(function (t) { return t.id === id; });
  }

  function getGroupById(id) {
    return (window.CURRICULUM.groups || []).find(function (g) { return g.id === id; });
  }

  function getSelectedIds() {
    return Object.keys(viewState.selectedLessonIds).filter(function (k) {
      return !!viewState.selectedLessonIds[k];
    });
  }

  function getBankQuestions() {
    return (window.PRACTICE_BANK && Array.isArray(window.PRACTICE_BANK.questions))
      ? window.PRACTICE_BANK.questions
      : [];
  }

  function getLessonCount(lessonId) {
    return getBankQuestions().filter(function (q) { return q.lessonId === lessonId; }).length;
  }

  function ensureBankInfo() {
    if (viewState.bankInfo) return;
    var all = getBankQuestions();
    var counts = {};
    all.forEach(function (q) {
      counts[q.lessonId] = (counts[q.lessonId] || 0) + 1;
    });
    viewState.bankInfo = {
      totalQuestions: all.length,
      countsByLesson: counts,
      source: 'local'
    };
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function generatePracticeQuiz(lessonIds, targetCount) {
    var all = getBankQuestions();
    var lessonSet = {};
    var groupSet = {};
    lessonIds.forEach(function (id) {
      lessonSet[id] = true;
      var t = getLessonById(id);
      if (t) groupSet[t.groupId] = true;
    });

    var exact = shuffleArray(all.filter(function (q) { return !!lessonSet[q.lessonId]; }));
    var byLesson = {};
    exact.forEach(function (q) {
      if (!byLesson[q.lessonId]) byLesson[q.lessonId] = [];
      byLesson[q.lessonId].push(q);
    });

    var selected = [];
    var used = {};
    var hasMore = true;
    while (selected.length < targetCount && hasMore) {
      hasMore = false;
      shuffleArray(lessonIds).forEach(function (lid) {
        if (selected.length >= targetCount) return;
        if (byLesson[lid] && byLesson[lid].length > 0) {
          var item = byLesson[lid].shift();
          selected.push(Object.assign({}, item, { isSupplemented: false }));
          used[item.id] = true;
          hasMore = true;
        }
      });
    }

    var exactCount = selected.length;
    var supplementedCount = 0;

    if (selected.length < targetCount) {
      var sameGroup = shuffleArray(all.filter(function (q) { return !used[q.id] && !!groupSet[q.groupId]; }));
      sameGroup.forEach(function (item) {
        if (selected.length >= targetCount) return;
        selected.push(Object.assign({}, item, { isSupplemented: true }));
        used[item.id] = true;
        supplementedCount++;
      });
    }

    if (selected.length < targetCount) {
      var rest = shuffleArray(all.filter(function (q) { return !used[q.id]; }));
      rest.forEach(function (item) {
        if (selected.length >= targetCount) return;
        selected.push(Object.assign({}, item, { isSupplemented: true }));
        used[item.id] = true;
        supplementedCount++;
      });
    }

    selected.forEach(function (q, idx) { q.number = idx + 1; });

    return {
      source: 'local',
      totalQuestions: selected.length,
      exactCount: exactCount,
      supplementedCount: supplementedCount,
      questions: selected
    };
  }

  function requestPracticeQuiz(root) {
    var lessonIds = getSelectedIds();
    if (lessonIds.length === 0) {
      window.UI.toast('Vui lòng tích chọn ít nhất 1 bài học muốn ôn tập.', 'error');
      return;
    }

    viewState.answers = {};
    viewState.submittedResult = null;
    var payload = generatePracticeQuiz(lessonIds, 15);
    viewState.quiz = payload;
    viewState.isLoading = false;

    window.Store.recordHistory({
      kind: 'practice',
      id: 'prac_' + Date.now(),
      title: 'Ôn tập 15 câu (' + lessonIds.length + ' bài SGK đã chọn)',
      route: '#practice',
      meta: 'Ôn tập · Ngân hàng câu hỏi theo bài SGK'
    });

    if (root) render(root);
  }

  function startWithLesson(lessonId) {
    var topic = getLessonById(lessonId);
    if (!topic) return;
    viewState.activeGroupId = topic.groupId;
    viewState.selectedLessonIds = {};
    viewState.selectedLessonIds[topic.id] = true;
    viewState.searchQuery = '';
    viewState.answers = {};
    viewState.submittedResult = null;
    viewState.quiz = generatePracticeQuiz([topic.id], 15);
  }

  function gradePracticeQuiz(quiz) {
    var correctCount = 0;
    var wrongCount = 0;
    var blankCount = 0;
    var details = [];

    quiz.questions.forEach(function (q) {
      var ans = viewState.answers[q.id];
      var answered = !!ans;
      var isCorrect = answered && ans === q.answer;
      if (!answered) blankCount++;
      else if (isCorrect) correctCount++;
      else wrongCount++;

      details.push({
        questionId: q.id,
        number: q.number,
        topicId: q.lessonId,
        answered: answered,
        isCorrect: isCorrect,
        userAnswer: ans
      });
    });

    var total = quiz.questions.length || 15;
    var score = Number(((correctCount / total) * 10).toFixed(2));
    return {
      id: 'prac_res_' + Date.now(),
      examId: 'practice-15',
      examTitle: 'Ôn tập 15 câu trắc nghiệm (' + getSelectedIds().length + ' bài đã chọn)',
      isPractice: true,
      totalQuestions: total,
      correctCount: correctCount,
      wrongCount: wrongCount,
      blankCount: blankCount,
      score: score,
      submittedAt: window.Store.formatNow(),
      details: details
    };
  }

  function render(root) {
    ensureBankInfo();

    var groups = window.CURRICULUM.groups || [];
    var topics = window.CURRICULUM.topics || [];
    var selectedIds = getSelectedIds();
    var totalBank = (viewState.bankInfo && viewState.bankInfo.totalQuestions) || getBankQuestions().length;

    var html = [];
    html.push('<div class="page-header">');
    html.push('  <div>');
    html.push('    <h1>Ôn tập Chuyên sâu Theo Bài SGK Kết nối tri thức</h1>');
    html.push('    <p>Tích chọn các bài học bạn muốn ôn tập. Hệ thống tự động truy xuất ngân hàng câu hỏi trắc nghiệm theo từng bài (' + totalBank + ' câu lưu sẵn trong dự án) và tổng hợp thành đề ôn tập <strong>15 câu trắc nghiệm</strong>.</p>');
    html.push('  </div>');
    html.push('  <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">');
    html.push('    <span class="badge badge-steel">Đã chọn: ' + selectedIds.length + ' bài</span>');
    html.push('    <span class="badge badge-success">🟢 Ngân hàng tĩnh sẵn sàng (' + totalBank + ' câu)</span>');
    html.push('  </div>');
    html.push('</div>');

    html.push('<div class="practice-layout">');

    // LEFT COLUMN: Lesson selector
    html.push('  <aside class="card practice-selector">');
    html.push('    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">');
    html.push('      <h2 style="margin:0; font-size:17px; color:var(--navy);">1. Chọn bài muốn ôn</h2>');
    html.push('      <button type="button" class="btn btn-outline btn-sm" id="clearSelectedLessonsBtn">Bỏ chọn (' + selectedIds.length + ')</button>');
    html.push('    </div>');

    // Volume tabs
    html.push('    <div class="volume-pills">');
    groups.forEach(function (g) {
      var active = g.id === viewState.activeGroupId;
      var countSelectedInGroup = topics.filter(function (t) {
        return t.groupId === g.id && viewState.selectedLessonIds[t.id];
      }).length;
      html.push('      <button type="button" class="vol-pill' + (active ? ' active' : '') + '" data-prac-group="' + g.id + '">' +
        window.UI.escapeHtml(g.shortName || g.name) + (countSelectedInGroup > 0 ? ' (' + countSelectedInGroup + ')' : '') +
        '</button>');
    });
    html.push('    </div>');

    html.push('    <div style="display:flex; gap:8px; margin:10px 0;">');
    html.push('      <input type="search" class="input" id="practiceLessonSearch" placeholder="Tìm nhanh tên bài học..." value="' + window.UI.escapeHtml(viewState.searchQuery) + '">');
    html.push('      <button type="button" class="btn btn-outline btn-sm" id="selectAllGroupBtn" title="Chọn tất cả bài trong tập này">Chọn hết</button>');
    html.push('    </div>');

    var q = viewState.searchQuery.trim().toLowerCase();
    var visibleTopics = topics.filter(function (t) {
      if (q) {
        return (t.name + ' ' + t.chapter).toLowerCase().indexOf(q) !== -1;
      }
      return t.groupId === viewState.activeGroupId;
    });

    // Group by chapter
    var byChapter = [];
    var chapMap = {};
    visibleTopics.forEach(function (t) {
      var ch = t.chapter || 'Nội dung bài học';
      if (!chapMap[ch]) {
        chapMap[ch] = { title: ch, items: [] };
        byChapter.push(chapMap[ch]);
      }
      chapMap[ch].items.push(t);
    });

    html.push('    <div class="practice-lesson-list">');
    if (byChapter.length === 0) {
      html.push('      <p style="color:var(--text-muted); font-size:13px;">Không tìm thấy bài học phù hợp.</p>');
    } else {
      byChapter.forEach(function (ch) {
        html.push('      <div class="practice-chapter-title">' + window.UI.escapeHtml(ch) + '</div>');
        ch.items.forEach(function (t) {
          var checked = !!viewState.selectedLessonIds[t.id];
          var grp = getGroupById(t.groupId);
          var qCount = getLessonCount(t.id);
          html.push('      <label class="practice-lesson-item' + (checked ? ' checked' : '') + '">');
          html.push('        <input type="checkbox" data-prac-lesson="' + t.id + '"' + (checked ? ' checked' : '') + '>');
          html.push('        <div style="flex:1; min-width:0;">');
          html.push('          <div style="font-weight:600; font-size:13px; color:var(--navy);">' + window.UI.escapeHtml(t.name) + '</div>');
          html.push('          <div style="font-size:11px; color:var(--text-muted);">' + (q ? window.UI.escapeHtml(grp ? grp.shortName : '') + ' · ' : '') + qCount + ' câu trong ngân hàng</div>');
          html.push('        </div>');
          html.push('      </label>');
        });
      });
    }
    html.push('    </div>');

    html.push('    <div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--ice);">');
    html.push('      <button type="button" class="btn btn-primary" style="width:100%;" id="generatePracticeBtn"' + (viewState.isLoading ? ' disabled' : '') + '>');
    html.push(viewState.isLoading ? 'Đang tổng hợp đề...' : '⚡ Tạo đề ôn tập 15 câu trắc nghiệm');
    html.push('      </button>');
    html.push('    </div>');
    html.push('  </aside>');

    // RIGHT COLUMN: Generated 15-question quiz workspace
    html.push('  <section class="practice-stage">');
    if (!viewState.quiz) {
      html.push('    <div class="card" style="padding:28px;">');
      html.push('      <h2 style="margin-top:0; color:var(--navy);">2. Danh sách 15 câu hỏi trắc nghiệm ôn tập</h2>');
      html.push('      <p style="color:var(--text-muted);">Hãy tích chọn một hoặc nhiều bài học ở cột bên trái (ví dụ: <em>Bài 1. Tính đơn điệu và cực trị</em>, <em>Bài 11. Nguyên hàm</em>, <em>Bài 18. Xác suất có điều kiện</em>...) rồi bấm <strong>Tạo đề ôn tập 15 câu trắc nghiệm</strong>.</p>');
      if (selectedIds.length > 0) {
        html.push('      <div class="card-muted" style="margin-top:14px;">');
        html.push('        <strong>Các bài đã chọn (' + selectedIds.length + '):</strong>');
        html.push('        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">');
        selectedIds.forEach(function (lid) {
          var t = getLessonById(lid);
          if (t) html.push('<span class="badge badge-steel">' + window.UI.escapeHtml(t.name) + '</span>');
        });
        html.push('        </div>');
        html.push('      </div>');
      } else {
        html.push('      <div class="grid-3" style="margin-top:16px;">');
        html.push('        <div class="card-muted"><strong>Bước 1</strong><p style="margin:6px 0 0; font-size:13px; color:var(--text-muted);">Chọn khối lớp & tập SGK (10, 11, 12) rồi tích vào các bài cần ôn.</p></div>');
        html.push('        <div class="card-muted"><strong>Bước 2</strong><p style="margin:6px 0 0; font-size:13px; color:var(--text-muted);">Hệ thống tự động lọc ngân hàng bài tập liên quan thành đúng 15 câu hỏi.</p></div>');
        html.push('        <div class="card-muted"><strong>Bước 3</strong><p style="margin:6px 0 0; font-size:13px; color:var(--text-muted);">Làm trực tiếp, chấm điểm tức thì, xem lời giải chi tiết và lưu vào thư viện tài khoản.</p></div>');
        html.push('      </div>');
      }
      html.push('    </div>');
    } else {
      var quiz = viewState.quiz;
      var res = viewState.submittedResult;

      html.push('    <div class="card" style="margin-bottom:16px;">');
      html.push('      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">');
      html.push('        <div>');
      html.push('          <h2 style="margin:0 0 4px; color:var(--navy);">Đề Ôn Tập Tự Động (' + quiz.questions.length + ' câu trắc nghiệm)</h2>');
      html.push('          <div style="font-size:13px; color:var(--text-muted);">');
      html.push('            Nguồn: <strong>Ngân hàng câu hỏi SGK nội bộ</strong> · ');
      html.push('            Đúng bài đã chọn: <strong>' + quiz.exactCount + '</strong> câu');
      if (quiz.supplementedCount > 0) {
        html.push(' · Bổ sung cùng tập SGK cho đủ 15 câu: <strong>' + quiz.supplementedCount + '</strong> câu');
      }
      html.push('          </div>');
      html.push('        </div>');
      html.push('        <div style="display:flex; gap:8px;">');
      if (!res) {
        html.push('          <button type="button" class="btn btn-primary" id="submitPracticeQuizBtn">Nộp bài & Chấm điểm</button>');
      } else {
        html.push('          <button type="button" class="btn btn-outline btn-sm" id="redoPracticeQuizBtn">Làm lại bộ câu này</button>');
        html.push('          <button type="button" class="btn btn-primary btn-sm" id="regenPracticeQuizBtn">Trộn 15 câu mới</button>');
      }
      html.push('        </div>');
      html.push('      </div>');

      if (res) {
        html.push('      <div class="card-muted" style="margin-top:14px; border-left:4px solid var(--steel);">');
        html.push('        <strong style="font-size:17px; color:var(--navy);">Kết quả ôn tập: ' + res.score.toFixed(2) + ' / 10</strong> · ');
        html.push('        Đúng: <strong style="color:var(--success);">' + res.correctCount + '/' + res.totalQuestions + '</strong> · ');
        html.push('        Sai: <strong style="color:var(--danger);">' + res.wrongCount + '</strong> · ');
        html.push('        Chưa làm: <strong>' + res.blankCount + '</strong>');
        html.push('      </div>');
      }
      html.push('    </div>');

      quiz.questions.forEach(function (qItem, idx) {
        var lesson = getLessonById(qItem.lessonId);
        var grp = getGroupById(qItem.groupId);
        var detail = res ? res.details.find(function (d) { return d.questionId === qItem.id; }) : null;
        var cardCls = 'question-card';
        if (detail) cardCls += detail.isCorrect ? ' is-correct' : ' is-wrong';

        html.push('    <div class="' + cardCls + '">');
        html.push('      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">');
        html.push('        <strong style="color:var(--navy);">Câu ' + (qItem.number || (idx + 1)) + '</strong>');
        html.push('        <div style="display:flex; gap:6px; flex-wrap:wrap;">');
        if (lesson) {
          html.push('          <span class="badge badge-steel">' + window.UI.escapeHtml((grp ? grp.shortName + ' · ' : '') + lesson.name) + '</span>');
        }
        if (qItem.isSupplemented) {
          html.push('          <span class="badge badge-warning">Mở rộng cùng tập</span>');
        }
        if (detail) {
          html.push('          <span class="badge ' + (detail.isCorrect ? 'badge-success' : 'badge-danger') + '">' +
            (detail.isCorrect ? '✓ Đúng' : (detail.answered ? '✕ Sai' : '• Chưa làm')) + '</span>');
        }
        html.push('        </div>');
        html.push('      </div>');
        html.push('      <div style="margin-bottom:10px;">' + window.UI.formatMarkdown(qItem.stem) + '</div>');

        html.push('      <div class="option-list">');
        ['A', 'B', 'C', 'D'].forEach(function (letter) {
          if (!qItem.options || qItem.options[letter] == null) return;
          var isSelected = viewState.answers[qItem.id] === letter;
          var optCls = 'option-item';
          if (!res && isSelected) optCls += ' selected';
          if (res) {
            if (letter === qItem.answer) optCls += ' correct-ans';
            else if (isSelected && letter !== qItem.answer) optCls += ' wrong-ans';
          }
          html.push('        <label class="' + optCls + '">');
          html.push('          <input type="radio" name="prac_ans_' + qItem.id + '" value="' + letter + '"' + (isSelected ? ' checked' : '') + (res ? ' disabled' : '') + '>');
          html.push('          <span><strong>' + letter + '.</strong> ' + window.UI.escapeHtml(qItem.options[letter]) + '</span>');
          html.push('        </label>');
        });
        html.push('      </div>');

        if (res) {
          html.push('      <div class="explanation-box">');
          html.push('        <div><strong>Đáp án đúng:</strong> ' + window.UI.escapeHtml(qItem.answer) + '</div>');
          if (qItem.explanation) {
            html.push('        <div style="margin-top:4px;"><strong>Giải thích:</strong> ' + window.UI.escapeHtml(qItem.explanation) + '</div>');
          }
          html.push('      </div>');
        }
        html.push('    </div>');
      });
    }
    html.push('  </section>');
    html.push('</div>');

    root.innerHTML = html.join('\n');
    window.UI.renderMath(root);

    // Events
    root.querySelectorAll('[data-prac-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.activeGroupId = btn.getAttribute('data-prac-group');
        viewState.searchQuery = '';
        render(root);
      });
    });

    var searchEl = document.getElementById('practiceLessonSearch');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        viewState.searchQuery = this.value;
        render(root);
        var next = document.getElementById('practiceLessonSearch');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
    }

    root.querySelectorAll('[data-prac-lesson]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var lid = chk.getAttribute('data-prac-lesson');
        if (chk.checked) viewState.selectedLessonIds[lid] = true;
        else delete viewState.selectedLessonIds[lid];
        render(root);
      });
    });

    var selectAllBtn = document.getElementById('selectAllGroupBtn');
    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', function () {
        visibleTopics.forEach(function (t) {
          viewState.selectedLessonIds[t.id] = true;
        });
        render(root);
      });
    }

    var clearBtn = document.getElementById('clearSelectedLessonsBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        viewState.selectedLessonIds = {};
        render(root);
      });
    }

    var genBtn = document.getElementById('generatePracticeBtn');
    if (genBtn) {
      genBtn.addEventListener('click', function () {
        requestPracticeQuiz(root);
      });
    }

    if (viewState.quiz && !viewState.submittedResult) {
      viewState.quiz.questions.forEach(function (qItem) {
        var radios = root.querySelectorAll('input[name="prac_ans_' + qItem.id + '"]');
        radios.forEach(function (radio) {
          radio.addEventListener('change', function () {
            viewState.answers[qItem.id] = this.value;
            radios.forEach(function (r) {
              var lbl = r.closest('.option-item');
              if (lbl) lbl.classList.toggle('selected', r.checked);
            });
          });
        });
      });

      var submitBtn = document.getElementById('submitPracticeQuizBtn');
      if (submitBtn) {
        submitBtn.addEventListener('click', function () {
          var graded = gradePracticeQuiz(viewState.quiz);
          viewState.submittedResult = graded;
          window.Store.saveExamResult(graded);
          window.UI.toast('Đã hoàn thành bài ôn tập! Điểm: ' + graded.score.toFixed(2) + ' / 10', 'success');
          render(root);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    } else if (viewState.quiz && viewState.submittedResult) {
      var redoBtn = document.getElementById('redoPracticeQuizBtn');
      if (redoBtn) {
        redoBtn.addEventListener('click', function () {
          viewState.answers = {};
          viewState.submittedResult = null;
          render(root);
        });
      }
      var regenBtn = document.getElementById('regenPracticeQuizBtn');
      if (regenBtn) {
        regenBtn.addEventListener('click', function () {
          requestPracticeQuiz(root);
        });
      }
    }
  }

  return {
    render: render,
    startWithLesson: startWithLesson
  };
})();
