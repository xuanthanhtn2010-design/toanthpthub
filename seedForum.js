window.SEED_FORUM = {
  boxGroups: [
    {
      id: 'fg-chuyen-mon',
      title: 'Toán THPT Quốc Gia — Chuyên đề Trọng tâm',
      categories: [
        {
          id: 'cat-giai-tich',
          name: 'Giải tích & Đại số',
          description: 'Hàm số, Mũ - Logarit, Nguyên hàm - Tích phân, Phương trình và Thống kê.'
        },
        {
          id: 'cat-hinh-hoc',
          name: 'Hình học Không gian & Oxyz',
          description: 'Thể tích khối đa diện, góc - khoảng cách, mặt cầu và tọa độ Oxyz.'
        },
        {
          id: 'cat-to-hop',
          name: 'Tổ hợp & Xác suất',
          description: 'Quy tắc đếm, Nhị thức Newton, Xác suất có điều kiện và công thức Bayes.'
        }
      ]
    },
    {
      id: 'fg-luyen-de',
      title: 'Luyện Đề & Phương pháp Giải toán',
      categories: [
        {
          id: 'cat-de-thi',
          name: 'Đề thi thử & Đáp án chi tiết',
          description: 'Chia sẻ đề thi thử của các trường chuyên, sở GD và lời giải hay.'
        },
        {
          id: 'cat-casio',
          name: 'Kỹ thuật Casio & Tư duy trắc nghiệm',
          description: 'Mẹo kiểm tra nhanh, loại trừ đáp án và xử lý câu Đúng/Sai.'
        }
      ]
    },
    {
      id: 'fg-cong-dong',
      title: 'Cộng đồng Học tập',
      categories: [
        {
          id: 'cat-chia-se',
          name: 'Góc học tập & Trao đổi AI',
          description: 'Kinh nghiệm ôn thi đạt 8+, 9+ và hỏi đáp cách sử dụng tài liệu.'
        }
      ]
    }
  ],

  threads: [
    {
      id: 'th-ham-so-m',
      categoryId: 'cat-giai-tich',
      title: 'Tìm tham số $m$ để hàm số $y = x^3 - 3mx^2 + 3(m^2 - 1)x$ đồng biến trên $\\mathbb{R}$',
      author: 'Thầy Tuấn',
      authorEmail: 'minhtuan.toanthpt@gmail.com',
      createdAt: '2026-12-06 20:15',
      pinned: true,
      views: 148,
      likes: 19,
      posts: [
        {
          id: 'p-1',
          author: 'Thầy Tuấn',
          role: 'Giáo viên',
          createdAt: '2026-12-06 20:15',
          content: 'Chào các em, đây là dạng bài rất hay gặp trong phần Hàm số. Hãy chú ý điều kiện $y\' \\ge 0, \\forall x \\in \\mathbb{R}$ đối với tam thức bậc hai:\n\nTa có $y\' = 3x^2 - 6mx + 3(m^2 - 1)$.\n\nĐể hàm số đồng biến trên $\\mathbb{R}$ thì $\\Delta\' = 9m^2 - 9(m^2 - 1) = 9 > 0$ — các em thử nhận xét kết quả này xem có giá trị $m$ nào thỏa mãn không nhé!',
          likes: 12
        },
        {
          id: 'p-2',
          author: 'Minh Anh',
          role: 'Học sinh 12A1',
          createdAt: '2026-12-06 20:42',
          quoteAuthor: 'Thầy Tuấn',
          quoteText: 'Để hàm số đồng biến trên $\\mathbb{R}$ thì $\\Delta\' = 9m^2 - 9(m^2 - 1) = 9 > 0$',
          content: 'Thưa thầy, vì $\\Delta\' = 9 > 0$ với mọi $m$ nên $y\'$ luôn có hai nghiệm phân biệt, tức là $y\'$ luôn đổi dấu trên $\\mathbb{R}$. Do đó **không có giá trị $m$ nào** thỏa mãn ạ!',
          likes: 7
        }
      ]
    },
    {
      id: 'th-tich-phan-ham-an',
      categoryId: 'cat-giai-tich',
      title: 'Xin cách giải nhanh bài toán tích phân hàm ẩn $f(x) + f(1-x) = x^2$',
      author: 'Hoàng Nam',
      authorEmail: 'hoangnam12a2@gmail.com',
      createdAt: '2026-12-07 15:10',
      pinned: false,
      views: 84,
      likes: 8,
      posts: [
        {
          id: 'p-3',
          author: 'Hoàng Nam',
          role: 'Học sinh 12A2',
          createdAt: '2026-12-07 15:10',
          content: 'Cho $f(x)$ liên tục trên $\\mathbb{R}$ thỏa mãn $f(x) + f(1-x) = x^2$. Tính $I = \\int_0^1 f(x)\\,dx$. Mong thầy cô và các bạn hướng dẫn!',
          likes: 4
        },
        {
          id: 'p-4',
          author: 'Thầy Tuấn',
          role: 'Giáo viên',
          createdAt: '2026-12-07 16:05',
          quoteAuthor: 'Hoàng Nam',
          quoteText: 'Tính $I = \\int_0^1 f(x)\\,dx$.',
          content: 'Lấy tích phân hai vế từ $0$ đến $1$: $\\int_0^1 f(x)\\,dx + \\int_0^1 f(1-x)\\,dx = \\int_0^1 x^2\\,dx$.\n\nĐặt $t = 1 - x$ suy ra $\\int_0^1 f(1-x)\\,dx = \\int_0^1 f(t)\\,dt = I$. Vậy $2I = \\frac{1}{3} \\Rightarrow I = \\frac{1}{6}$.',
          likes: 9
        }
      ]
    },
    {
      id: 'th-oxyz-khoang-cach',
      categoryId: 'cat-hinh-hoc',
      title: 'Phương pháp tìm điểm $M$ thuộc $(P)$ sao cho $MA + MB$ nhỏ nhất trong $Oxyz$',
      author: 'Thầy Tuấn',
      authorEmail: 'minhtuan.toanthpt@gmail.com',
      createdAt: '2026-12-07 19:30',
      pinned: true,
      views: 112,
      likes: 15,
      posts: [
        {
          id: 'p-5',
          author: 'Thầy Tuấn',
          role: 'Giáo viên',
          createdAt: '2026-12-07 19:30',
          content: 'Bước 1: Kiểm tra vị trí tương đối của $A, B$ so với $(P)$ bằng cách thay tọa độ vào vế trái của $(P)$.\nBước 2: Nếu $A, B$ khác phía, $M = AB \\cap (P)$. Nếu $A, B$ cùng phía, lấy đối xứng $A\'$ qua $(P)$ rồi tìm $M = A\'B \\cap (P)$.',
          likes: 15
        }
      ]
    },
    {
      id: 'th-lo-trinh-8-cong',
      categoryId: 'cat-chia-se',
      title: 'Lộ trình ôn thi 8.5+ Toán THPTQG trong 12 tuần cuối cùng ToánTHPT Hub',
      author: 'Thầy Tuấn',
      authorEmail: 'minhtuan.toanthpt@gmail.com',
      createdAt: '2026-12-08 08:00',
      pinned: true,
      views: 210,
      likes: 26,
      posts: [
        {
          id: 'p-6',
          author: 'Thầy Tuấn',
          role: 'Giáo viên',
          createdAt: '2026-12-08 08:00',
          content: 'Các em nên kết hợp **3 bước mỗi tuần**:\n1. Đọc 1 chuyên đề trọng tâm trong *Mục lục tài liệu*.\n2. Làm 1 đề thi thử ở mục *Thi thử & Chấm điểm*.\n3. Mở tab *Trợ lý AI Gemini* để xem thống kê lỗi sai theo chuyên đề và ôn bù ngay phần hay mất điểm.',
          likes: 26
        }
      ]
    }
  ]
};
