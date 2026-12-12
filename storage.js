window.Store = (function () {
  var STORAGE_KEY = 'toanthpt_hub_state_v2';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function createDefaultState() {
    var topicStatuses = {};
    (((window.CURRICULUM && window.CURRICULUM.topics) || [])).forEach(function (t) {
      topicStatuses[t.id] = 'not_started';
    });

    return {
      documents: clone((window.CURRICULUM && window.CURRICULUM.seedDocuments) || []),
      topicStatuses: topicStatuses,
      exams: clone(window.SEED_EXAMS || []),
      examResults: [],
      forumThreads: clone((window.SEED_FORUM && window.SEED_FORUM.threads) || []),
      accounts: {}, // email -> { profile, history, favorites, examResults, topicStatuses }
      user: null,
      history: [],
      favorites: [],
      settings: {
        geminiApiKey: '',
        geminiModel: 'gemini-3.5-flash-lite'
      },
      aiMessages: [
        {
          id: 'ai-welcome',
          role: 'assistant',
          createdAt: new Date().toISOString(),
          content: 'Xin chào! Tôi là **Trợ lý AI ToánTHPT Hub (Gemini 3.5 Flash Lite)**. Hãy chọn tài liệu SGK bên trái để tôi giải đáp kiến thức, hoặc bấm **Phân tích lỗi sai thi thử** để nhận lộ trình ôn tập từ các bài đã làm.'
        }
      ]
    };
  }

  function normalizeState(state) {
    var def = createDefaultState();
    var merged = Object.assign({}, def, state || {});
    merged.topicStatuses = Object.assign({}, def.topicStatuses, merged.topicStatuses || {});
    merged.settings = Object.assign({}, def.settings, merged.settings || {});

    // Upgrade older Gemini 2.x model settings to gemini-3.5-flash-lite
    if (!merged.settings.geminiModel || /^gemini-2\./.test(merged.settings.geminiModel)) {
      merged.settings.geminiModel = 'gemini-3.5-flash-lite';
    }

    if (!merged.accounts || typeof merged.accounts !== 'object') merged.accounts = {};
    if (!Array.isArray(merged.documents)) merged.documents = def.documents;
    if (!Array.isArray(merged.exams) || merged.exams.length < def.exams.length) {
      // Ensure newly added official 2010-2026 exams are merged in while preserving teacher-uploaded exams
      var existingCustom = Array.isArray(merged.exams)
        ? merged.exams.filter(function (ex) { return ex && String(ex.id).indexOf('exam_') === 0; })
        : [];
      merged.exams = existingCustom.concat(def.exams);
    }
    if (!Array.isArray(merged.examResults)) merged.examResults = [];
    if (!Array.isArray(merged.forumThreads)) merged.forumThreads = def.forumThreads;
    if (!Array.isArray(merged.history)) merged.history = [];
    if (!Array.isArray(merged.favorites)) merged.favorites = [];
    if (!Array.isArray(merged.aiMessages) || merged.aiMessages.length === 0) {
      merged.aiMessages = def.aiMessages;
    }

    return merged;
  }

  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return normalizeState(JSON.parse(raw));
    } catch (e) {
      console.warn('Store load fallback:', e);
      return createDefaultState();
    }
  }

  function syncActiveAccountSnapshot() {
    if (state.user && state.user.email) {
      var key = state.user.email.toLowerCase();
      var existing = state.accounts[key] || {};
      state.accounts[key] = {
        profile: clone(state.user),
        passwordHash: existing.passwordHash || '',
        history: clone(state.history || []),
        favorites: clone(state.favorites || []),
        examResults: clone(state.examResults || []),
        topicStatuses: clone(state.topicStatuses || {})
      };
    }
  }

  function save() {
    try {
      syncActiveAccountSnapshot();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Store save warning:', e);
    }
  }

  function getState() {
    return state;
  }

  function resetAllData() {
    state = createDefaultState();
    save();
    return state;
  }

  function formatNow() {
    var d = new Date();
    var pad = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function setTopicStatus(topicId, status) {
    state.topicStatuses[topicId] = status;
    save();
  }

  function addDocument(doc) {
    state.documents.unshift(doc);
    save();
  }

  function deleteDocument(docId) {
    state.documents = state.documents.filter(function (d) { return d.id !== docId; });
    state.favorites = state.favorites.filter(function (f) { return f.id !== docId; });
    save();
  }

  function recordHistory(item) {
    if (!item || !item.id) return;
    state.history = state.history.filter(function (h) {
      return !(h.kind === item.kind && h.id === item.id);
    });
    state.history.unshift({
      kind: item.kind,
      id: item.id,
      title: item.title,
      route: item.route || '#catalog',
      meta: item.meta || '',
      viewedAt: formatNow()
    });
    if (state.history.length > 60) state.history.length = 60;
    save();
  }

  function removeHistoryItem(kind, id) {
    state.history = state.history.filter(function (h) {
      return !(h.kind === kind && h.id === id);
    });
    save();
  }

  function clearHistory() {
    state.history = [];
    save();
  }

  function isFavorite(kind, id) {
    return state.favorites.some(function (f) { return f.kind === kind && f.id === id; });
  }

  function toggleFavorite(item) {
    var exists = isFavorite(item.kind, item.id);
    if (exists) {
      state.favorites = state.favorites.filter(function (f) {
        return !(f.kind === item.kind && f.id === item.id);
      });
    } else {
      state.favorites.unshift({
        kind: item.kind,
        id: item.id,
        title: item.title,
        route: item.route || '#catalog',
        meta: item.meta || '',
        savedAt: formatNow()
      });
    }
    save();
    return !exists;
  }

  function addExam(exam) {
    state.exams.unshift(exam);
    save();
  }

  function saveExamResult(result) {
    state.examResults.unshift(result);
    save();
  }

  function addForumThread(thread) {
    state.forumThreads.unshift(thread);
    save();
  }

  function addForumPost(threadId, post) {
    var th = state.forumThreads.find(function (t) { return t.id === threadId; });
    if (!th) return null;
    th.posts.push(post);
    save();
    return th;
  }

  function incrementThreadView(threadId) {
    var th = state.forumThreads.find(function (t) { return t.id === threadId; });
    if (th) {
      th.views = (th.views || 0) + 1;
      save();
    }
  }

  function toggleThreadLike(threadId) {
    var th = state.forumThreads.find(function (t) { return t.id === threadId; });
    if (!th) return 0;
    th._liked = !th._liked;
    th.likes = Math.max(0, (th.likes || 0) + (th._liked ? 1 : -1));
    save();
    return th.likes;
  }

  function togglePostLike(threadId, postId) {
    var th = state.forumThreads.find(function (t) { return t.id === threadId; });
    if (!th) return 0;
    var p = th.posts.find(function (x) { return x.id === postId; });
    if (!p) return 0;
    p._liked = !p._liked;
    p.likes = Math.max(0, (p.likes || 0) + (p._liked ? 1 : -1));
    save();
    return p.likes;
  }

  function registerGmailAccount(profile, password) {
    var email = String(profile.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@gmail\.com$/.test(email)) {
      return { ok: false, error: 'Mỗi tài khoản bắt buộc liên kết với một địa chỉ @gmail.com hợp lệ.' };
    }
    if (state.accounts[email]) {
      return { ok: false, error: 'Gmail này đã được đăng ký tài khoản. Vui lòng chuyển sang tab Đăng nhập.' };
    }
    var userObj = {
      email: email,
      name: profile.name || email.split('@')[0],
      role: profile.role || 'Học sinh',
      avatarUrl: profile.avatarUrl || '',
      dob: profile.dob || '',
      school: profile.school || '',
      grade: profile.grade || '12',
      targetScore: profile.targetScore || '9.0',
      createdAt: formatNow()
    };

    state.accounts[email] = {
      profile: clone(userObj),
      passwordHash: String(password || ''),
      history: clone(state.history || []),
      favorites: clone(state.favorites || []),
      examResults: clone(state.examResults || []),
      topicStatuses: clone(state.topicStatuses || {})
    };
    state.user = userObj;
    save();
    return { ok: true, user: userObj };
  }

  function loginGmailAccount(email, password) {
    var key = String(email || '').trim().toLowerCase();
    if (!/^[^\s@]+@gmail\.com$/.test(key)) {
      return { ok: false, error: 'Vui lòng nhập địa chỉ @gmail.com hợp lệ.' };
    }
    var acc = state.accounts[key];
    if (!acc) {
      return { ok: false, error: 'Chưa tìm thấy tài khoản liên kết với Gmail này. Vui lòng tạo tài khoản mới.' };
    }
    if (acc.passwordHash && acc.passwordHash !== String(password || '')) {
      return { ok: false, error: 'Mật khẩu không chính xác.' };
    }

    var def = createDefaultState();
    state.user = clone(acc.profile);
    state.history = clone(acc.history || []);
    state.favorites = clone(acc.favorites || []);
    state.examResults = clone(acc.examResults || []);
    state.topicStatuses = Object.assign({}, def.topicStatuses, clone(acc.topicStatuses || {}));
    save();
    return { ok: true, user: state.user };
  }

  function setUser(userObj) {
    state.user = userObj;
    save();
  }

  function logout() {
    syncActiveAccountSnapshot();
    state.user = null;
    var def = createDefaultState();
    state.history = [];
    state.favorites = [];
    state.examResults = [];
    state.topicStatuses = def.topicStatuses;
    save();
  }

  function updateSettings(patch) {
    state.settings = Object.assign({}, state.settings, patch || {});
    save();
  }

  function addAiMessage(msg) {
    state.aiMessages.push(msg);
    if (state.aiMessages.length > 60) {
      state.aiMessages = state.aiMessages.slice(-60);
    }
    save();
  }

  function clearAiMessages() {
    state.aiMessages = createDefaultState().aiMessages;
    save();
  }

  return {
    getState: getState,
    save: save,
    resetDemo: resetAllData,
    resetAllData: resetAllData,
    formatNow: formatNow,
    setTopicStatus: setTopicStatus,
    addDocument: addDocument,
    deleteDocument: deleteDocument,
    recordHistory: recordHistory,
    removeHistoryItem: removeHistoryItem,
    clearHistory: clearHistory,
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite,
    addExam: addExam,
    saveExamResult: saveExamResult,
    addForumThread: addForumThread,
    addForumPost: addForumPost,
    incrementThreadView: incrementThreadView,
    toggleThreadLike: toggleThreadLike,
    togglePostLike: togglePostLike,
    registerGmailAccount: registerGmailAccount,
    loginGmailAccount: loginGmailAccount,
    setUser: setUser,
    logout: logout,
    updateSettings: updateSettings,
    addAiMessage: addAiMessage,
    clearAiMessages: clearAiMessages
  };
})();
