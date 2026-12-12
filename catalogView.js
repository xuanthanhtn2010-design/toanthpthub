window.CatalogView = (function () {
  var viewState = {
    level: 'groups', // 'groups' | 'topics' | 'detail'
    selectedGroupId: null,
    selectedTopicId: null,
    searchQuery: '',
    statusFilter: 'all', // 'all' | 'not_started' | 'in_progress' | 'completed'
    activeEmbedId: null
  };

  var ALLOWED_EXTS = ['pdf', 'docx', 'doc', 'png', 'jpg', 'jpeg', 'webp', 'txt', 'md'];
  var MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

  function getStatusLabel(status) {
    if (status === 'completed') return { text: 'Đã hoàn thành', cls: 'badge-success' };
    if (status === 'in_progress') return { text: 'Đang ôn tập', cls: 'badge-warning' };
    return { text: 'Chưa học', cls: '' };
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function getGroupById(groupId) {
    return (window.CURRICULUM?.groups || []).find(function (g) { return g.id === groupId; });
  }

  function openTopic(topicId) {
    var topic = (window.CURRICULUM?.topics || []).find(function (t) { return t.id === topicId; });
    if (!topic) return;
    viewState.level = 'detail';
    viewState.selectedGroupId = topic.groupId;
    viewState.selectedTopicId = topic.id;
    viewState.activeEmbedId = null;
    var grp = getGroupById(topic.groupId);
    window.Store.recordHistory({
      kind: 'topic',
      id: topic.id,
      title: topic.name,
      route: '#catalog',
      meta: (grp ? grp.shortName : 'SGK') + ' · ' + (topic.chapter || '')
    });
  }

  function render(root) {
    var state = window.Store.getState();
    var groups = window.CURRICULUM?.groups || [];
    var topics = window.CURRICULUM?.topics || [];
    var docs = state.documents || [];

    if (viewState.level === 'detail' && viewState.selectedTopicId) {
      renderTopicDetail(root, state, groups, topics, docs);
    } else if (viewState.level === 'topics' && viewState.selectedGroupId) {
      renderGroupTopics(root, state, groups, topics, docs);
    } else {
      renderGroupsOverview(root, state, groups, topics, docs);
    }
    window.UI.renderMath(root);
  }

  function renderGroupsOverview(root, state, groups, topics, docs) {
    var q = viewState.searchQuery.trim().toLowerCase();
    var filter = viewState.statusFilter;

    var matchedTopics = topics.filter(function (t) {
      var st = state.topicStatuses[t.id] || 'not_started';
      if (filter !== 'all' && st !== filter) return false;
      if (!q) return true;
      var inTopic = (t.name + ' ' + t.summary + ' ' + (t.chapter || '')).toLowerCase().indexOf(q) !== -1;
      var inDoc = docs.some(function (d) {
        return d.topicId === t.id && d.title.toLowerCase().indexOf(q) !== -1;
      });
      return inTopic || inDoc;
    });

    var html = [];
    html.push('<div class="page-header">');
    html.push('  <div>');
    html.push('    <h1>Mục lục & Tài liệu — SGK Toán Kết nối tri thức (10, 11, 12)</h1>');
    html.push('    <p>Hệ thống đầy đủ 6 tập sách giáo khoa Toán Kết nối tri thức với cuộc sống: Lý thuyết, bài tập SGK & mở rộng, cùng video bài giảng của thầy Nguyễn Phan Tiến và Trung Anh Siêu Nhân.</p>');
    html.push('  </div>');
    html.push('  <div style="display:flex; gap:8px; flex-wrap:wrap;">');
    html.push('    <span class="badge badge-steel">6 Tập SGK</span>');
    html.push('    <span class="badge badge-steel">' + topics.length + ' bài học · ' + docs.length + ' tài liệu</span>');
    html.push('  </div>');
    html.push('</div>');

    html.push('<div class="toolbar card">');
    html.push('  <div style="flex:1; min-width:240px;">');
    html.push('    <input type="search" class="input" id="catalogSearchInput" placeholder="Tìm nhanh tên bài học, chương hoặc tài liệu SGK..." value="' + window.UI.escapeHtml(viewState.searchQuery) + '">');
    html.push('  </div>');
    html.push('  <div style="min-width:210px;">');
    html.push('    <select class="select" id="catalogStatusFilter">');
    html.push('      <option value="all"' + (filter === 'all' ? ' selected' : '') + '>Tất cả trạng thái học</option>');
    html.push('      <option value="not_started"' + (filter === 'not_started' ? ' selected' : '') + '>Chưa học</option>');
    html.push('      <option value="in_progress"' + (filter === 'in_progress' ? ' selected' : '') + '>Đang ôn tập</option>');
    html.push('      <option value="completed"' + (filter === 'completed' ? ' selected' : '') + '>Đã hoàn thành</option>');
    html.push('    </select>');
    html.push('  </div>');
    html.push('</div>');

    // Level 1: 6 Volume Cards (3 columns on desktop -> 2 clean rows of 3)
    html.push('<div class="grid-3" style="margin-bottom: 24px;">');
    groups.forEach(function (g) {
      var groupTopics = topics.filter(function (t) { return t.groupId === g.id; });
      var groupDocs = docs.filter(function (d) { return d.groupId === g.id; });
      var doneCount = groupTopics.filter(function (t) { return state.topicStatuses[t.id] === 'completed'; }).length;

      html.push('<div class="card group-card">');
      html.push('  <div>');
      html.push('    <div class="group-card-head">');
      html.push('      <div class="group-icon">' + (g.icon || "📘") + '</div>');
      html.push('      <span class="badge">' + doneCount + '/' + groupTopics.length + ' bài hoàn thành</span>');
      html.push('    </div>');
      html.push('    <h2 style="margin:12px 0 6px; color:var(--navy); font-size:20px;">' + window.UI.escapeHtml(g.name) + '</h2>');
      html.push('    <p style="margin:0; font-size:14px; color:var(--text-muted);">' + window.UI.escapeHtml(g.description) + '</p>');
      html.push('  </div>');
      html.push('  <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-top:10px; border-top:1px solid var(--ice);">');
      html.push('    <span style="font-size:13px; color:var(--text-muted);">' + groupTopics.length + ' bài · ' + groupDocs.length + ' tài liệu</span>');
      html.push('    <div style="display:flex; gap:6px; flex-wrap:wrap;">');
      if (g.sgkUrl) {
        html.push('      <a href="' + window.UI.escapeHtml(g.sgkUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">📄 Xem PDF SGK</a>');
      }
      html.push('      <button type="button" class="btn btn-primary btn-sm" data-open-group="' + g.id + '">Mở mục lục →</button>');
      html.push('    </div>');
      html.push('  </div>');
      html.push('</div>');
    });
    html.push('</div>');

    if (q || filter !== 'all') {
      html.push('<div class="card">');
      html.push('  <h3 style="margin-top:0; color:var(--navy);">Kết quả lọc nhanh (' + matchedTopics.length + ' bài học)</h3>');
      if (matchedTopics.length === 0) {
        html.push('  <p style="color:var(--text-muted);">Không tìm thấy bài học hoặc tài liệu phù hợp.</p>');
      } else {
        html.push('  <div class="grid-3">');
        matchedTopics.forEach(function (t) {
          var stInfo = getStatusLabel(state.topicStatuses[t.id]);
          var grp = getGroupById(t.groupId);
          html.push('    <div class="card-muted topic-card">');
          html.push('      <div>');
          html.push('        <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:6px;">');
          html.push('          <span class="badge badge-steel">' + window.UI.escapeHtml(grp ? grp.shortName : '') + '</span>');
          html.push('          <span class="badge ' + stInfo.cls + '">' + stInfo.text + '</span>');
          html.push('        </div>');
          html.push('        <div style="font-size:12px; color:var(--text-muted); margin-bottom:4px;">' + window.UI.escapeHtml(t.chapter || '') + '</div>');
          html.push('        <h3>' + window.UI.escapeHtml(t.name) + '</h3>');
          html.push('        <p style="margin:6px 0 0; font-size:13px; color:var(--text-muted);">' + window.UI.escapeHtml(t.summary) + '</p>');
          html.push('      </div>');
          html.push('      <div><button type="button" class="btn btn-primary btn-sm" data-open-topic="' + t.id + '">Mở bài học →</button></div>');
          html.push('    </div>');
        });
        html.push('  </div>');
      }
      html.push('</div>');
    }

    root.innerHTML = html.join('\n');

    var searchEl = document.getElementById('catalogSearchInput');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        viewState.searchQuery = this.value;
        render(root);
        var next = document.getElementById('catalogSearchInput');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
    }

    var filterEl = document.getElementById('catalogStatusFilter');
    if (filterEl) {
      filterEl.addEventListener('change', function () {
        viewState.statusFilter = this.value;
        render(root);
      });
    }

    root.querySelectorAll('[data-open-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.level = 'topics';
        viewState.selectedGroupId = btn.getAttribute('data-open-group');
        render(root);
      });
    });

    root.querySelectorAll('[data-open-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openTopic(btn.getAttribute('data-open-topic'));
        render(root);
      });
    });
  }

  function renderGroupTopics(root, state, groups, topics, docs) {
    var group = getGroupById(viewState.selectedGroupId) || groups[0];
    var groupTopics = topics.filter(function (t) { return t.groupId === group.id; });

    // Group lessons by chapter
    var chapters = [];
    var chapMap = {};
    groupTopics.forEach(function (t) {
      var ch = t.chapter || 'Chương mục SGK';
      if (!chapMap[ch]) {
        chapMap[ch] = { title: ch, lessons: [] };
        chapters.push(chapMap[ch]);
      }
      chapMap[ch].lessons.push(t);
    });

    var html = [];
    html.push('<div class="breadcrumb">');
    html.push('  <button type="button" id="bcHome">Mục lục SGK</button>');
    html.push('  <span class="sep">›</span>');
    html.push('  <strong>' + window.UI.escapeHtml(group.name) + '</strong>');
    html.push('</div>');

    html.push('<div class="page-header">');
    html.push('  <div>');
    html.push('    <h1>' + group.icon + ' ' + window.UI.escapeHtml(group.name) + ' — Kết nối tri thức</h1>');
    html.push('    <p>' + window.UI.escapeHtml(group.description) + '</p>');
    html.push('  </div>');
    html.push('  <div style="display:flex; gap:8px; flex-wrap:wrap;">');
    if (group.sgkUrl) {
      html.push('    <a href="' + window.UI.escapeHtml(group.sgkUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm">📄 Mở file PDF SGK gốc</a>');
    }
    html.push('    <button type="button" class="btn btn-outline-light btn-sm" id="backToGroupsBtn">← Chọn tập khác</button>');
    html.push('  </div>');
    html.push('</div>');

    chapters.forEach(function (chap) {
      html.push('<div class="card" style="margin-bottom:20px;">');
      html.push('  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:14px; padding-bottom:10px; border-bottom:2px solid var(--ice);">');
      html.push('    <h2 style="margin:0; font-size:18px; color:var(--navy);">' + window.UI.escapeHtml(chap.title) + '</h2>');
      html.push('    <span class="badge badge-steel">' + chap.lessons.length + ' bài học</span>');
      html.push('  </div>');
      html.push('  <div class="grid-3">');

      chap.lessons.forEach(function (t) {
        var st = state.topicStatuses[t.id] || 'not_started';
        var stInfo = getStatusLabel(st);
        var tDocs = docs.filter(function (d) { return d.topicId === t.id; });
        var vCount = (t.videos || []).length;
        var isFav = window.Store.isFavorite('topic', t.id);

        html.push('    <div class="card-muted topic-card">');
        html.push('      <div>');
        html.push('        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">');
        html.push('          <span class="badge badge-steel">Bài ' + (t.lessonNumber || '') + '</span>');
        html.push('          <span class="badge ' + stInfo.cls + '">' + stInfo.text + '</span>');
        html.push('        </div>');
        html.push('        <h3>' + window.UI.escapeHtml(t.name) + '</h3>');
        html.push('        <p style="margin:8px 0 10px; font-size:13px; color:var(--text-muted);">' + window.UI.escapeHtml(t.summary) + '</p>');
        if (t.formulas && t.formulas[0]) {
          html.push('        <div class="formula-box">' + window.UI.escapeHtml(t.formulas[0]) + '</div>');
        }
        html.push('      </div>');
        html.push('      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-top:10px; border-top:1px solid var(--border);">');
        html.push('        <span style="font-size:12px; color:var(--text-muted);">🎥 ' + vCount + ' video · 📄 ' + tDocs.length + ' tài liệu</span>');
        html.push('        <div style="display:flex; gap:6px;">');
        html.push('          <button type="button" class="btn btn-outline btn-sm" data-fav-topic="' + t.id + '">' + (isFav ? '★' : '☆') + '</button>');
        html.push('          <button type="button" class="btn btn-primary btn-sm" data-open-topic="' + t.id + '">Học bài này →</button>');
        html.push('        </div>');
        html.push('      </div>');
        html.push('    </div>');
      });

      html.push('  </div>');
      html.push('</div>');
    });

    root.innerHTML = html.join('\n');

    document.getElementById('bcHome').addEventListener('click', function () {
      viewState.level = 'groups';
      render(root);
    });
    document.getElementById('backToGroupsBtn').addEventListener('click', function () {
      viewState.level = 'groups';
      render(root);
    });
    root.querySelectorAll('[data-open-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openTopic(btn.getAttribute('data-open-topic'));
        render(root);
      });
    });
    root.querySelectorAll('[data-fav-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tid = btn.getAttribute('data-fav-topic');
        var topic = topics.find(function (t) { return t.id === tid; });
        var added = window.Store.toggleFavorite({
          kind: 'topic',
          id: tid,
          title: topic.name,
          route: '#catalog',
          meta: group.shortName + ' · ' + (topic.chapter || '')
        });
        window.UI.toast(added ? 'Đã thêm bài học vào Yêu thích.' : 'Đã bỏ khỏi Yêu thích.', 'success');
        render(root);
      });
    });
  }

  function renderTopicDetail(root, state, groups, topics, docs) {
    var topic = topics.find(function (t) { return t.id === viewState.selectedTopicId; }) || topics[0];
    var group = getGroupById(topic.groupId) || groups[0];
    var topicDocs = docs.filter(function (d) { return d.topicId === topic.id; });
    var groupSgkDocs = docs.filter(function (d) { return d.groupId === group.id && d.externalUrl && d.topicId !== topic.id; });
    var allRelatedDocs = topicDocs.concat(groupSgkDocs);
    var status = state.topicStatuses[topic.id] || 'not_started';
    var isFavTopic = window.Store.isFavorite('topic', topic.id);

    var html = [];
    html.push('<div class="breadcrumb">');
    html.push('  <button type="button" id="bcHome">Mục lục SGK</button>');
    html.push('  <span class="sep">›</span>');
    html.push('  <button type="button" id="bcGroup">' + window.UI.escapeHtml(group.name) + '</button>');
    html.push('  <span class="sep">›</span>');
    html.push('  <span>' + window.UI.escapeHtml(topic.chapter || '') + '</span>');
    html.push('  <span class="sep">›</span>');
    html.push('  <strong>' + window.UI.escapeHtml(topic.name) + '</strong>');
    html.push('</div>');

    // Lesson header card
    html.push('<div class="card" style="margin-bottom:20px;">');
    html.push('  <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:14px;">');
    html.push('    <div style="flex:1; min-width:260px;">');
    html.push('      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:6px;">');
    html.push('        <span class="badge badge-steel">' + window.UI.escapeHtml(group.name) + '</span>');
    html.push('        <span class="badge">' + window.UI.escapeHtml(topic.chapter || '') + '</span>');
    html.push('      </div>');
    html.push('      <h1 style="margin:6px 0; color:var(--navy); font-size:24px;">' + window.UI.escapeHtml(topic.name) + '</h1>');
    html.push('      <p style="margin:0; color:var(--text-muted);">' + window.UI.escapeHtml(topic.summary) + '</p>');
    html.push('    </div>');
    html.push('    <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">');
    if (group.sgkUrl) {
      html.push('      <a href="' + window.UI.escapeHtml(group.sgkUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">📄 Mở PDF SGK</a>');
    }
    html.push('      <select class="select" id="topicStatusSelect" style="width:auto; min-width:170px;">');
    html.push('        <option value="not_started"' + (status === 'not_started' ? ' selected' : '') + '>Trạng thái: Chưa học</option>');
    html.push('        <option value="in_progress"' + (status === 'in_progress' ? ' selected' : '') + '>Trạng thái: Đang ôn tập</option>');
    html.push('        <option value="completed"' + (status === 'completed' ? ' selected' : '') + '>Trạng thái: Đã hoàn thành</option>');
    html.push('      </select>');
    html.push('      <button type="button" class="btn btn-outline btn-sm" id="favTopicBtn">' + (isFavTopic ? '★ Đã yêu thích' : '☆ Yêu thích') + '</button>');
    html.push('    </div>');
    html.push('  </div>');
    html.push('</div>');

    // Full-width 2-column lesson workspace
    html.push('<div class="lesson-workspace">');

    // LEFT: Theory, Formulas & Exercises (SGK + External)
    html.push('  <div style="display:flex; flex-direction:column; gap:18px;">');

    html.push('    <div class="card">');
    html.push('      <h2 style="margin-top:0; font-size:18px; color:var(--navy);">📖 Lý thuyết SGK & Kiến thức trọng tâm</h2>');
    if (topic.theory) {
      html.push('      <div class="card-muted" style="margin-bottom:14px; font-size:14px;">' + window.UI.formatMarkdown(topic.theory) + '</div>');
    }
    if (topic.formulas && topic.formulas.length) {
      html.push('      <div style="display:grid; gap:10px;">');
      html.push('        <strong style="color:var(--navy); font-size:14px;">Công thức cần nhớ:</strong>');
      topic.formulas.forEach(function (f) {
        html.push('        <div class="formula-box">' + window.UI.escapeHtml(f) + '</div>');
      });
      html.push('      </div>');
    }
    html.push('    </div>');

    html.push('    <div class="card">');
    html.push('      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">');
    html.push('        <h2 style="margin:0; font-size:18px; color:var(--navy);">✍️ Bài tập SGK & Tài liệu tham khảo</h2>');
    html.push('        <button type="button" class="btn btn-primary btn-sm" id="practiceThisLessonBtn">Luyện 15 câu trắc nghiệm bài này →</button>');
    html.push('      </div>');
    if (topic.sgkExercises && topic.sgkExercises.length) {
      html.push('      <div style="display:grid; gap:10px; margin-bottom:14px;">');
      topic.sgkExercises.forEach(function (exItem, idx) {
        html.push('        <div class="card-muted" style="padding:12px 14px; font-size:14px;"><strong>Dạng ' + (idx + 1) + ':</strong> ' + window.UI.escapeHtml(exItem) + '</div>');
      });
      html.push('      </div>');
    }

    html.push('      <h3 style="margin:12px 0 8px; font-size:15px; color:var(--navy);">Tài liệu đính kèm (' + allRelatedDocs.length + ')</h3>');
    if (allRelatedDocs.length === 0) {
      html.push('      <p style="color:var(--text-muted); font-size:13px;">Chưa có tài liệu riêng cho bài này. Bạn có thể kéo-thả tài liệu vào khung bên dưới.</p>');
    } else {
      html.push('      <div class="doc-list">');
      allRelatedDocs.forEach(function (doc) {
        var isDocFav = window.Store.isFavorite('doc', doc.id);
        html.push('        <div class="doc-item">');
        html.push('          <div class="doc-item-main">');
        html.push('            <span class="doc-ext">' + window.UI.escapeHtml(doc.ext) + '</span>');
        html.push('            <div>');
        html.push('              <div style="font-weight:600; color:var(--navy); word-break:break-word;">' + window.UI.escapeHtml(doc.title) + '</div>');
        html.push('              <div class="doc-meta">' + window.UI.escapeHtml(doc.sizeText) + ' · ' + window.UI.escapeHtml(doc.uploader || 'Giáo viên') + '</div>');
        html.push('            </div>');
        html.push('          </div>');
        html.push('          <div class="doc-actions">');
        if (doc.externalUrl) {
          html.push('            <a href="' + window.UI.escapeHtml(doc.externalUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" data-open-ext-doc="' + doc.id + '">Mở Google Drive ↗</a>');
        } else {
          html.push('            <button type="button" class="btn btn-primary btn-sm" data-preview-doc="' + doc.id + '">Xem trước</button>');
          html.push('            <button type="button" class="btn btn-outline btn-sm" data-download-doc="' + doc.id + '">Tải xuống</button>');
        }
        html.push('            <button type="button" class="btn btn-outline btn-sm" data-fav-doc="' + doc.id + '">' + (isDocFav ? '★' : '☆') + '</button>');
        if (!doc.externalUrl) {
          html.push('            <button type="button" class="btn btn-danger btn-sm" data-delete-doc="' + doc.id + '">Xóa</button>');
        }
        html.push('          </div>');
        html.push('        </div>');
      });
      html.push('      </div>');
    }
    html.push('    </div>');

    // Drag & Drop Upload
    html.push('    <div class="card">');
    html.push('      <h3 style="margin-top:0; color:var(--navy); font-size:16px;">Tải lên Tài liệu mới vào bài học</h3>');
    html.push('      <div class="dropzone" id="docDropzone" tabindex="0">');
    html.push('        <div style="font-size:26px; margin-bottom:4px;">📤</div>');
    html.push('        <strong>Kéo và thả tệp vào đây, hoặc bấm để chọn tệp</strong>');
    html.push('        <div style="font-size:13px; color:var(--text-muted); margin-top:4px;">PDF, DOCX, DOC, PNG, JPG, TXT, MD (tối đa 10 MB/tệp)</div>');
    html.push('        <input type="file" id="docFileInput" multiple accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.txt,.md" hidden>');
    html.push('      </div>');
    html.push('    </div>');

    html.push('  </div>'); // end left column

    // RIGHT: Video Lectures (Thầy Nguyễn Phan Tiến & Trung Anh Siêu Nhân)
    html.push('  <div style="display:flex; flex-direction:column; gap:18px;">');
    html.push('    <div class="card">');
    html.push('      <h2 style="margin-top:0; font-size:18px; color:var(--navy);">🎥 Video Bài Giảng Liên Quan</h2>');
    html.push('      <p style="font-size:13px; color:var(--text-muted); margin-top:0;">Tuyển chọn video giảng dạy chuẩn SGK Kết nối tri thức từ kênh <strong>Thầy Nguyễn Phan Tiến</strong> và <strong>Trung Anh Siêu Nhân</strong>.</p>');

    var videos = topic.videos || [];
    if (videos.length === 0) {
      html.push('      <p style="color:var(--text-muted); font-size:13px;">Chưa có video gắn cho bài học này.</p>');
    } else {
      html.push('      <div style="display:grid; gap:12px;">');
      videos.forEach(function (v, vIdx) {
        var embedOpen = viewState.activeEmbedId === (topic.id + '_' + vIdx);
        html.push('        <div class="card-muted" style="padding:14px;">');
        html.push('          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">');
        html.push('            <span class="badge badge-steel">' + window.UI.escapeHtml(v.teacher) + '</span>');
        html.push('          </div>');
        html.push('          <div style="font-weight:600; color:var(--navy); font-size:14px; margin-bottom:10px;">' + window.UI.escapeHtml(v.title) + '</div>');
        html.push('          <div style="display:flex; flex-wrap:wrap; gap:8px;">');
        html.push('            <a href="' + window.UI.escapeHtml(v.url) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" data-watch-video="' + vIdx + '">▶ Mở trên YouTube ↗</a>');
        if (v.videoId) {
          html.push('            <button type="button" class="btn btn-outline btn-sm" data-toggle-embed="' + topic.id + '_' + vIdx + '">' + (embedOpen ? 'Ẩn trình phát' : 'Xem nhúng tại đây') + '</button>');
        }
        html.push('          </div>');
        if (embedOpen && v.videoId) {
          html.push('          <div class="video-embed-wrap" style="margin-top:12px;">');
          html.push('            <iframe src="https://www.youtube.com/embed/' + window.UI.escapeHtml(v.videoId) + '" title="' + window.UI.escapeHtml(v.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>');
          html.push('          </div>');
        }
        html.push('        </div>');
      });
      html.push('      </div>');
    }

    html.push('      <div style="margin-top:16px; padding-top:12px; border-top:1px solid var(--ice); display:flex; flex-direction:column; gap:8px;">');
    html.push('        <strong style="font-size:13px; color:var(--navy);">Kênh YouTube chính thức:</strong>');
    html.push('        <div style="display:flex; gap:8px; flex-wrap:wrap;">');
    html.push('          <a href="https://www.youtube.com/@Thay.NguyenPhanTien" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Kênh Thầy Nguyễn Phan Tiến ↗</a>');
    html.push('          <a href="https://www.youtube.com/@TrungAnhSi%C3%AAuNh%C3%A2n" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Kênh Trung Anh Siêu Nhân ↗</a>');
    html.push('        </div>');
    html.push('      </div>');
    html.push('    </div>');
    html.push('  </div>'); // end right column

    html.push('</div>'); // end lesson-workspace

    root.innerHTML = html.join('\n');

    document.getElementById('bcHome').addEventListener('click', function () {
      viewState.level = 'groups';
      render(root);
    });
    document.getElementById('bcGroup').addEventListener('click', function () {
      viewState.level = 'topics';
      render(root);
    });

    document.getElementById('topicStatusSelect').addEventListener('change', function () {
      window.Store.setTopicStatus(topic.id, this.value);
      window.UI.toast('Đã cập nhật trạng thái học tập.', 'success');
    });

    var pracBtn = document.getElementById('practiceThisLessonBtn');
    if (pracBtn) {
      pracBtn.addEventListener('click', function () {
        if (window.PracticeView && typeof window.PracticeView.startWithLesson === 'function') {
          window.PracticeView.startWithLesson(topic.id);
        }
        window.location.hash = '#practice';
      });
    }

    document.getElementById('favTopicBtn').addEventListener('click', function () {
      var added = window.Store.toggleFavorite({
        kind: 'topic',
        id: topic.id,
        title: topic.name,
        route: '#catalog',
        meta: group.shortName + ' · ' + (topic.chapter || '')
      });
      window.UI.toast(added ? 'Đã lưu vào Yêu thích.' : 'Đã xóa khỏi Yêu thích.', 'success');
      render(root);
    });

    root.querySelectorAll('[data-toggle-embed]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-toggle-embed');
        viewState.activeEmbedId = (viewState.activeEmbedId === key) ? null : key;
        var idx = Number(key.split('_').pop());
        var vid = (topic.videos || [])[idx];
        if (vid && viewState.activeEmbedId === key) {
          window.Store.recordHistory({
            kind: 'video',
            id: topic.id + '_' + idx,
            title: vid.title,
            route: '#catalog',
            meta: 'Video · ' + vid.teacher
          });
        }
        render(root);
      });
    });

    root.querySelectorAll('[data-watch-video]').forEach(function (link) {
      link.addEventListener('click', function () {
        var idx = Number(link.getAttribute('data-watch-video'));
        var vid = (topic.videos || [])[idx];
        if (vid) {
          window.Store.recordHistory({
            kind: 'video',
            id: topic.id + '_' + idx,
            title: vid.title,
            route: '#catalog',
            meta: 'Video · ' + vid.teacher
          });
        }
      });
    });

    root.querySelectorAll('[data-open-ext-doc]').forEach(function (link) {
      link.addEventListener('click', function () {
        var doc = docs.find(function (d) { return d.id === link.getAttribute('data-open-ext-doc'); });
        if (doc) {
          window.Store.recordHistory({
            kind: 'doc',
            id: doc.id,
            title: doc.title,
            route: '#catalog',
            meta: 'SGK PDF · ' + group.shortName
          });
        }
      });
    });

    // Document preview
    root.querySelectorAll('[data-preview-doc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var doc = docs.find(function (d) { return d.id === btn.getAttribute('data-preview-doc'); });
        if (!doc) return;
        window.Store.recordHistory({
          kind: 'doc',
          id: doc.id,
          title: doc.title,
          route: '#catalog',
          meta: 'Tài liệu · ' + topic.name
        });

        var bodyHtml = '';
        if (doc.dataUrl && doc.ext && /^(PNG|JPG|JPEG|WEBP)$/i.test(doc.ext)) {
          bodyHtml = '<img src="' + doc.dataUrl + '" alt="' + window.UI.escapeHtml(doc.title) + '" style="max-width:100%; border-radius:8px;">';
        } else {
          bodyHtml = '<div style="margin-bottom:10px; font-size:13px; color:var(--text-muted);">' +
            'Bài học: <strong>' + window.UI.escapeHtml(topic.name) + '</strong> · Dung lượng: ' + window.UI.escapeHtml(doc.sizeText) +
            '</div>' +
            '<div class="card-muted">' + window.UI.formatMarkdown(doc.content || 'Tài liệu đã được tải lên hệ thống.') + '</div>';
        }
        window.UI.openModal({
          title: 'Xem trước: ' + doc.title,
          bodyHtml: bodyHtml
        });
      });
    });

    // Document download
    root.querySelectorAll('[data-download-doc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var doc = docs.find(function (d) { return d.id === btn.getAttribute('data-download-doc'); });
        if (!doc) return;
        var a = document.createElement('a');
        if (doc.dataUrl) {
          a.href = doc.dataUrl;
          a.download = doc.title;
        } else {
          var blob = new Blob([doc.title + '\n\n' + (doc.content || '')], { type: 'text/plain;charset=utf-8' });
          a.href = URL.createObjectURL(blob);
          a.download = doc.title.replace(/\.(pdf|docx)$/i, '.txt');
        }
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.UI.toast('Đang tải xuống ' + doc.title, 'success');
      });
    });

    // Favorite document
    root.querySelectorAll('[data-fav-doc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var doc = docs.find(function (d) { return d.id === btn.getAttribute('data-fav-doc'); });
        if (!doc) return;
        var added = window.Store.toggleFavorite({
          kind: 'doc',
          id: doc.id,
          title: doc.title,
          route: '#catalog',
          meta: 'Tài liệu · ' + topic.name
        });
        window.UI.toast(added ? 'Đã thêm tài liệu vào Yêu thích.' : 'Đã bỏ khỏi Yêu thích.', 'success');
        render(root);
      });
    });

    // Delete document
    root.querySelectorAll('[data-delete-doc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-delete-doc');
        window.Store.deleteDocument(id);
        window.UI.toast('Đã xóa tài liệu khỏi bài học.', 'success');
        render(root);
      });
    });

    // Upload drag & drop
    var dropzone = document.getElementById('docDropzone');
    var fileInput = document.getElementById('docFileInput');

    function handleFiles(fileList) {
      var files = Array.prototype.slice.call(fileList || []);
      if (files.length === 0) return;

      files.forEach(function (file) {
        var ext = (file.name.split('.').pop() || '').toLowerCase();
        if (ALLOWED_EXTS.indexOf(ext) === -1) {
          window.UI.toast('Định dạng không hỗ trợ: ' + file.name, 'error');
          return;
        }
        if (file.size > MAX_FILE_BYTES) {
          window.UI.toast('Tệp vượt quá 10 MB: ' + file.name, 'error');
          return;
        }

        var user = window.Store.getState().user;
        var uploader = user ? user.name : 'Học sinh / Giáo viên';
        var today = new Date().toISOString().slice(0, 10);

        var reader = new FileReader();
        reader.onload = function () {
          var isText = (ext === 'txt' || ext === 'md');
          var newDoc = {
            id: 'doc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            topicId: topic.id,
            groupId: group.id,
            title: file.name,
            ext: ext.toUpperCase(),
            sizeText: formatBytes(file.size),
            sizeBytes: file.size,
            uploadedAt: today,
            uploader: uploader,
            content: isText ? String(reader.result || '') : ('Tài liệu ' + ext.toUpperCase() + ' tải lên cho ' + topic.name + ' (' + formatBytes(file.size) + ').'),
            dataUrl: isText ? null : (file.size <= 1500000 ? reader.result : null)
          };
          window.Store.addDocument(newDoc);
          window.UI.toast('Đã tải lên: ' + file.name, 'success');
          render(root);
        };

        if (ext === 'txt' || ext === 'md') {
          reader.readAsText(file, 'UTF-8');
        } else {
          reader.readAsDataURL(file);
        }
      });
    }

    dropzone.addEventListener('click', function () { fileInput.click(); });
    fileInput.addEventListener('change', function () { handleFiles(this.files); });
    dropzone.addEventListener('dragover', function (e) {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', function () {
      dropzone.classList.remove('dragover');
    });
    dropzone.addEventListener('drop', function (e) {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      handleFiles(e.dataTransfer.files);
    });
  }

  return {
    render: render,
    openTopic: openTopic
  };
})();
