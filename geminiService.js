window.GeminiService = (function () {
  function computeErrorStats(examResults, exams) {
    var byTopic = {};
    var topics = window.CURRICULUM.topics || [];
    topics.forEach(function (t) {
      byTopic[t.id] = {
        topicId: t.id,
        topicName: t.name,
        total: 0,
        wrongOrBlank: 0,
        wrongCount: 0
      };
    });

    (examResults || []).forEach(function (res) {
      var exam = (exams || []).find(function (e) { return e.id === res.examId; });
      if (!exam || !Array.isArray(res.details)) return;
      res.details.forEach(function (d) {
        var q = exam.questions.find(function (item) { return item.id === d.questionId; });
        var tid = (q && q.topicId) || d.topicId || '12-1-bai-1';
        if (!byTopic[tid]) {
          byTopic[tid] = { topicId: tid, topicName: tid, total: 0, wrongOrBlank: 0, wrongCount: 0 };
        }
        byTopic[tid].total += 1;
        if (!d.isCorrect) {
          byTopic[tid].wrongOrBlank += 1;
          if (d.answered) byTopic[tid].wrongCount += 1;
        }
      });
    });

    return Object.keys(byTopic)
      .map(function (k) {
        var item = byTopic[k];
        item.errorRate = item.total > 0 ? Math.round((item.wrongOrBlank / item.total) * 100) : 0;
        return item;
      })
      .filter(function (x) { return x.total > 0; })
      .sort(function (a, b) { return b.errorRate - a.errorRate || b.wrongOrBlank - a.wrongOrBlank; });
  }

  function offlineSmartReply(prompt, contextDocs, errorStats, examResults) {
    var lower = String(prompt || '').toLowerCase();
    var lines = [];
    lines.push('**Chế độ Dự phòng Nội bộ** *(chưa cấu hình Gemini API Key)*');
    lines.push('');

    if (lower.indexOf('lỗi sai') !== -1 || lower.indexOf('thống kê') !== -1 || lower.indexOf('ôn tập') !== -1) {
      if (!examResults || examResults.length === 0) {
        lines.push('Bạn chưa nộp bài thi thử nào. Hãy vào mục **Thi thử & Chấm điểm** để làm một đề, sau đó quay lại đây để tôi thống kê lỗi sai theo từng chuyên đề.');
      } else {
        var latest = examResults[0];
        lines.push('- **Bài thi gần nhất:** ' + latest.examTitle + ' — Điểm: **' + latest.score.toFixed(2) + ' / 10** (Đúng: ' + latest.correctCount + ', Sai: ' + latest.wrongCount + ', Chưa làm: ' + latest.blankCount + ').');
        if (errorStats.length > 0) {
          lines.push('- **Các chuyên đề cần ưu tiên ôn bù:**');
          errorStats.slice(0, 4).forEach(function (st) {
            lines.push('  - **' + st.topicName + ':** Chưa đạt ' + st.wrongOrBlank + '/' + st.total + ' câu (' + st.errorRate + '%).');
          });
          lines.push('');
          lines.push('**Gợi ý hành động:** Hãy mở chuyên đề **' + errorStats[0].topicName + '** trong *Mục lục tài liệu* để xem lại công thức trọng tâm và làm lại các câu bị sai.');
        }
      }
    } else if (contextDocs && contextDocs.length > 0) {
      lines.push('Tôi đã đọc **' + contextDocs.length + ' tài liệu** bạn chọn làm ngữ cảnh:');
      contextDocs.forEach(function (doc) {
        lines.push('- **' + doc.title + '**: ' + (doc.content || 'Tài liệu chuyên đề THPTQG.'));
      });
      lines.push('');
      lines.push('Với câu hỏi *" ' + prompt + ' "*: Bạn hãy nắm chắc công thức cốt lõi trong tài liệu trên, kiểm tra điều kiện xác định trước khi biến đổi, và nhập **Gemini API Key** trong nút **Cài đặt AI** để nhận lời giải chi tiết từng bước cho mọi bài toán.');
    } else {
      lines.push('Tôi có thể giúp bạn:');
      lines.push('- Giải thích lý thuyết, công thức KaTeX từ các tài liệu đã tải lên (hãy tích chọn tài liệu ở cột bên trái).');
      lines.push('- Thống kê các dạng bài bạn hay sai trong phần **Thi thử & Chấm điểm**.');
      lines.push('- Để dùng AI Gemini trực tiếp (`gemini-3.5-flash-lite`), bấm **⚙ Cài đặt AI** ở góc trên bên phải để nhập API Key.');
    }

    return lines.join('\n');
  }

  async function askGemini(prompt, selectedDocIds) {
    var state = window.Store.getState();
    var docs = (state.documents || []).filter(function (d) {
      return (selectedDocIds || []).indexOf(d.id) !== -1;
    });
    var errorStats = computeErrorStats(state.examResults, state.exams);
    var apiKey = (state.settings && state.settings.geminiApiKey || '').trim();
    var model = (state.settings && state.settings.geminiModel) || 'gemini-3.5-flash-lite';

    if (!apiKey) {
      return {
        mode: 'offline',
        text: offlineSmartReply(prompt, docs, errorStats, state.examResults)
      };
    }

    var contextParts = [
      'Bạn là trợ lý AI chuyên Toán THPT Quốc gia Việt Nam của nền tảng ToánTHPT Hub.',
      'Hãy trả lời bằng tiếng Việt rõ ràng, dùng ký hiệu LaTeX ($...$ hoặc $$...$$) cho mọi công thức toán.'
    ];

    if (docs.length > 0) {
      contextParts.push('\nTài liệu giáo viên đã tải lên mà học sinh đang chọn:');
      docs.forEach(function (d, i) {
        contextParts.push((i + 1) + '. [' + d.title + ']: ' + (d.content || '').slice(0, 3500));
      });
    }

    if (errorStats.length > 0) {
      contextParts.push('\nThống kê lỗi sai thi thử hiện tại của học sinh:');
      errorStats.slice(0, 6).forEach(function (s) {
        contextParts.push('- ' + s.topicName + ': sai/bỏ trống ' + s.wrongOrBlank + '/' + s.total + ' câu (' + s.errorRate + '%)');
      });
    }

    contextParts.push('\nCâu hỏi của học sinh: ' + prompt);

    var endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/' +
      encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(apiKey);

    try {
      var response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: contextParts.join('\n') }] }]
        })
      });

      if (!response.ok) {
        var errText = await response.text();
        throw new Error('HTTP ' + response.status + ': ' + errText.slice(0, 200));
      }

      var data = await response.json();
      var text = data && data.candidates && data.candidates[0] &&
        data.candidates[0].content && data.candidates[0].content.parts &&
        data.candidates[0].content.parts.map(function (p) { return p.text || ''; }).join('\n');

      if (!text) throw new Error('Phản hồi Gemini trống.');
      return { mode: 'gemini', model: model, text: text };
    } catch (err) {
      return {
        mode: 'offline-fallback',
        text: 'Không kết nối được Gemini API (' + err.message + '). Chuyển sang phản hồi dự phòng:\n\n' +
          offlineSmartReply(prompt, docs, errorStats, state.examResults)
      };
    }
  }

  return {
    computeErrorStats: computeErrorStats,
    offlineSmartReply: offlineSmartReply,
    askGemini: askGemini
  };
})();
