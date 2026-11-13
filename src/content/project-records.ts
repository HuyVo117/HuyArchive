import type { Project } from "./project-types.ts";

/* Public source snapshots only. Never infer sole authorship from repository ownership. */
export const projectRecords = [
  {
    "id": "CF-01",
    "slug": "wake-up",
    "title": "Wake Up",
    "category": "mobile",
    "technologies": [
      "Flutter",
      "Dart",
      "Riverpod",
      "GoRouter",
      "Drift / SQLite"
    ],
    "status": "published",
    "featured": true,
    "displayOrder": 1,
    "ownership": {
      "kind": "unconfirmed",
      "repositoryOwner": "HuyVo117",
      "attribution": "pending",
      "role": {
        "vi": "Repository do HuyVo117 sở hữu; phạm vi đóng góp cá nhân chưa được xác minh.",
        "en": "Repository owned by HuyVo117; individual contribution scope has not been verified."
      },
      "credits": {
        "vi": [],
        "en": []
      },
      "note": {
        "vi": "Non-fork theo metadata công khai. Việc sở hữu repository không chứng minh tác giả duy nhất; cần xác nhận cộng tác viên và phần Huy trực tiếp thực hiện.",
        "en": "Public metadata identifies a non-fork repository. Repository ownership does not prove sole authorship; collaborators and Huy’s exact work need confirmation."
      }
    },
    "githubUrl": "https://github.com/HuyVo117/Alarm-Clock-",
    "snapshot": {
      "commit": "d60eee4c06776ce9d1ed5b68d895f6dd50932a0a",
      "reviewedAt": "2026-11-13",
      "lastCommitAt": "2026-10-22T02:44:58Z",
      "runtimeTested": false,
      "visibility": "public",
      "fork": false
    },
    "development": {
      "state": "implementation-present",
      "note": {
        "vi": "Có implementation trong revision đã đối chiếu; chưa chạy hoặc kiểm thử ứng dụng gốc trong phiên khảo sát này.",
        "en": "Implementation exists in the reviewed revision; the original application was not run or tested during this review."
      },
      "version": "0.7.0+3"
    },
    "screenshots": [],
    "missingAssets": {
      "vi": [
        "Ảnh thật của danh sách báo thức, màn hình chuông và luồng thử thách."
      ],
      "en": [
        "Real captures of the alarm list, ringing screen, and challenge flow."
      ]
    },
    "timeline": [
      {
        "date": "2026-10-22T02:44:58Z",
        "label": {
          "vi": "Revision công khai được dùng để đối chiếu",
          "en": "Public revision used for this source review"
        },
        "sourceId": "revision"
      }
    ],
    "sources": [
      {
        "id": "revision",
        "label": "Public commit / d60eee4",
        "kind": "revision",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/commit/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a"
      },
      {
        "id": "readme",
        "label": "README.md",
        "kind": "readme",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/README.md"
      },
      {
        "id": "manifest",
        "label": "wake_up/pubspec.yaml",
        "kind": "manifest",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/pubspec.yaml"
      },
      {
        "id": "app",
        "label": "wake_up/lib/app.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/app.dart"
      },
      {
        "id": "scheduler",
        "label": "wake_up/lib/features/alarms/data/android_alarm_scheduler.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/alarms/data/android_alarm_scheduler.dart"
      },
      {
        "id": "ios",
        "label": "wake_up/lib/features/alarms/data/ios_alarm_scheduler.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/alarms/data/ios_alarm_scheduler.dart"
      },
      {
        "id": "calculator",
        "label": "wake_up/lib/features/alarms/domain/next_alarm_calculator.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/alarms/domain/next_alarm_calculator.dart"
      },
      {
        "id": "repository",
        "label": "wake_up/lib/features/alarms/data/alarm_repository.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/alarms/data/alarm_repository.dart"
      },
      {
        "id": "challenge",
        "label": "wake_up/lib/features/challenges/domain/challenge_factory.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/challenges/domain/challenge_factory.dart"
      },
      {
        "id": "flow",
        "label": "wake_up/lib/features/challenges/presentation/challenge_flow_screen.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/challenges/presentation/challenge_flow_screen.dart"
      },
      {
        "id": "ringing",
        "label": "wake_up/lib/features/alarms/presentation/alarm_ringing_screen.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/alarms/presentation/alarm_ringing_screen.dart"
      },
      {
        "id": "world-clock",
        "label": "wake_up/lib/features/world_clock/domain/world_clock_service.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/world_clock/domain/world_clock_service.dart"
      }
    ],
    "caseStudy": {
      "status": "ready",
      "sections": [
        {
          "id": "objective",
          "title": {
            "vi": "Bài toán & mục tiêu",
            "en": "Problem / Objective"
          },
          "paragraphs": {
            "vi": [
              "Tập trung vào luồng báo thức có thể lặp lại theo ngày trong tuần, đi kèm âm thanh hoặc video do người dùng chọn. Phần domain tách việc tính thời điểm kêu kế tiếp khỏi UI và plugin nền tảng."
            ],
            "en": [
              "The core flow is a recurring alarm with user-selected audio or video. Domain code separates the next-alarm calculation from UI and platform plugins."
            ]
          },
          "sourceIds": [
            "readme",
            "calculator"
          ]
        },
        {
          "id": "approach",
          "title": {
            "vi": "Giải pháp & cách tiếp cận",
            "en": "Solution / Approach"
          },
          "paragraphs": {
            "vi": [
              "AlarmRepository đọc, ghi và theo dõi thay đổi báo thức qua Drift. AndroidAlarmScheduler chuyển thời điểm đã tính thành AlarmSettings rồi gọi Alarm.set; có các nhánh hủy và đặt lại lịch.",
              "Màn hình chuông có luồng chuyển sang ChallengeFlowScreen khi cấu hình yêu cầu thử thách. Factory tạo các domain challenge math, shake, QR, selfie và photo; không suy ra hiệu quả đánh thức từ sự tồn tại của các class này."
            ],
            "en": [
              "AlarmRepository reads, writes, and watches alarms through Drift. AndroidAlarmScheduler turns the calculated time into AlarmSettings and calls Alarm.set, with cancellation and rescheduling paths.",
              "The ringing screen can open ChallengeFlowScreen when challenges are configured. A factory builds math, shake, QR, selfie, and photo domain challenges; their presence is not evidence of wake-up effectiveness."
            ]
          },
          "sourceIds": [
            "repository",
            "scheduler",
            "ringing",
            "challenge"
          ]
        },
        {
          "id": "architecture",
          "title": {
            "vi": "Kiến trúc & công nghệ",
            "en": "Architecture / Technology"
          },
          "paragraphs": {
            "vi": [
              "Flutter dựng giao diện Cupertino; Riverpod quản lý provider và GoRouter tổ chức điều hướng. Repository giữ dữ liệu báo thức, còn adapter nền tảng triển khai chung một giao diện scheduler.",
              "Manifest khai báo Drift/SQLite và các plugin media, camera, cảm biến. WorldClockService sử dụng timezone với mã múi giờ IANA; không cần bịa số thành phố hoặc mức độ hoàn thiện từ README."
            ],
            "en": [
              "Flutter provides the Cupertino interface, Riverpod supplies providers, and GoRouter organises navigation. The repository stores alarms while platform adapters implement a shared scheduler interface.",
              "The manifest declares Drift/SQLite and media, camera, and sensor plugins. WorldClockService uses IANA timezone identifiers through the timezone package; no unverified city count or completion level is claimed."
            ]
          },
          "sourceIds": [
            "manifest",
            "app",
            "repository",
            "world-clock"
          ]
        },
        {
          "id": "highlights",
          "title": {
            "vi": "Điểm nổi bật trong mã nguồn",
            "en": "Implementation highlights"
          },
          "paragraphs": {
            "vi": [
              "NextAlarmCalculator tìm ngày hợp lệ trong khoảng từ hôm nay tới bảy ngày kế tiếp, bỏ qua giờ đã qua trong hôm nay. Logic một lần và logic lặp lại được tách thành các hàm riêng.",
              "ChallengeFlowScreen có bộ đếm giữ để thoát khẩn cấp và hộp thoại xác nhận. Đây là đường thoát tồn tại trong code; hồ sơ không đưa ra kết luận tuân thủ hoặc an toàn y tế."
            ],
            "en": [
              "NextAlarmCalculator searches today through the following seven days and skips an elapsed time on the current day. One-time and recurring calculations are separate functions.",
              "ChallengeFlowScreen contains a hold counter and confirmation dialog for emergency dismissal. This verifies a code path, without claiming regulatory compliance or medical safety."
            ]
          },
          "sourceIds": [
            "calculator",
            "flow"
          ]
        },
        {
          "id": "challenges",
          "title": {
            "vi": "Ràng buộc & điểm cần kiểm chứng",
            "en": "Constraints & verification gaps"
          },
          "paragraphs": {
            "vi": [
              "Adapter iOS chỉ kiểm tra Platform.isIOS trước khi trả true cho nhánh phiên bản và còn TODO tích hợp AlarmKit. Không thể suy ra scheduler iOS đã hoạt động chỉ từ dependency có trong manifest.",
              "app.dart đặt locale cố định là vi dù đã có localization delegates. Chưa xác minh luồng đổi ngôn ngữ trong ứng dụng gốc, hành vi khi máy khởi động lại hoặc khi hệ điều hành hạn chế tác vụ nền. Số test trong README không được coi là kết quả chạy lại ở đây."
            ],
            "en": [
              "The iOS adapter returns true for its version gate after checking Platform.isIOS and still contains an AlarmKit integration TODO. Declaring the dependency does not demonstrate a working iOS scheduler.",
              "app.dart fixes the locale to vi despite localisation delegates being present. Language selection, reboot behaviour, and OS background restrictions were not verified on devices. README test counts are not treated as tests rerun during this review."
            ]
          },
          "sourceIds": [
            "ios",
            "app",
            "readme"
          ]
        }
      ],
      "pending": {
        "vi": [
          "Chủ sở hữu xác nhận phạm vi đóng góp, cộng tác viên và bài học cá nhân.",
          "Cần kiểm thử thiết bị Android và hoàn thiện/xác nhận adapter iOS trước khi công bố mức hỗ trợ nền tảng."
        ],
        "en": [
          "Owner confirmation of individual work, collaborators, and personal lessons learned.",
          "Device testing on Android and completion/verification of the iOS adapter before claiming platform support."
        ]
      }
    },
    "translations": {
      "vi": {
        "category": "ỨNG DỤNG DI ĐỘNG",
        "summary": "Báo thức Flutter với lịch lặp, media tùy chỉnh và chuỗi thử thách thức dậy; scheduler Android có implementation.",
        "description": [
          "Wake Up tổ chức trải nghiệm báo thức theo feature: lịch chuông, phát âm thanh hoặc video, và các nhiệm vụ cần hoàn thành trước khi tắt. Hồ sơ này mô tả implementation ở revision công khai, không là cam kết độ tin cậy trên thiết bị.",
          "Phần Android gọi package alarm để đặt lịch. Adapter iOS vẫn có TODO tích hợp AlarmKit, nên không mô tả đây là ứng dụng iOS hoàn chỉnh."
        ]
      },
      "en": {
        "category": "MOBILE APP",
        "summary": "A Flutter alarm app with recurring schedules, custom media, and wake-up challenges, with an implemented Android scheduler.",
        "description": [
          "Wake Up organises alarms, sound or video playback, and tasks to complete before dismissing an alarm into separate features. This case describes the public source revision, without claiming device-level reliability.",
          "The Android adapter calls the alarm package to schedule alarms. The iOS adapter still contains an AlarmKit integration TODO and is not presented as a completed iOS implementation."
        ]
      }
    },
    "subtitle": "— Alarm Clock"
  },
  {
    "id": "CF-02",
    "slug": "ai-waste-classification",
    "title": "AI Waste Classification",
    "category": "ai",
    "technologies": [
      "React",
      "Vite",
      "JavaScript",
      "FastAPI",
      "PyTorch",
      "SQLite"
    ],
    "status": "published",
    "featured": true,
    "displayOrder": 2,
    "ownership": {
      "kind": "team",
      "repositoryOwner": "giabaoqh",
      "attribution": "readme",
      "role": {
        "vi": "Theo README: Huy — Team Leader, điều phối, review PR và quản lý tích hợp.",
        "en": "Per the README: Huy — Team Leader, coordinating work, reviewing PRs, and managing integration."
      },
      "credits": {
        "vi": [
          "Bảo — AI Model & Dataset.",
          "Minh — Backend, Frontend & Integration."
        ],
        "en": [
          "Bảo — AI Model & Dataset.",
          "Minh — Backend, Frontend & Integration."
        ]
      },
      "note": {
        "vi": "Dự án nhóm trong repository của giabaoqh. Danh tính “Huy” và phạm vi đóng góp gắn với Võ Nhật Huy còn cần xác nhận; không quy toàn bộ mô hình hoặc full stack cho Huy.",
        "en": "A team project in giabaoqh’s repository. The identity of “Huy” and the scope attributable to Võ Nhật Huy still need confirmation; model training and the full stack are not credited solely to Huy."
      }
    },
    "githubUrl": "https://github.com/giabaoqh/ai-waste-classification",
    "snapshot": {
      "commit": "00d95248267dec2312047f03dc9f38d460484c1e",
      "reviewedAt": "2026-11-13",
      "lastCommitAt": "2026-10-30T18:59:25Z",
      "runtimeTested": false,
      "visibility": "public",
      "fork": false
    },
    "development": {
      "state": "implementation-present",
      "note": {
        "vi": "Có implementation trong revision đã đối chiếu; chưa chạy hoặc kiểm thử ứng dụng gốc trong phiên khảo sát này.",
        "en": "Implementation exists in the reviewed revision; the original application was not run or tested during this review."
      }
    },
    "screenshots": [],
    "missingAssets": {
      "vi": [
        "Screenshot thật của màn hình upload, kết quả Grad-CAM và lịch sử; ảnh hiện có trong repo chỉ là icon/artwork."
      ],
      "en": [
        "Real captures of upload, Grad-CAM results, and history; repository image assets are icons/artwork rather than product captures."
      ]
    },
    "timeline": [
      {
        "date": "2026-10-30T18:59:25Z",
        "label": {
          "vi": "Revision công khai được dùng để đối chiếu",
          "en": "Public revision used for this source review"
        },
        "sourceId": "revision"
      }
    ],
    "sources": [
      {
        "id": "revision",
        "label": "Public commit / 00d9524",
        "kind": "revision",
        "url": "https://github.com/giabaoqh/ai-waste-classification/commit/00d95248267dec2312047f03dc9f38d460484c1e"
      },
      {
        "id": "readme",
        "label": "README.md",
        "kind": "readme",
        "url": "https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/README.md"
      },
      {
        "id": "frontend",
        "label": "frontend/src/App.jsx",
        "kind": "code",
        "url": "https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/frontend/src/App.jsx"
      },
      {
        "id": "manifest",
        "label": "frontend/package.json",
        "kind": "manifest",
        "url": "https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/frontend/package.json"
      },
      {
        "id": "api",
        "label": "backend/app/main.py",
        "kind": "code",
        "url": "https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/backend/app/main.py"
      },
      {
        "id": "database",
        "label": "backend/app/database.py",
        "kind": "code",
        "url": "https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/backend/app/database.py"
      },
      {
        "id": "gradcam",
        "label": "backend/app/gradcam.py",
        "kind": "code",
        "url": "https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/backend/app/gradcam.py"
      },
      {
        "id": "detector",
        "label": "backend/app/detector.py",
        "kind": "code",
        "url": "https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/backend/app/detector.py"
      }
    ],
    "caseStudy": {
      "status": "ready",
      "sections": [
        {
          "id": "objective",
          "title": {
            "vi": "Bài toán & mục tiêu",
            "en": "Problem / Objective"
          },
          "paragraphs": {
            "vi": [
              "Nhận ảnh người dùng, dự đoán nhóm rác và cung cấp thông tin tham khảo về xử lý/tái chế. Kết quả được trình bày cùng độ tin cậy và vùng ảnh mà mô hình chú ý, thay vì chỉ trả một nhãn."
            ],
            "en": [
              "Accept user images, predict waste categories, and provide handling or recycling guidance. Results include confidence and an explanation map rather than only a class label."
            ]
          },
          "sourceIds": [
            "readme",
            "api",
            "frontend"
          ]
        },
        {
          "id": "approach",
          "title": {
            "vi": "Giải pháp & cách tiếp cận",
            "en": "Solution / Approach"
          },
          "paragraphs": {
            "vi": [
              "Frontend có các lời gọi API cho upload, URL, batch, history và feedback. Backend kiểm tra dữ liệu ảnh trước khi đưa qua pipeline dùng MobileNetV3-Large, rồi trả kết quả cùng metadata và gợi ý.",
              "Module GradCAM gắn hook vào tầng convolution, lấy gradient và activation rồi tạo bản đồ nhiệt. Code frontend có lựa chọn xem ảnh gốc, heatmap hoặc overlay; không đồng nghĩa mọi dự đoán đã được chuyên gia xác nhận."
            ],
            "en": [
              "The frontend calls endpoints for uploads, image URLs, batches, history, and feedback. The backend validates image inputs before a MobileNetV3-Large pipeline and returns predictions with metadata and guidance.",
              "GradCAM registers hooks to collect gradients and activations and produces a heatmap. The frontend offers original, heatmap, and overlay views; this is not expert validation of every prediction."
            ]
          },
          "sourceIds": [
            "frontend",
            "api",
            "gradcam"
          ]
        },
        {
          "id": "architecture",
          "title": {
            "vi": "Kiến trúc & công nghệ",
            "en": "Architecture / Technology"
          },
          "paragraphs": {
            "vi": [
              "React/Vite dùng JavaScript (App.jsx), kết nối FastAPI qua HTTP. FastAPI nạp model/checkpoint trong lifespan và dùng PyTorch cho inference; dependency tải model không nằm trong portfolio này.",
              "database.py dùng sqlite3 cho lịch sử và phản hồi. Phần Planned Tech Stack trong README còn nhắc PostgreSQL/Supabase, nhưng đó không phải implementation database hiện được đối chiếu."
            ],
            "en": [
              "React/Vite uses JavaScript (App.jsx) and connects to FastAPI over HTTP. FastAPI loads the model/checkpoint in its lifespan and uses PyTorch for inference; the portfolio does not run this model.",
              "database.py uses sqlite3 for history and feedback. The README still mentions PostgreSQL/Supabase under Planned Tech Stack, which is not the database implementation reviewed here."
            ]
          },
          "sourceIds": [
            "manifest",
            "frontend",
            "api",
            "database",
            "readme"
          ]
        },
        {
          "id": "highlights",
          "title": {
            "vi": "Điểm nổi bật trong mã nguồn",
            "en": "Implementation highlights"
          },
          "paragraphs": {
            "vi": [
              "API có endpoint dự đoán đơn, URL và batch; batch xử lý kết quả từng ảnh, có nhánh lỗi riêng. Các endpoint history/export và feedback nối với lớp SQLite, cho phép lưu metadata và xuất CSV.",
              "Luồng detect dùng module detector kết hợp SSDLite320-MobileNetV3 với classifier cho từng crop. Đây là code path có điều kiện về trọng số và trạng thái model, không phải demo inference đang hoạt động trong portfolio."
            ],
            "en": [
              "The API implements single-image, URL, and batch prediction, with per-image batch results and error branches. History/export and feedback endpoints connect to SQLite for metadata storage and CSV export.",
              "The detection path combines an SSDLite320-MobileNetV3 detector with classification on individual crops. It depends on weights and model availability and is not a live inference demo in this portfolio."
            ]
          },
          "sourceIds": [
            "api",
            "database",
            "detector"
          ]
        },
        {
          "id": "challenges",
          "title": {
            "vi": "Ràng buộc & điểm cần kiểm chứng",
            "en": "Constraints & verification gaps"
          },
          "paragraphs": {
            "vi": [
              "Danh sách lớp được đọc từ checkpoint; giá trị mặc định trong code hiện có cả medical. Vì vậy không lặp lại tuyên bố cố định “6 nhóm” hoặc số accuracy cũ của README như thông số đã xác minh.",
              "Nếu checkpoint không nạp được, health có thể ở trạng thái degraded và API inference trả 503. Chưa tìm thấy file trọng số mobilenetv3_best.pth trong tree công khai đã khảo sát. Không xác nhận hiệu năng, khả năng tổng quát hay các số liệu được frontend hiển thị."
            ],
            "en": [
              "Class names are read from the checkpoint; the current code default also includes medical. The README’s fixed six-class description and older accuracy number are therefore not repeated as verified specifications.",
              "If checkpoint loading fails, health can be degraded and inference returns 503. The reviewed public tree does not contain mobilenetv3_best.pth. Performance, generalisation, and metrics displayed by the frontend were not independently validated."
            ]
          },
          "sourceIds": [
            "api",
            "readme",
            "frontend"
          ]
        }
      ],
      "pending": {
        "vi": [
          "Xác nhận “Huy” trong README là Võ Nhật Huy và phần công việc cụ thể; giữ nguyên credit Bảo/Minh.",
          "Chủ sở hữu cung cấp capture, điều kiện chạy model và bài học thực tế; chưa công bố benchmark."
        ],
        "en": [
          "Confirm that the README’s “Huy” is Võ Nhật Huy and identify exact contributions, retaining Bảo/Minh credits.",
          "Owner-supplied captures, model execution requirements, and first-hand lessons; no benchmark claim yet."
        ]
      }
    },
    "translations": {
      "vi": {
        "category": "AI / ĐỒ ÁN NHÓM",
        "summary": "Ứng dụng nhận diện rác qua ảnh: React/Vite, FastAPI và PyTorch, có Grad-CAM, lịch sử và phản hồi.",
        "description": [
          "Đồ án nhóm nối giao diện tải ảnh với API suy luận, bản đồ giải thích Grad-CAM và hướng dẫn xử lý rác. Mã nguồn hiện có thêm history, feedback, dashboard và luồng nhận diện nhiều vật thể.",
          "Hồ sơ đối chiếu code công khai. Không công bố accuracy hoặc số liệu calibration vì chưa chạy mô hình, tái tạo dataset hay kiểm chứng checkpoint."
        ]
      },
      "en": {
        "category": "AI / TEAM CAPSTONE",
        "summary": "An image-based waste recognition app using React/Vite, FastAPI, and PyTorch, with Grad-CAM, history, and feedback.",
        "description": [
          "A team capstone linking image input to an inference API, Grad-CAM explanations, and waste-handling guidance. The reviewed source also includes history, feedback, dashboard, and multi-object detection flows.",
          "This case is based on public source review. Accuracy and calibration metrics are omitted because the model, dataset, and checkpoint were not reproduced or evaluated."
        ]
      }
    }
  },
  {
    "id": "CF-03",
    "slug": "merge-ball-game",
    "title": "Merge Ball Game",
    "category": "game",
    "technologies": [
      "Flutter",
      "Dart",
      "Flame",
      "Forge2D"
    ],
    "status": "published",
    "featured": false,
    "displayOrder": 3,
    "ownership": {
      "kind": "personal-attributed",
      "repositoryOwner": "HuyVo117",
      "attribution": "readme",
      "role": {
        "vi": "Phát triển — HuyVo117, theo credit README; chưa kiểm toán quyền tác giả toàn bộ code hoặc asset.",
        "en": "Development — HuyVo117, per README credit; authorship of all code and assets has not been audited."
      },
      "credits": {
        "vi": [],
        "en": []
      },
      "note": {
        "vi": "Dự án cá nhân được ghi nhận theo README. Hồ sơ chỉ xét thư mục merge_ball; mini-game “Fall Game” trong cùng repo là phạm vi khác.",
        "en": "Attributed as a personal project by the README. This case reviews only merge_ball; the “Fall Game” mini-game in the same repository is outside this case."
      }
    },
    "githubUrl": "https://github.com/HuyVo117/MergeBallGame",
    "snapshot": {
      "commit": "2b15d264a878945d532571cc1fd279771a4c8e47",
      "reviewedAt": "2026-11-13",
      "lastCommitAt": "2026-05-06T17:06:21Z",
      "runtimeTested": false,
      "visibility": "public",
      "fork": false
    },
    "development": {
      "state": "implementation-present",
      "note": {
        "vi": "Có implementation trong revision đã đối chiếu; chưa chạy hoặc kiểm thử ứng dụng gốc trong phiên khảo sát này.",
        "en": "Implementation exists in the reviewed revision; the original application was not run or tested during this review."
      },
      "version": "1.0.0+1"
    },
    "screenshots": [],
    "missingAssets": {
      "vi": [
        "Screenshot thật của gameplay, score overlay và game-over; xác nhận quyền sử dụng hình/emoji/asset liên quan."
      ],
      "en": [
        "Real gameplay, score-overlay, and game-over captures, plus confirmation of related image/emoji/asset rights."
      ]
    },
    "timeline": [
      {
        "date": "2026-05-06T17:06:21Z",
        "label": {
          "vi": "Revision công khai được dùng để đối chiếu",
          "en": "Public revision used for this source review"
        },
        "sourceId": "revision"
      }
    ],
    "sources": [
      {
        "id": "revision",
        "label": "Public commit / 2b15d26",
        "kind": "revision",
        "url": "https://github.com/HuyVo117/MergeBallGame/commit/2b15d264a878945d532571cc1fd279771a4c8e47"
      },
      {
        "id": "readme",
        "label": "README.md",
        "kind": "readme",
        "url": "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/README.md"
      },
      {
        "id": "manifest",
        "label": "merge_ball/pubspec.yaml",
        "kind": "manifest",
        "url": "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/pubspec.yaml"
      },
      {
        "id": "main",
        "label": "merge_ball/lib/main.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/main.dart"
      },
      {
        "id": "game",
        "label": "merge_ball/lib/game/merge_ball_game.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/game/merge_ball_game.dart"
      },
      {
        "id": "ball",
        "label": "merge_ball/lib/game/components/ball.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/game/components/ball.dart"
      },
      {
        "id": "config",
        "label": "merge_ball/lib/game/config/game_config.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/game/config/game_config.dart"
      },
      {
        "id": "score",
        "label": "merge_ball/lib/ui/score_overlay.dart",
        "kind": "code",
        "url": "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/ui/score_overlay.dart"
      }
    ],
    "caseStudy": {
      "status": "ready",
      "sections": [
        {
          "id": "objective",
          "title": {
            "vi": "Bài toán & mục tiêu",
            "en": "Problem / Objective"
          },
          "paragraphs": {
            "vi": [
              "Tạo vòng chơi thả và hợp nhất bóng theo cấp: người chơi chọn vị trí, thả vật thể vào bồn và nhận điểm khi hai bóng cùng loại chạm nhau. Cần quản lý đồng thời input, vật lý và điều kiện kết thúc."
            ],
            "en": [
              "Build a drop-and-merge loop: players choose a position, release a ball into the container, and score when matching balls touch. Input, physics, and losing conditions must be managed together."
            ]
          },
          "sourceIds": [
            "readme",
            "game",
            "ball"
          ]
        },
        {
          "id": "approach",
          "title": {
            "vi": "Giải pháp & cách tiếp cận",
            "en": "Solution / Approach"
          },
          "paragraphs": {
            "vi": [
              "MergeBallGame kế thừa Forge2DGame, tạo world, tường, deadline và hướng dẫn thả. Input kéo/chạm được đổi từ tọa độ canvas sang world rồi giới hạn vị trí theo chiều rộng bồn.",
              "Ball.beginContact chỉ gửi cặp cùng level, chưa merging và dưới maxLevel vào hàng đợi. Game xử lý hàng đợi trong update thay vì tạo/xóa bóng trực tiếp ngay trong callback va chạm."
            ],
            "en": [
              "MergeBallGame extends Forge2DGame and creates the world, walls, deadline, and drop guide. Drag/tap input is converted from canvas to world coordinates and clamped to the container width.",
              "Ball.beginContact only queues matching, non-merging balls below maxLevel. The game processes that queue in update instead of directly creating and removing balls inside the contact callback."
            ]
          },
          "sourceIds": [
            "game",
            "ball"
          ]
        },
        {
          "id": "architecture",
          "title": {
            "vi": "Kiến trúc & công nghệ",
            "en": "Architecture / Technology"
          },
          "paragraphs": {
            "vi": [
              "Flutter MaterialApp chứa GameWidget và overlayBuilderMap cho score/gameOver. Flame tổ chức component và input, còn flame_forge2d cung cấp mô phỏng vật lý.",
              "GameConfig tập trung kích thước world, trọng lực, cooldown và cấu hình các cấp bóng. Render bóng nằm ở component Ball; không nhầm những icon launcher trong repo với ảnh chụp gameplay."
            ],
            "en": [
              "A Flutter MaterialApp hosts GameWidget and overlayBuilderMap entries for score/gameOver. Flame organises components and input, and flame_forge2d provides physics.",
              "GameConfig centralises world dimensions, gravity, cooldown, and ball levels. Ball handles its rendering; repository launcher icons are not treated as gameplay screenshots."
            ]
          },
          "sourceIds": [
            "main",
            "manifest",
            "config",
            "ball"
          ]
        },
        {
          "id": "highlights",
          "title": {
            "vi": "Điểm nổi bật trong mã nguồn",
            "en": "Implementation highlights"
          },
          "paragraphs": {
            "vi": [
              "Hàng đợi loại cặp trùng và bỏ qua bóng đã merging hoặc chưa mounted. Hai bóng được thay bằng bóng level kế tiếp tại trung điểm, cộng điểm và áp impulse lên các bóng xung quanh.",
              "Timer ở Ball theo dõi thời gian vượt deadline. GameConfig đặt ngưỡng hai giây; khi vượt ngưỡng, game bật overlay gameOver. Reset dọn bóng, điểm và pending merge để bắt đầu lại."
            ],
            "en": [
              "The queue deduplicates pairs and skips balls that are already merging or not mounted. Two balls are replaced by a next-level ball at their midpoint, scoring points and applying an impulse to nearby balls.",
              "Ball tracks time above the deadline. GameConfig sets a two-second threshold, after which the game displays its gameOver overlay. Reset clears balls, score, and pending merges for a new run."
            ]
          },
          "sourceIds": [
            "game",
            "ball",
            "config"
          ]
        },
        {
          "id": "challenges",
          "title": {
            "vi": "Ràng buộc & điểm cần kiểm chứng",
            "en": "Constraints & verification gaps"
          },
          "paragraphs": {
            "vi": [
              "Điểm cao được giữ trong biến highScore của game ở mã đã khảo sát; chưa có bằng chứng lưu bền qua lần khởi động. Không quảng bá leaderboard hoặc cloud save.",
              "Cần kiểm thử nhiều va chạm cùng frame và các cấu hình màn hình thật trước khi kết luận độ ổn định vật lý. Quyền asset, tác giả đóng góp và bài học cá nhân vẫn cần chủ sở hữu xác nhận."
            ],
            "en": [
              "The reviewed game keeps its high score in an in-memory highScore field; persistent storage across launches was not established. No leaderboard or cloud-save feature is claimed.",
              "Simultaneous collisions and real-device screen configurations need testing before asserting physics stability. Asset rights, contribution authorship, and personal lessons still need owner confirmation."
            ]
          },
          "sourceIds": [
            "game",
            "main",
            "readme"
          ]
        }
      ],
      "pending": {
        "vi": [
          "Chủ sở hữu xác nhận phạm vi tự thực hiện, nguồn asset và bài học thiết kế game.",
          "Cần capture từ build đang chạy; chưa có demo web được xác minh."
        ],
        "en": [
          "Owner confirmation of individual work, asset sources, and game-design lessons.",
          "Captures from a running build; no verified web demo is available."
        ]
      }
    },
    "translations": {
      "vi": {
        "category": "GAME / VẬT LÝ 2D",
        "summary": "Game kiểu Suika trên Flutter/Flame: kéo vị trí thả, hợp nhất bóng cùng cấp và tránh vạch giới hạn.",
        "description": [
          "Merge Ball Game kết hợp input kéo/chạm, world vật lý Forge2D và các overlay Flutter cho điểm số, game over. Chỉ thư mục merge_ball được dùng cho case study này.",
          "Luật merge và trạng thái thua có implementation cụ thể. Chưa chạy APK hay đo hiệu năng, nên không coi mô tả “mượt” hoặc “cao cấp” trong README là kết luận kiểm thử."
        ]
      },
      "en": {
        "category": "GAME / 2D PHYSICS",
        "summary": "A Suika-style Flutter/Flame game: position and drop balls, merge matching levels, and stay below the deadline.",
        "description": [
          "Merge Ball Game combines drag/tap input, a Forge2D physics world, and Flutter overlays for scoring and game over. This case is limited to the merge_ball directory.",
          "The source implements merge rules and losing conditions. The APK was not run and performance was not measured, so README descriptions of smoothness or quality are not treated as test results."
        ]
      }
    }
  }
] satisfies readonly Project[];
