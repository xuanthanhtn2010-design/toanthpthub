window.AccountView = (function () {
  var authMode = 'register'; // 'register' | 'login'
  var librarySection = 'all'; // 'all' | 'history' | 'favorites' | 'scores'
  var showEditProfile = false;

  function render(root) {
    var state = window.Store.getState();
    var user = state.user;

    var html = [];
    html.push('<div class="page-header">');
    html.push('  <div>');
    html.push('    <h1>Tài khoản Cá nhân & Thư viện Học tập</h1>');
    html.push('    <p>Mỗi tài khoản liên kết duy nhất với một địa chỉ Gmail (<code>@gmail.com</code>). Lưu trữ toàn bộ lịch sử bài đã đọc, mục ưa thích và bảng điểm kiểm tra thi thử.</p>');
    html.push('  </div>');
    if (user) {
      html.push('  <div style="display:flex; gap:8px; flex-wrap:wrap;">');
      html.push('    <button type="button" class="btn btn-outline-light btn-sm" id="toggleEditProfileBtn">' + (showEditProfile ? 'Đóng chỉnh sửa' : '✏ Chỉnh sửa hồ sơ') + '</button>');
      html.push('    <button type="button" class="btn btn-outline-light btn-sm" id="logoutBtn">Đăng xuất</button>');
      html.push('  </div>');
    }
    html.push('</div>');

    if (!user) {
      html.push(renderAuthSection());
    } else {
      html.push(renderYoutubeProfileBanner(user, state));
      if (showEditProfile) {
        html.push(renderProfileEditForm(user));
      }
      html.push(renderYoutubeLibrary(state));
    }

    root.innerHTML = html.join('\n');
    window.UI.renderMath(root);
    bindEvents(root, state, user);
  }

  function renderAuthSection() {
    var html = [];
    html.push('<div class="auth-grid">');

    // Left: Registration / Login Switch Card
    html.push('  <div class="card">');
    html.push('    <div class="tabs" style="margin-bottom:18px;">');
    html.push('      <button type="button" class="tab-btn' + (authMode === 'register' ? ' active' : '') + '" data-auth-tab="register">Tạo tài khoản mới</button>');
    html.push('      <button type="button" class="tab-btn' + (authMode === 'login' ? ' active' : '') + '" data-auth-tab="login">Đăng nhập Gmail đã tạo</button>');
    html.push('    </div>');

    if (authMode === 'register') {
      html.push('    <h2 style="margin-top:0; color:var(--navy); font-size:19px;">Tạo tài khoản liên kết Gmail</h2>');
      html.push('    <p style="font-size:13px; color:var(--text-muted); margin-top:0;">Bắt buộc sử dụng địa chỉ <strong>@gmail.com</strong>. Mỗi Gmail tương ứng với một thư viện học tập riêng.</p>');
      html.push('    <form id="gmailRegisterForm">');
      html.push('      <div class="form-row">');
      html.push('        <div class="form-group">');
      html.push('          <label for="regEmail">Địa chỉ Gmail liên kết (@gmail.com) *</label>');
      html.push('          <input type="email" id="regEmail" class="input" placeholder="tenban@gmail.com" required>');
      html.push('        </div>');
      html.push('        <div class="form-group">');
      html.push('          <label for="regPassword">Mật khẩu *</label>');
      html.push('          <input type="password" id="regPassword" class="input" placeholder="Tối thiểu 4 ký tự" minlength="4" required>');
      html.push('        </div>');
      html.push('      </div>');
      html.push('      <div class="form-row">');
      html.push('        <div class="form-group">');
      html.push('          <label for="regName">Họ và tên *</label>');
      html.push('          <input type="text" id="regName" class="input" placeholder="Nguyễn Văn A" required>');
      html.push('        </div>');
      html.push('        <div class="form-group">');
      html.push('          <label for="regRole">Vai trò</label>');
      html.push('          <select id="regRole" class="select">');
      html.push('            <option value="Học sinh">Học sinh</option>');
      html.push('            <option value="Giáo viên">Giáo viên</option>');
      html.push('          </select>');
      html.push('        </div>');
      html.push('      </div>');
      html.push('      <div class="form-row">');
      html.push('        <div class="form-group">');
      html.push('          <label for="regGrade">Khối lớp</label>');
      html.push('          <select id="regGrade" class="select">');
      html.push('            <option value="12">Lớp 12 (Ôn thi THPTQG)</option>');
      html.push('            <option value="11">Lớp 11</option>');
      html.push('            <option value="10">Lớp 10</option>');
      html.push('          </select>');
      html.push('        </div>');
      html.push('        <div class="form-group">');
      html.push('          <label for="regSchool">Trường THPT</label>');
      html.push('          <input type="text" id="regSchool" class="input" placeholder="THPT ...">');
      html.push('        </div>');
      html.push('      </div>');
      html.push('      <button type="submit" class="btn btn-primary" style="width:100%;">Tạo tài khoản & Liên kết Gmail</button>');
      html.push('    </form>');
    } else {
      html.push('    <h2 style="margin-top:0; color:var(--navy); font-size:19px;">Đăng nhập bằng Gmail đã đăng ký</h2>');
      html.push('    <form id="gmailLoginForm">');
      html.push('      <div class="form-group">');
      html.push('        <label for="loginEmail">Địa chỉ Gmail (@gmail.com)</label>');
      html.push('        <input type="email" id="loginEmail" class="input" placeholder="tenban@gmail.com" required>');
      html.push('      </div>');
      html.push('      <div class="form-group">');
      html.push('        <label for="loginPassword">Mật khẩu</label>');
      html.push('        <input type="password" id="loginPassword" class="input" placeholder="Nhập mật khẩu" required>');
      html.push('      </div>');
      html.push('      <button type="submit" class="btn btn-primary" style="width:100%;">Đăng nhập vào Thư viện</button>');
      html.push('    </form>');
    }
    html.push('  </div>');

    // Right: Explanation of YouTube-like Library features
    html.push('  <div class="card card-muted" style="display:flex; flex-direction:column; justify-content:center; gap:14px;">');
    html.push('    <h2 style="margin:0; color:var(--navy); font-size:19px;">Thư viện Cá nhân của bạn có gì?</h2>');
    html.push('    <p style="margin:0; font-size:14px; color:var(--text-muted);">Sau khi tạo tài khoản liên kết với Gmail, mục Tài khoản hoạt động như <strong>Thư viện trên YouTube</strong>, tự động lưu trữ theo từng tài khoản:</p>');
    html.push('    <div class="library-feature-item">');
    html.push('      <span class="badge badge-steel">🕒 Lịch sử</span>');
    html.push('      <div><strong>Lịch sử những bài đã đọc</strong><div style="font-size:13px; color:var(--text-muted);">Ghi nhớ các bài học SGK, video bài giảng, tài liệu và đề thi bạn đã xem để mở lại chỉ với 1 cú nhấp.</div></div>');
    html.push('    </div>');
    html.push('    <div class="library-feature-item">');
    html.push('      <span class="badge badge-warning">★ Yêu thích</span>');
    html.push('      <div><strong>Danh sách mục ưa thích</strong><div style="font-size:13px; color:var(--text-muted);">Lưu giữ các bài học trọng tâm, tài liệu PDF và đề thi hay giống danh sách phát cá nhân.</div></div>');
    html.push('    </div>');
    html.push('    <div class="library-feature-item">');
    html.push('      <span class="badge badge-success">📊 Điểm thi</span>');
    html.push('      <div><strong>Điểm kiểm tra khi thi thử</strong><div style="font-size:13px; color:var(--text-muted);">Thống kê điểm số từng lần thi thử THPTQG & luyện tập 15 câu, theo dõi sự tiến bộ qua thời gian.</div></div>');
    html.push('    </div>');
    html.push('  </div>');

    html.push('</div>');
    return html.join('\n');
  }

  function renderYoutubeProfileBanner(user, state) {
    var initials = (user.name || 'U').trim().charAt(0).toUpperCase();
    var avatarHtml = user.avatarUrl
      ? '<img src="' + window.UI.escapeHtml(user.avatarUrl) + '" alt="Avatar">'
      : window.UI.escapeHtml(initials);

    var historyCount = (state.history || []).length;
    var favCount = (state.favorites || []).length;
    var examResults = state.examResults || [];
    var avgScore = examResults.length
      ? (examResults.reduce(function (s, r) { return s + (r.score || 0); }, 0) / examResults.length).toFixed(2)
      : '—';

    var html = [];
    html.push('<div class="card yt-profile-banner" style="margin-bottom:20px;">');
    html.push('  <div class="yt-profile-left">');
    html.push('    <div class="avatar-lg">' + avatarHtml + '</div>');
    html.push('    <div>');
    html.push('      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">');
    html.push('        <h2 style="margin:0; color:var(--navy); font-size:22px;">' + window.UI.escapeHtml(user.name) + '</h2>');
    html.push('        <span class="badge badge-steel">' + window.UI.escapeHtml(user.role || 'Học sinh') + '</span>');
    html.push('        <span class="badge badge-success">✓ Đã liên kết Gmail</span>');
    html.push('      </div>');
    html.push('      <div style="font-size:14px; color:var(--text-muted); margin-top:4px;">📧 ' + window.UI.escapeHtml(user.email) + ' · 🏫 ' + window.UI.escapeHtml(user.school || 'Chưa cập nhật trường') + ' · Khối ' + window.UI.escapeHtml(user.grade || '12') + '</div>');
    html.push('      <div style="font-size:13px; color:var(--navy); margin-top:4px;">Mục tiêu điểm Toán THPTQG: <strong>' + window.UI.escapeHtml(user.targetScore || '9.0') + '</strong></div>');
    html.push('    </div>');
    html.push('  </div>');
    html.push('  <div class="yt-stats-row">');
    html.push('    <div class="yt-stat-box"><strong>' + historyCount + '</strong><span>Bài đã đọc</span></div>');
    html.push('    <div class="yt-stat-box"><strong>' + favCount + '</strong><span>Mục ưa thích</span></div>');
    html.push('    <div class="yt-stat-box"><strong>' + examResults.length + '</strong><span>Lượt kiểm tra</span></div>');
    html.push('    <div class="yt-stat-box"><strong>' + avgScore + '</strong><span>Điểm TB</span></div>');
    html.push('  </div>');
    html.push('</div>');
    return html.join('\n');
  }

  function renderProfileEditForm(user) {
    var html = [];
    html.push('<div class="card" style="margin-bottom:20px;">');
    html.push('  <form id="profileEditForm">');
    html.push('    <h3 style="margin-top:0; font-size:16px; color:var(--navy);">Cập nhật Hồ sơ Cá nhân (' + window.UI.escapeHtml(user.email) + ')</h3>');
    html.push('    <div class="form-row">');
    html.push('      <div class="form-group"><label for="profName">Họ và tên</label><input id="profName" class="input" value="' + window.UI.escapeHtml(user.name || '') + '"></div>');
    html.push('      <div class="form-group"><label for="profAvatar">Link ảnh đại diện (Avatar URL)</label><input id="profAvatar" class="input" value="' + window.UI.escapeHtml(user.avatarUrl || '') + '" placeholder="https://..."></div>');
    html.push('      <div class="form-group"><label for="profDob">Ngày sinh</label><input id="profDob" type="date" class="input" value="' + window.UI.escapeHtml(user.dob || '') + '"></div>');
    html.push('      <div class="form-group"><label for="profSchool">Trường THPT</label><input id="profSchool" class="input" value="' + window.UI.escapeHtml(user.school || '') + '"></div>');
    html.push('      <div class="form-group"><label for="profGrade">Khối lớp</label><input id="profGrade" class="input" value="' + window.UI.escapeHtml(user.grade || '12') + '"></div>');
    html.push('      <div class="form-group"><label for="profGoal">Mục tiêu điểm THPTQG</label><input id="profGoal" class="input" value="' + window.UI.escapeHtml(user.targetScore || '9.0') + '"></div>');
    html.push('    </div>');
    html.push('    <button type="submit" class="btn btn-primary btn-sm">Lưu thay đổi hồ sơ</button>');
    html.push('  </form>');
    html.push('</div>');
    return html.join('\n');
  }

  function renderYoutubeLibrary(state) {
    var history = state.history || [];
    var favorites = state.favorites || [];
    var examResults = state.examResults || [];

    var html = [];
    // Filter pills like YouTube Library sub-navigation
    html.push('<div class="tabs" style="background:var(--white); padding:8px 16px 0; border-radius:var(--radius); border:1px solid var(--ice);">');
    html.push('  <button type="button" class="tab-btn' + (librarySection === 'all' ? ' active' : '') + '" data-lib-sec="all">Thư viện tổng hợp</button>');
    html.push('  <button type="button" class="tab-btn' + (librarySection === 'history' ? ' active' : '') + '" data-lib-sec="history">🕒 Lịch sử đã đọc (' + history.length + ')</button>');
    html.push('  <button type="button" class="tab-btn' + (librarySection === 'favorites' ? ' active' : '') + '" data-lib-sec="favorites">★ Mục ưa thích (' + favorites.length + ')</button>');
    html.push('  <button type="button" class="tab-btn' + (librarySection === 'scores' ? ' active' : '') + '" data-lib-sec="scores">📊 Điểm thi thử (' + examResults.length + ')</button>');
    html.push('</div>');

    // Shelf 1: Lịch sử những bài đã đọc
    if (librarySection === 'all' || librarySection === 'history') {
      html.push('<div class="card yt-shelf" style="margin-bottom:20px;">');
      html.push('  <div class="yt-shelf-header">');
      html.push('    <div><h3 style="margin:0; color:var(--navy);">🕒 Lịch sử những bài đã đọc</h3><span style="font-size:13px; color:var(--text-muted);">Các bài học SGK, video, tài liệu và đề thi bạn đã truy cập</span></div>');
      if (history.length > 0) {
        html.push('    <button type="button" class="btn btn-outline btn-sm" id="clearHistoryBtn">Xóa lịch sử</button>');
      }
      html.push('  </div>');

      if (history.length === 0) {
        html.push('  <p style="color:var(--text-muted); margin:8px 0 0;">Chưa có bài viết hay tài liệu nào trong lịch sử. Hãy mở một bài học ở <strong>Mục lục tài liệu</strong> để bắt đầu.</p>');
      } else {
        var displayHist = (librarySection === 'all') ? history.slice(0, 6) : history;
        html.push('  <div class="yt-card-grid">');
        displayHist.forEach(function (item) {
          var kindLabel = item.kind === 'video' ? '🎥 Video' : (item.kind === 'exam' ? '📝 Đề thi' : (item.kind === 'practice' ? '⚡ Ôn tập' : (item.kind === 'thread' ? '💬 Diễn đàn' : '📖 Bài học')));
          html.push('    <div class="yt-item-card">');
          html.push('      <div class="yt-item-top">');
          html.push('        <span class="badge badge-steel">' + kindLabel + '</span>');
          html.push('        <button type="button" class="yt-remove-btn" data-remove-hist="' + window.UI.escapeHtml(item.kind + '::' + item.id) + '" title="Xóa khỏi lịch sử">&times;</button>');
          html.push('      </div>');
          html.push('      <div class="yt-item-title">' + window.UI.escapeHtml(item.title) + '</div>');
          html.push('      <div class="yt-item-meta">' + window.UI.escapeHtml(item.meta || '') + '<br>Xem lúc: ' + window.UI.escapeHtml(item.viewedAt || '') + '</div>');
          html.push('      <button type="button" class="btn btn-outline btn-sm" style="width:100%;" data-open-item="' + window.UI.escapeHtml(item.kind + ':' + item.id) + '">Mở lại →</button>');
          html.push('    </div>');
        });
        html.push('  </div>');
      }
      html.push('</div>');
    }

    // Shelf 2: Mục ưa thích
    if (librarySection === 'all' || librarySection === 'favorites') {
      html.push('<div class="card yt-shelf" style="margin-bottom:20px;">');
      html.push('  <div class="yt-shelf-header">');
      html.push('    <div><h3 style="margin:0; color:var(--navy);">★ Mục ưa thích đã lưu</h3><span style="font-size:13px; color:var(--text-muted);">Các bài học, tài liệu và đề thi bạn đánh dấu sao</span></div>');
      html.push('  </div>');

      if (favorites.length === 0) {
        html.push('  <p style="color:var(--text-muted); margin:8px 0 0;">Chưa có mục ưa thích nào. Bấm nút <strong>☆ Yêu thích</strong> tại bài học, tài liệu hoặc đề thi để lưu vào đây.</p>');
      } else {
        var displayFavs = (librarySection === 'all') ? favorites.slice(0, 6) : favorites;
        html.push('  <div class="yt-card-grid">');
        displayFavs.forEach(function (item) {
          html.push('    <div class="yt-item-card">');
          html.push('      <div class="yt-item-top">');
          html.push('        <span class="badge badge-warning">★ Yêu thích</span>');
          html.push('        <button type="button" class="yt-remove-btn" data-unfav="' + window.UI.escapeHtml(item.kind + '::' + item.id) + '" title="Bỏ yêu thích">&times;</button>');
          html.push('      </div>');
          html.push('      <div class="yt-item-title">' + window.UI.escapeHtml(item.title) + '</div>');
          html.push('      <div class="yt-item-meta">' + window.UI.escapeHtml(item.meta || '') + '<br>Lưu lúc: ' + window.UI.escapeHtml(item.savedAt || '') + '</div>');
          html.push('      <button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-open-item="' + window.UI.escapeHtml(item.kind + ':' + item.id) + '">Mở mục này →</button>');
          html.push('    </div>');
        });
        html.push('  </div>');
      }
      html.push('</div>');
    }

    // Shelf 3: Điểm kiểm tra khi thi thử
    if (librarySection === 'all' || librarySection === 'scores') {
      html.push('<div class="card yt-shelf">');
      html.push('  <div class="yt-shelf-header">');
      html.push('    <div><h3 style="margin:0; color:var(--navy);">📊 Điểm kiểm tra khi thi thử & Ôn tập</h3><span style="font-size:13px; color:var(--text-muted);">Bảng điểm lưu lại theo tài khoản Gmail sau mỗi lần nộp bài</span></div>');
      html.push('    <a href="#exams" class="btn btn-primary btn-sm">Vào phòng thi thử →</a>');
      html.push('  </div>');

      if (examResults.length === 0) {
        html.push('  <p style="color:var(--text-muted); margin:8px 0 0;">Bạn chưa có điểm kiểm tra nào. Hãy làm bài ở mục <strong>Ôn tập</strong> hoặc <strong>Thi thử & Chấm điểm</strong>.</p>');
      } else {
        html.push('  <div class="doc-list">');
        examResults.forEach(function (r) {
          html.push('    <div class="doc-item">');
          html.push('      <div>');
          html.push('        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">');
          html.push('          <span class="badge ' + (r.isPractice ? 'badge-steel' : 'badge-navy') + '">' + (r.isPractice ? 'Ôn tập 15 câu' : 'Thi thử THPTQG') + '</span>');
          html.push('          <strong style="color:var(--navy);">' + window.UI.escapeHtml(r.examTitle) + '</strong>');
          html.push('        </div>');
          html.push('        <div class="doc-meta">Nộp lúc: ' + window.UI.escapeHtml(r.submittedAt) + (r.elapsedText ? ' · Thời gian: ' + r.elapsedText : '') + ' · Đúng: ' + r.correctCount + '/' + r.totalQuestions + ' · Sai: ' + r.wrongCount + ' · Bỏ trống: ' + r.blankCount + '</div>');
          html.push('      </div>');
          html.push('      <span class="badge ' + (r.score >= 5 ? 'badge-success' : 'badge-danger') + '" style="font-size:15px; padding:6px 12px;">' + r.score.toFixed(2) + ' / 10</span>');
          html.push('    </div>');
        });
        html.push('  </div>');
      }
      html.push('</div>');
    }

    return html.join('\n');
  }

  function bindEvents(root, state, user) {
    root.querySelectorAll('[data-auth-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        authMode = btn.getAttribute('data-auth-tab');
        render(root);
      });
    });

    root.querySelectorAll('[data-lib-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        librarySection = btn.getAttribute('data-lib-sec');
        render(root);
      });
    });

    root.querySelectorAll('[data-open-item]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-open-item').split(':');
        var kind = parts[0];
        var id = parts[1];
        if (kind === 'thread') {
          window.ForumView.openThread(id);
          window.location.hash = '#forum';
        } else if (kind === 'topic') {
          window.CatalogView.openTopic(id);
          window.location.hash = '#catalog';
        } else if (kind === 'video') {
          var topicId = id.replace(/_\d+$/, '');
          window.CatalogView.openTopic(topicId);
          window.location.hash = '#catalog';
        } else if (kind === 'exam') {
          window.location.hash = '#exams';
        } else if (kind === 'practice') {
          window.location.hash = '#practice';
        } else if (kind === 'doc') {
          var doc = (state.documents || []).find(function (d) { return d.id === id; });
          if (doc && doc.topicId && window.CatalogView) {
            window.CatalogView.openTopic(doc.topicId);
          }
          window.location.hash = '#catalog';
        } else {
          window.location.hash = '#catalog';
        }
      });
    });

    if (!user) {
      var regForm = document.getElementById('gmailRegisterForm');
      if (regForm) {
        regForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var email = document.getElementById('regEmail').value.trim().toLowerCase();
          var password = document.getElementById('regPassword').value;
          var name = document.getElementById('regName').value.trim();
          var role = document.getElementById('regRole').value;
          var grade = document.getElementById('regGrade').value;
          var school = document.getElementById('regSchool').value.trim();

          var res = window.Store.registerGmailAccount({
            email: email,
            name: name,
            role: role,
            grade: grade,
            school: school
          }, password);

          if (!res.ok) {
            window.UI.toast(res.error, 'error');
            return;
          }
          if (window.App) window.App.syncTopbarUser();
          window.UI.toast('Đã tạo tài khoản liên kết Gmail ' + email + '!', 'success');
          render(root);
        });
      }

      var loginForm = document.getElementById('gmailLoginForm');
      if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var email = document.getElementById('loginEmail').value.trim().toLowerCase();
          var password = document.getElementById('loginPassword').value;
          var res = window.Store.loginGmailAccount(email, password);
          if (!res.ok) {
            window.UI.toast(res.error, 'error');
            return;
          }
          if (window.App) window.App.syncTopbarUser();
          window.UI.toast('Đăng nhập thành công vào thư viện ' + email, 'success');
          render(root);
        });
      }
    } else {
      var toggleEdit = document.getElementById('toggleEditProfileBtn');
      if (toggleEdit) {
        toggleEdit.addEventListener('click', function () {
          showEditProfile = !showEditProfile;
          render(root);
        });
      }

      var logoutBtn = document.getElementById('logoutBtn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
          window.Store.logout();
          showEditProfile = false;
          if (window.App) window.App.syncTopbarUser();
          window.UI.toast('Đã đăng xuất khỏi tài khoản Gmail.', 'success');
          render(root);
        });
      }

      var editForm = document.getElementById('profileEditForm');
      if (editForm) {
        editForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var updated = Object.assign({}, user, {
            name: document.getElementById('profName').value.trim() || user.name,
            avatarUrl: document.getElementById('profAvatar').value.trim(),
            dob: document.getElementById('profDob').value,
            school: document.getElementById('profSchool').value.trim(),
            grade: document.getElementById('profGrade').value.trim(),
            targetScore: document.getElementById('profGoal').value.trim()
          });
          window.Store.setUser(updated);
          showEditProfile = false;
          if (window.App) window.App.syncTopbarUser();
          window.UI.toast('Đã cập nhật hồ sơ cá nhân.', 'success');
          render(root);
        });
      }

      var clearHistBtn = document.getElementById('clearHistoryBtn');
      if (clearHistBtn) {
        clearHistBtn.addEventListener('click', function () {
          window.Store.clearHistory();
          window.UI.toast('Đã xóa toàn bộ lịch sử bài đã đọc.', 'success');
          render(root);
        });
      }

      root.querySelectorAll('[data-remove-hist]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var parts = btn.getAttribute('data-remove-hist').split('::');
          window.Store.removeHistoryItem(parts[0], parts[1]);
          render(root);
        });
      });

      root.querySelectorAll('[data-unfav]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var parts = btn.getAttribute('data-unfav').split('::');
          window.Store.toggleFavorite({ kind: parts[0], id: parts[1] });
          window.UI.toast('Đã bỏ khỏi mục ưa thích.', 'success');
          render(root);
        });
      });
    }
  }

  return {
    render: render
  };
})();
