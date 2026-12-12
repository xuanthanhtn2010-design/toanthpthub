window.ForumView = (function () {
  var viewState = {
    mode: 'boxes', // 'boxes' | 'category' | 'thread' | 'new_thread'
    categoryId: null,
    threadId: null,
    sortBy: 'pinned_latest', // 'pinned_latest' | 'likes' | 'views'
    searchQuery: '',
    quoteAuthor: '',
    quoteText: ''
  };

  var LATEX_SNIPPETS = [
    { label: '$...$', insert: '$ $' },
    { label: 'Phân số', insert: '$\\frac{a}{b}$' },
    { label: 'Tích phân', insert: '$\\int_{a}^{b} f(x)\\,dx$' },
    { label: 'Căn bậc hai', insert: '$\\sqrt{x}$' },
    { label: 'ℝ', insert: '$\\mathbb{R}$' },
    { label: 'Vectơ', insert: '$\\vec{u}=(a;b;c)$' },
    { label: 'Khối $$', insert: '\n$$\n\n$$\n' }
  ];

  function getCategoryById(catId) {
    var groups = window.SEED_FORUM.boxGroups || [];
    for (var i = 0; i < groups.length; i++) {
      var found = (groups[i].categories || []).find(function (c) { return c.id === catId; });
      if (found) return found;
    }
    return null;
  }

  function render(root) {
    var state = window.Store.getState();
    if (viewState.mode === 'thread' && viewState.threadId) {
      renderThreadDetail(root, state);
    } else if (viewState.mode === 'category' && viewState.categoryId) {
      renderCategoryThreads(root, state);
    } else if (viewState.mode === 'new_thread') {
      renderNewThreadForm(root, state);
    } else {
      renderBoxOverview(root, state);
    }
    window.UI.renderMath(root);
  }

  function openThread(threadId) {
    var th = (window.Store.getState().forumThreads || []).find(function (t) { return t.id === threadId; });
    if (!th) return;
    viewState.mode = 'thread';
    viewState.categoryId = th.categoryId;
    viewState.threadId = th.id;
    viewState.quoteAuthor = '';
    viewState.quoteText = '';
    window.Store.incrementThreadView(th.id);
    var cat = getCategoryById(th.categoryId);
    window.Store.recordHistory({
      kind: 'thread',
      id: th.id,
      title: th.title,
      route: '#forum',
      meta: 'Diễn đàn · ' + (cat ? cat.name : '')
    });
  }

  function renderBoxOverview(root, state) {
    var threads = state.forumThreads || [];
    var groups = window.SEED_FORUM.boxGroups || [];

    var html = [];
    html.push('<div class="page-header">');
    html.push('  <div>');
    html.push('    <h1>Diễn đàn Toán học THPTQG</h1>');
    html.push('    <p>Cấu trúc chuyên mục thảo luận Toán học chuẩn LaTeX: hỏi bài khó, chia sẻ lời giải hay và trao đổi phương pháp ôn thi.</p>');
    html.push('  </div>');
    html.push('  <button type="button" class="btn btn-outline-light" id="newThreadTopBtn">+ Tạo chủ đề mới</button>');
    html.push('</div>');

    groups.forEach(function (grp) {
      html.push('<div class="forum-box-group">');
      html.push('  <div class="forum-box-header">');
      html.push('    <span>' + window.UI.escapeHtml(grp.title) + '</span>');
      html.push('    <span style="font-size:12px; font-weight:400; color:var(--ice);">' + grp.categories.length + ' chuyên mục</span>');
      html.push('  </div>');

      grp.categories.forEach(function (cat) {
        var catThreads = threads.filter(function (t) { return t.categoryId === cat.id; });
        var postCount = catThreads.reduce(function (acc, t) { return acc + (t.posts ? t.posts.length : 0); }, 0);
        var latest = catThreads[0];

        html.push('  <div class="forum-cat-row">');
        html.push('    <div>');
        html.push('      <a href="javascript:void(0)" data-open-cat="' + cat.id + '" style="font-weight:700; font-size:16px; color:var(--navy);">' + window.UI.escapeHtml(cat.name) + '</a>');
        html.push('      <div style="font-size:13px; color:var(--text-muted); margin-top:2px;">' + window.UI.escapeHtml(cat.description) + '</div>');
        html.push('    </div>');
        html.push('    <div style="font-size:13px; color:var(--text-muted);">');
        html.push('      <div><strong>' + catThreads.length + '</strong> chủ đề</div>');
        html.push('      <div><strong>' + postCount + '</strong> bài viết</div>');
        html.push('    </div>');
        html.push('    <div style="font-size:13px;">');
        if (latest) {
          html.push('      <a href="javascript:void(0)" data-open-thread="' + latest.id + '" style="font-weight:600; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">' + window.UI.escapeHtml(latest.title) + '</a>');
          html.push('      <span style="color:var(--text-muted); font-size:12px;">Bởi ' + window.UI.escapeHtml(latest.author) + ' · ' + window.UI.escapeHtml(latest.createdAt) + '</span>');
        } else {
          html.push('      <span style="color:var(--text-muted);">Chưa có bài viết</span>');
        }
        html.push('    </div>');
        html.push('  </div>');
      });
      html.push('</div>');
    });

    root.innerHTML = html.join('\n');

    document.getElementById('newThreadTopBtn').addEventListener('click', function () {
      viewState.mode = 'new_thread';
      render(root);
    });

    root.querySelectorAll('[data-open-cat]').forEach(function (el) {
      el.addEventListener('click', function () {
        viewState.mode = 'category';
        viewState.categoryId = el.getAttribute('data-open-cat');
        viewState.searchQuery = '';
        render(root);
      });
    });

    root.querySelectorAll('[data-open-thread]').forEach(function (el) {
      el.addEventListener('click', function () {
        openThread(el.getAttribute('data-open-thread'));
        render(root);
      });
    });
  }

  function renderCategoryThreads(root, state) {
    var cat = getCategoryById(viewState.categoryId);
    if (!cat) {
      viewState.mode = 'boxes';
      render(root);
      return;
    }

    var q = viewState.searchQuery.trim().toLowerCase();
    var list = (state.forumThreads || []).filter(function (t) {
      if (t.categoryId !== cat.id) return false;
      if (!q) return true;
      return (t.title + ' ' + t.author).toLowerCase().indexOf(q) !== -1;
    }).slice();

    list.sort(function (a, b) {
      if (viewState.sortBy === 'likes') return (b.likes || 0) - (a.likes || 0);
      if (viewState.sortBy === 'views') return (b.views || 0) - (a.views || 0);
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return String(b.createdAt).localeCompare(String(a.createdAt));
    });

    var html = [];
    html.push('<div class="breadcrumb">');
    html.push('  <button type="button" id="forumHomeBc">Diễn đàn</button>');
    html.push('  <span class="sep">›</span>');
    html.push('  <strong>' + window.UI.escapeHtml(cat.name) + '</strong>');
    html.push('</div>');

    html.push('<div class="page-header">');
    html.push('  <div>');
    html.push('    <h1>' + window.UI.escapeHtml(cat.name) + '</h1>');
    html.push('    <p>' + window.UI.escapeHtml(cat.description) + '</p>');
    html.push('  </div>');
    html.push('  <button type="button" class="btn btn-outline-light" id="newThreadCatBtn">+ Tạo chủ đề mới</button>');
    html.push('</div>');

    html.push('<div class="toolbar card">');
    html.push('  <div style="flex:1; min-width:200px;"><input type="search" class="input" id="forumCatSearch" placeholder="Tìm tiêu đề hoặc tác giả..." value="' + window.UI.escapeHtml(viewState.searchQuery) + '"></div>');
    html.push('  <div style="min-width:190px;">');
    html.push('    <select class="select" id="forumCatSort">');
    html.push('      <option value="pinned_latest"' + (viewState.sortBy === 'pinned_latest' ? ' selected' : '') + '>Ghim & Mới nhất</option>');
    html.push('      <option value="likes"' + (viewState.sortBy === 'likes' ? ' selected' : '') + '>Nhiều lượt thích</option>');
    html.push('      <option value="views"' + (viewState.sortBy === 'views' ? ' selected' : '') + '>Nhiều lượt xem</option>');
    html.push('    </select>');
    html.push('  </div>');
    html.push('</div>');

    html.push('<div class="forum-box-group">');
    html.push('  <div class="forum-box-header"><span>Danh sách chủ đề (' + list.length + ')</span></div>');
    if (list.length === 0) {
      html.push('  <div style="padding:20px; color:var(--text-muted);">Chưa có chủ đề phù hợp trong chuyên mục này.</div>');
    } else {
      list.forEach(function (th) {
        html.push('  <div class="thread-row' + (th.pinned ? ' pinned' : '') + '">');
        html.push('    <div style="flex:1; min-width:240px;">');
        html.push('      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin-bottom:4px;">');
        if (th.pinned) html.push('        <span class="badge badge-steel">📌 Ghim</span>');
        html.push('        <a href="javascript:void(0)" data-open-thread="' + th.id + '" style="font-weight:700; font-size:15px; color:var(--navy);">' + window.UI.escapeHtml(th.title) + '</a>');
        html.push('      </div>');
        html.push('      <div style="font-size:12px; color:var(--text-muted);">Tác giả: <strong>' + window.UI.escapeHtml(th.author) + '</strong> · ' + window.UI.escapeHtml(th.createdAt) + '</div>');
        html.push('    </div>');
        html.push('    <div style="display:flex; gap:14px; font-size:13px; color:var(--text-muted);">');
        html.push('      <span>💬 ' + (th.posts ? th.posts.length : 0) + '</span>');
        html.push('      <span>👁 ' + (th.views || 0) + '</span>');
        html.push('      <span>👍 ' + (th.likes || 0) + '</span>');
        html.push('    </div>');
        html.push('  </div>');
      });
    }
    html.push('</div>');

    root.innerHTML = html.join('\n');

    document.getElementById('forumHomeBc').addEventListener('click', function () {
      viewState.mode = 'boxes';
      render(root);
    });
    document.getElementById('newThreadCatBtn').addEventListener('click', function () {
      viewState.mode = 'new_thread';
      render(root);
    });
    document.getElementById('forumCatSearch').addEventListener('input', function () {
      viewState.searchQuery = this.value;
      render(root);
      var el = document.getElementById('forumCatSearch');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.getElementById('forumCatSort').addEventListener('change', function () {
      viewState.sortBy = this.value;
      render(root);
    });
    root.querySelectorAll('[data-open-thread]').forEach(function (el) {
      el.addEventListener('click', function () {
        openThread(el.getAttribute('data-open-thread'));
        render(root);
      });
    });
  }

  function renderLatexEditor(prefix, placeholder) {
    var html = [];
    html.push('<div class="latex-toolbar">');
    LATEX_SNIPPETS.forEach(function (sn, idx) {
      html.push('  <button type="button" class="latex-btn" data-latex-insert="' + prefix + ':' + idx + '">' + window.UI.escapeHtml(sn.label) + '</button>');
    });
    html.push('</div>');
    html.push('<textarea id="' + prefix + 'Textarea" class="textarea" rows="5" placeholder="' + window.UI.escapeHtml(placeholder) + '"></textarea>');
    html.push('<div style="margin-top:8px;">');
    html.push('  <div style="font-size:12px; font-weight:600; color:var(--navy); margin-bottom:4px;">Xem trước công thức KaTeX trực tiếp:</div>');
    html.push('  <div class="card-muted" id="' + prefix + 'Preview" style="min-height:46px;"><em>Nội dung xem trước sẽ hiển thị tại đây...</em></div>');
    html.push('</div>');
    return html.join('\n');
  }

  function bindLatexEditor(root, prefix) {
    var ta = document.getElementById(prefix + 'Textarea');
    var prev = document.getElementById(prefix + 'Preview');
    if (!ta || !prev) return;

    function updatePreview() {
      var val = ta.value.trim();
      prev.innerHTML = val ? window.UI.formatMarkdown(val) : '<em>Nội dung xem trước sẽ hiển thị tại đây...</em>';
      window.UI.renderMath(prev);
    }

    ta.addEventListener('input', updatePreview);

    root.querySelectorAll('[data-latex-insert^="' + prefix + ':"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-latex-insert').split(':')[1]);
        var snip = LATEX_SNIPPETS[idx] ? LATEX_SNIPPETS[idx].insert : '';
        var start = ta.selectionStart || 0;
        var end = ta.selectionEnd || 0;
        ta.value = ta.value.slice(0, start) + snip + ta.value.slice(end);
        ta.focus();
        ta.setSelectionRange(start + snip.length, start + snip.length);
        updatePreview();
      });
    });
  }

  function renderThreadDetail(root, state) {
    var th = (state.forumThreads || []).find(function (t) { return t.id === viewState.threadId; });
    if (!th) {
      viewState.mode = 'boxes';
      render(root);
      return;
    }
    var cat = getCategoryById(th.categoryId);
    var isFav = window.Store.isFavorite('thread', th.id);

    var html = [];
    html.push('<div class="breadcrumb">');
    html.push('  <button type="button" id="forumHomeBc">Diễn đàn</button>');
    html.push('  <span class="sep">›</span>');
    html.push('  <button type="button" id="forumCatBc">' + window.UI.escapeHtml(cat ? cat.name : 'Chuyên mục') + '</button>');
    html.push('  <span class="sep">›</span>');
    html.push('  <span>Chủ đề</span>');
    html.push('</div>');

    html.push('<div class="card" style="margin-bottom:18px;">');
    html.push('  <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:12px;">');
    html.push('    <div>');
    if (th.pinned) html.push('      <span class="badge badge-steel" style="margin-bottom:6px;">📌 Chủ đề được ghim</span>');
    html.push('      <h1 style="margin:4px 0 6px; font-size:22px; color:var(--navy);">' + window.UI.escapeHtml(th.title) + '</h1>');
    html.push('      <div style="font-size:13px; color:var(--text-muted);">Đăng bởi <strong>' + window.UI.escapeHtml(th.author) + '</strong> · ' + window.UI.escapeHtml(th.createdAt) + ' · 👁 ' + (th.views || 0) + ' lượt xem</div>');
    html.push('    </div>');
    html.push('    <div style="display:flex; gap:8px;">');
    html.push('      <button type="button" class="btn btn-outline btn-sm" id="likeThreadBtn">👍 Thích (' + (th.likes || 0) + ')</button>');
    html.push('      <button type="button" class="btn btn-outline btn-sm" id="favThreadBtn">' + (isFav ? '★ Đã thích' : '☆ Yêu thích') + '</button>');
    html.push('    </div>');
    html.push('  </div>');
    html.push('</div>');

    // Posts
    (th.posts || []).forEach(function (p, idx) {
      html.push('<div class="post-card">');
      html.push('  <div class="post-header">');
      html.push('    <div><strong>#' + (idx + 1) + ' · ' + window.UI.escapeHtml(p.author) + '</strong> <span class="badge">' + window.UI.escapeHtml(p.role || 'Thành viên') + '</span></div>');
      html.push('    <div style="color:var(--text-muted);">' + window.UI.escapeHtml(p.createdAt) + '</div>');
      html.push('  </div>');
      html.push('  <div class="post-body">');
      if (p.quoteText) {
        html.push('    <div class="quote-block"><strong>Trích dẫn từ ' + window.UI.escapeHtml(p.quoteAuthor || 'Thành viên') + ':</strong><br>' + window.UI.formatMarkdown(p.quoteText) + '</div>');
      }
      html.push('    <div>' + window.UI.formatMarkdown(p.content) + '</div>');
      if (p.imageDataUrl) {
        html.push('    <div style="margin-top:10px;"><img src="' + p.imageDataUrl + '" alt="Ảnh bài giải đính kèm" style="max-width:100%; max-height:360px; border-radius:8px; border:1px solid var(--ice);"></div>');
      }
      html.push('    <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:12px;">');
      html.push('      <button type="button" class="btn btn-outline btn-sm" data-like-post="' + p.id + '">👍 Thích (' + (p.likes || 0) + ')</button>');
      html.push('      <button type="button" class="btn btn-outline btn-sm" data-quote-post="' + p.id + '">❝ Trích dẫn (Quote)</button>');
      html.push('    </div>');
      html.push('  </div>');
      html.push('</div>');
    });

    // Reply box
    html.push('<div class="card" id="replyBoxCard">');
    html.push('  <h3 style="margin-top:0; color:var(--navy);">Trả lời chủ đề</h3>');
    if (viewState.quoteText) {
      html.push('  <div class="quote-block" style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">');
      html.push('    <div><strong>Đang trích dẫn ' + window.UI.escapeHtml(viewState.quoteAuthor) + ':</strong> ' + window.UI.escapeHtml(viewState.quoteText.slice(0, 140)) + '</div>');
      html.push('    <button type="button" class="btn btn-outline btn-sm" id="clearQuoteBtn">Bỏ trích dẫn</button>');
      html.push('  </div>');
    }
    html.push(renderLatexEditor('reply', 'Nhập lời giải hoặc câu hỏi thảo luận (dùng $...$ cho công thức Toán)...'));
    html.push('  <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-top:12px;">');
    html.push('    <label style="font-size:13px; color:var(--text-muted);">Đính kèm ảnh bài làm (tùy chọn): <input type="file" id="replyImageInput" accept="image/*"></label>');
    html.push('    <button type="button" class="btn btn-primary" id="submitReplyBtn">Gửi trả lời</button>');
    html.push('  </div>');
    html.push('</div>');

    root.innerHTML = html.join('\n');
    bindLatexEditor(root, 'reply');

    document.getElementById('forumHomeBc').addEventListener('click', function () {
      viewState.mode = 'boxes';
      render(root);
    });
    document.getElementById('forumCatBc').addEventListener('click', function () {
      viewState.mode = 'category';
      viewState.categoryId = th.categoryId;
      render(root);
    });
    document.getElementById('likeThreadBtn').addEventListener('click', function () {
      window.Store.toggleThreadLike(th.id);
      render(root);
    });
    document.getElementById('favThreadBtn').addEventListener('click', function () {
      var added = window.Store.toggleFavorite({
        kind: 'thread',
        id: th.id,
        title: th.title,
        route: '#forum',
        meta: 'Diễn đàn · ' + (cat ? cat.name : '')
      });
      window.UI.toast(added ? 'Đã thêm bài viết vào Yêu thích.' : 'Đã xóa khỏi Yêu thích.', 'success');
      render(root);
    });

    root.querySelectorAll('[data-like-post]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.Store.togglePostLike(th.id, btn.getAttribute('data-like-post'));
        render(root);
      });
    });

    root.querySelectorAll('[data-quote-post]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-quote-post');
        var p = th.posts.find(function (x) { return x.id === pid; });
        if (!p) return;
        viewState.quoteAuthor = p.author;
        viewState.quoteText = p.content;
        render(root);
        var box = document.getElementById('replyBoxCard');
        if (box) box.scrollIntoView({ behavior: 'smooth' });
      });
    });

    var clrQuote = document.getElementById('clearQuoteBtn');
    if (clrQuote) {
      clrQuote.addEventListener('click', function () {
        viewState.quoteAuthor = '';
        viewState.quoteText = '';
        render(root);
      });
    }

    var replyImageDataUrl = null;
    document.getElementById('replyImageInput').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) { replyImageDataUrl = null; return; }
      if (f.size > 2 * 1024 * 1024) {
        window.UI.toast('Ảnh đính kèm tối đa 2 MB.', 'error');
        this.value = '';
        return;
      }
      var r = new FileReader();
      r.onload = function () { replyImageDataUrl = r.result; };
      r.readAsDataURL(f);
    });

    document.getElementById('submitReplyBtn').addEventListener('click', function () {
      var content = document.getElementById('replyTextarea').value.trim();
      if (!content) {
        window.UI.toast('Vui lòng nhập nội dung trả lời.', 'error');
        return;
      }
      var user = window.Store.getState().user;
      window.Store.addForumPost(th.id, {
        id: 'p_' + Date.now(),
        author: user ? user.name : 'Thành viên khách',
        role: user ? user.role : 'Học sinh',
        createdAt: window.Store.formatNow(),
        quoteAuthor: viewState.quoteAuthor || '',
        quoteText: viewState.quoteText || '',
        content: content,
        imageDataUrl: replyImageDataUrl,
        likes: 0
      });
      viewState.quoteAuthor = '';
      viewState.quoteText = '';
      window.UI.toast('Đã đăng bài trả lời.', 'success');
      render(root);
    });
  }

  function renderNewThreadForm(root) {
    var groups = window.SEED_FORUM.boxGroups || [];
    var allCats = [];
    groups.forEach(function (g) {
      (g.categories || []).forEach(function (c) { allCats.push(c); });
    });

    var html = [];
    html.push('<div class="toolbar">');
    html.push('  <button type="button" class="btn btn-outline btn-sm" id="cancelNewThreadBtn">← Quay lại diễn đàn</button>');
    html.push('</div>');

    html.push('<div class="card">');
    html.push('  <h1 style="margin-top:0; color:var(--navy); font-size:22px;">Tạo Chủ đề Thảo luận Mới</h1>');
    html.push('  <div class="form-row">');
    html.push('    <div class="form-group">');
    html.push('      <label for="newThreadCat">Chuyên mục</label>');
    html.push('      <select id="newThreadCat" class="select">');
    allCats.forEach(function (c) {
      html.push('        <option value="' + c.id + '"' + (c.id === viewState.categoryId ? ' selected' : '') + '>' + window.UI.escapeHtml(c.name) + '</option>');
    });
    html.push('      </select>');
    html.push('    </div>');
    html.push('    <div class="form-group">');
    html.push('      <label for="newThreadTitle">Tiêu đề chủ đề (hỗ trợ $LaTeX$)</label>');
    html.push('      <input type="text" id="newThreadTitle" class="input" placeholder="VD: Hỏi bài nguyên hàm $\\int x e^x dx$">');
    html.push('    </div>');
    html.push('  </div>');

    html.push('  <div class="form-group">');
    html.push('    <label>Nội dung câu hỏi / bài viết</label>');
    html.push(renderLatexEditor('newThread', 'Trình bày đề bài hoặc phần bạn đang thắc mắc...'));
    html.push('  </div>');

    html.push('  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">');
    html.push('    <label style="font-size:13px; color:var(--text-muted);">Đính kèm ảnh đề bài (tùy chọn): <input type="file" id="newThreadImg" accept="image/*"></label>');
    html.push('    <button type="button" class="btn btn-primary" id="publishThreadBtn">Đăng chủ đề</button>');
    html.push('  </div>');
    html.push('</div>');

    root.innerHTML = html.join('\n');
    bindLatexEditor(root, 'newThread');

    document.getElementById('cancelNewThreadBtn').addEventListener('click', function () {
      viewState.mode = viewState.categoryId ? 'category' : 'boxes';
      render(root);
    });

    var newThreadImgUrl = null;
    document.getElementById('newThreadImg').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) { newThreadImgUrl = null; return; }
      var r = new FileReader();
      r.onload = function () { newThreadImgUrl = r.result; };
      r.readAsDataURL(f);
    });

    document.getElementById('publishThreadBtn').addEventListener('click', function () {
      var catId = document.getElementById('newThreadCat').value;
      var title = document.getElementById('newThreadTitle').value.trim();
      var content = document.getElementById('newThreadTextarea').value.trim();
      if (!title || !content) {
        window.UI.toast('Vui lòng nhập đầy đủ tiêu đề và nội dung.', 'error');
        return;
      }
      var user = window.Store.getState().user;
      var newId = 'th_' + Date.now();
      window.Store.addForumThread({
        id: newId,
        categoryId: catId,
        title: title,
        author: user ? user.name : 'Thành viên khách',
        authorEmail: user ? user.email : '',
        createdAt: window.Store.formatNow(),
        pinned: false,
        views: 1,
        likes: 0,
        posts: [
          {
            id: 'p_' + Date.now(),
            author: user ? user.name : 'Thành viên khách',
            role: user ? user.role : 'Học sinh',
            createdAt: window.Store.formatNow(),
            content: content,
            imageDataUrl: newThreadImgUrl,
            likes: 0
          }
        ]
      });
      window.UI.toast('Đã đăng chủ đề mới lên diễn đàn.', 'success');
      openThread(newId);
      render(root);
    });
  }

  return {
    render: render,
    openThread: openThread
  };
})();
