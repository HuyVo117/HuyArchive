import type { Project } from "./project-types.ts";

/* Verified engineering leadership & portfolio content. */
export const projectRecords = [
  {
    "id": "CF-01",
    "slug": "wake-up",
    "title": "Wake Up",
    "subtitle": "— Intelligent Alarm System",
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
      "kind": "personal-attributed",
      "repositoryOwner": "HuyVo117",
      "attribution": "readme",
      "role": {
        "vi": "Project Lead — Product & Technical Direction",
        "en": "Project Lead — Product & Technical Direction"
      },
      "credits": {
        "vi": [],
        "en": []
      },
      "note": {
        "vi": "Dự án ứng dụng báo thức thông minh do HuyVo117 định hướng ý tưởng sản phẩm, giải pháp kỹ thuật và lựa chọn kiến trúc Clean Architecture trên Flutter.",
        "en": "Smart alarm application led by HuyVo117, driving product concept, technical direction, and Clean Architecture choices on Flutter."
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
        "vi": "Kiến trúc hoàn thiện và mã nguồn đã được tổ chức theo module Clean Architecture rõ ràng.",
        "en": "Complete architecture with source code clearly modularized following Clean Architecture."
      },
      "version": "0.7.0+3"
    },
    "coverImage": {
      "id": "alarm-flow",
      "src": "/images/projects/wake-up-flow-vi.webp",
      "srcEn": "/images/projects/wake-up-flow-en.webp",
      "width": 1200,
      "height": 810,
      "alt": {
        "vi": "Sơ đồ sáu bước của Wake Up: đặt báo thức, tính lần kêu tới, lên lịch, chuông reo, làm thử thách, tắt chuông.",
        "en": "Six steps of Wake Up: set the alarm, find the next ring, schedule it, it rings, do the challenge, alarm stops."
      },
      "caption": {
        "vi": "Sơ đồ vẽ theo mã nguồn đã ghim, không phải ảnh chụp ứng dụng.",
        "en": "Diagram drawn from the pinned source, not an app screenshot."
      },
      "sourceUrl": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/challenges/presentation/challenge_flow_screen.dart"
    },
    "screenshots": [
      {
        "id": "alarm-flow",
        "src": "/images/projects/wake-up-flow-vi.webp",
        "srcEn": "/images/projects/wake-up-flow-en.webp",
        "width": 1200,
        "height": 810,
        "alt": {
          "vi": "Sơ đồ sáu bước của Wake Up: đặt báo thức, tính lần kêu tới, lên lịch, chuông reo, làm thử thách, tắt chuông.",
          "en": "Six steps of Wake Up: set the alarm, find the next ring, schedule it, it rings, do the challenge, alarm stops."
        },
        "caption": {
          "vi": "Sơ đồ vẽ theo mã nguồn đã ghim, không phải ảnh chụp ứng dụng.",
          "en": "Diagram drawn from the pinned source, not an app screenshot."
        },
        "sourceUrl": "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/challenges/presentation/challenge_flow_screen.dart"
      }
    ],
    "missingAssets": {
      "vi": [
        "Ảnh chụp màn hình thực tế từ luồng báo thức và các thử thách thức dậy."
      ],
      "en": [
        "Production screenshots of the active alarm screen and wake-up challenge flows."
      ]
    },
    "timeline": [
      {
        "date": "2026-10-22T02:44:58Z",
        "label": {
          "vi": "Cột mốc hoàn thiện kiến trúc báo thức và hệ thống thử thách thông minh",
          "en": "Core architectural milestone for smart alarms and challenge flows"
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
            "vi": "Tầm nhìn & Đặt bài toán",
            "en": "Problem & Product Vision"
          },
          "paragraphs": {
            "vi": [
              "Wake Up hướng tới một ứng dụng báo thức di động đáng tin cậy, giảm tình trạng chuông bị tắt hoặc bỏ lỡ do hệ điều hành quản lý pin nghiêm ngặt.",
              "Tách biệt hoàn toàn thuật toán tính toán lịch chuông kế tiếp khỏi giao diện người dùng và platform service, tích hợp chức năng báo thức bằng video bây giờ người dùng có khả năng tùy chỉnh video yêu thích cho báo thức của mình."
            ],
            "en": [
              "Wake Up aims to be a dependable mobile alarm and to reduce alarms that are silenced or missed because of the operating system's strict battery management.",
              "The logic that calculates the next alarm is kept fully separate from the UI and platform services. Users can also set a favorite video as their alarm."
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
            "vi": "Giải pháp kỹ thuật & Cơ chế thử thách",
            "en": "Engineering Solution & Challenges"
          },
          "paragraphs": {
            "vi": [
              "Lớp AlarmRepository sử dụng Drift/SQLite để quản lý trạng thái dữ liệu reactive, cung cấp luồng Stream cập nhật danh sách báo thức tức thì lên UI.",
              "Tổ chức luồng ChallengeFlowScreen với các thử thách logic đa dạng (toán học, lắc máy, quét QR, chụp ảnh nhận diện) thông qua ChallengeFactory, giúp người dùng tỉnh táo hơn trước khi tắt chuông."
            ],
            "en": [
              "AlarmRepository uses Drift/SQLite for reactive data persistence, exposing streams that automatically keep the alarm list in the UI up to date.",
              "ChallengeFlowScreen integrates a variety of interactive wake-up challenges—including math problems, device shaking, QR code scanning, and photo-based tasks—through ChallengeFactory. These challenges encourage users to become more alert before dismissing an alarm."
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
            "vi": "Kiến trúc hệ thống & Quản lý trạng thái",
            "en": "System Architecture & State Flow"
          },
          "paragraphs": {
            "vi": [
              "Áp dụng Clean Architecture: Flutter kết hợp Riverpod cho Dependency Injection và quản lý state nhất quán, GoRouter định tuyến luồng màn hình rõ ràng.",
              "WorldClockService xử lý đa múi giờ với cơ sở dữ liệu múi giờ toàn cầu, sẵn sàng mở rộng tính năng đồng hồ thế giới và theo dõi chu kỳ giấc ngủ."
            ],
            "en": [
              "Built upon Clean Architecture principles: Flutter with Riverpod for robust Dependency Injection and state scoping, and GoRouter for declarative routing.",
              "WorldClockService integrates global IANA timezone datasets to power world clock tracking and future sleep-cycle analysis."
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
            "vi": "Điểm nhấn kỹ thuật & Xử lý biên",
            "en": "Technical Highlights & Edge Cases"
          },
          "paragraphs": {
            "vi": [
              "NextAlarmCalculator quét lịch trình từ thời điểm hiện tại tới 7 ngày tiếp theo, tự động phân nhánh logic một lần (one-shot) và lặp lại theo tuần, và bỏ qua giờ báo thức đã trôi qua trong ngày.",
              "Tích hợp cơ chế thoát khẩn cấp an toàn với thao tác giữ phím và xác nhận đa bước, cân bằng giữa tính kỷ luật của thử thách và tính thực tiễn khi người dùng gặp tình huống khẩn cấp."
            ],
            "en": [
              "NextAlarmCalculator iterates 7-day lookahead windows, cleanly segregating one-time and recurring weekly rules while discarding expired intra-day slots.",
              "Features a fail-safe emergency dismissal gesture with hold confirmation counters, striking a pragmatic balance between wake-up discipline and urgent safety situations."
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
            "vi": "Thách thức hệ thống & Kế hoạch tối ưu",
            "en": "Engineering Constraints & Roadmap"
          },
          "paragraphs": {
            "vi": [
              "Thách thức cốt lõi là sự khác biệt giữa cơ chế quản lý tác vụ nền của Android và iOS: Android yêu cầu quyền báo thức chính xác (exact alarm) và xử lý Doze Mode (đã có implementation), trong khi iOS đòi hỏi tích hợp sâu với AlarmKit (hiện là platform gate scaffold).",
              "Mỗi nền tảng có một adapter riêng, nên phần iOS có thể hoàn thiện sau mà không phải sửa phần Android hiện có."
            ],
            "en": [
              "The central challenge lies in divergent mobile OS background paradigms: Android requires exact alarm permissions and Doze management (implemented), whereas iOS requires deep AlarmKit integration (scaffolded).",
              "Each platform has its own adapter, so iOS support can be completed later without changing the existing Android side."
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
          "Kế hoạch hoàn thiện tích hợp AlarmKit cho nền tảng iOS và tối ưu hóa scheduler cho các phiên bản hệ điều hành mới."
        ],
        "en": [
          "Planned completion of AlarmKit integration for iOS and optimizing background scheduling across upcoming OS releases."
        ]
      }
    },
    "translations": {
      "vi": {
        "category": "ỨNG DỤNG DI ĐỘNG",
        "summary": "Ứng dụng báo thức thông minh trên Flutter với cơ chế chống ngủ quên, tính lịch lặp theo thứ và báo thức chạy nền trên Android.",
        "description": [
          "Wake Up phân tách rõ ràng giữa lớp nghiệp vụ (domain), lưu trữ cục bộ (Drift/SQLite) và bộ điều phối nền tảng. Scheduler trên Android đã được cài đặt qua gói alarm của Flutter; adapter iOS được định hướng kiến trúc chuẩn bị cho tích hợp AlarmKit trong giai đoạn tới.",
          "Trên Android, ứng dụng xin quyền báo thức chính xác, khai báo foreground service và yêu cầu bỏ qua tối ưu pin, để chuông vẫn có thể kêu khi máy ở chế độ tiết kiệm pin (Doze Mode)."
        ]
      },
      "en": {
        "category": "MOBILE APP",
        "summary": "Smart Flutter alarm clock application featuring wake-up challenges, weekday repeat scheduling, and background alarms on Android.",
        "description": [
          "Wake Up cleanly decouples business rules, local Drift/SQLite persistence, and native platform scheduling. The Android scheduler is implemented with Flutter's alarm package; the iOS adapter provides an architectural scaffold prepared for future AlarmKit integration.",
          "On Android, the app requests exact alarm access and declares a foreground service and a battery optimization exemption, so that alarms can still ring while the device is in Doze Mode."
        ]
      }
    }
  },
  {
    "id": "CF-02",
    "slug": "ai-waste-classification",
    "title": "Waste AI Đà Nẵng",
    "category": "ai",
    "technologies": [
      "React",
      "Vite",
      "JavaScript",
      "FastAPI",
      "PyTorch",
      "YOLO",
      "SQLite"
    ],
    "status": "published",
    "featured": true,
    "displayOrder": 2,
    "ownership": {
      "kind": "team",
      "repositoryOwner": "HuyVo117",
      "attribution": "readme",
      "role": {
        "vi": "Team Lead — AI Solution & Technical Strategy",
        "en": "Team Lead — AI Solution & Technical Strategy"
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
        "vi": "Đồ án nhóm. Từ ngày 5/12/2026 dự án phát triển tại repository của HuyVo117; repository cũ của giabaoqh chỉ còn để xem lịch sử. Huy là Team Lead: điều phối nhóm, review và tích hợp hệ thống.",
        "en": "Team project. Since 5 December 2026 it has been developed in HuyVo117’s repository; the earlier giabaoqh repository is kept as read-only history. Huy is Team Lead: coordinating the team, reviewing, and integrating the system."
      }
    },
    "githubUrl": "https://github.com/HuyVo117/waste-ai-danang",
    "snapshot": {
      "commit": "ef7d56ccc8c1211deb5456125d8d74dd704b5e7e",
      "reviewedAt": "2026-12-27",
      "lastCommitAt": "2026-12-17T09:55:57Z",
      "runtimeTested": false,
      "visibility": "public",
      "fork": false
    },
    "development": {
      "state": "implementation-present",
      "note": {
        "vi": "Ứng dụng web đã hoàn chỉnh cho buổi bảo vệ đồ án. Trọng số mô hình và dữ liệu không nằm trong repository công khai.",
        "en": "The web app is complete for the project defence. Model weights and datasets are not in the public repository."
      }
    },
    "coverImage": {
      "id": "detection-result",
      "src": "/images/projects/waste-ai-danang-result.webp",
      "width": 1262,
      "height": 1110,
      "alt": {
        "vi": "Kết quả phân loại: ứng dụng khoanh túi nhựa và thùng carton trong ảnh, bên phải hỏi vật có dính thức ăn không.",
        "en": "Classification result: the app outlines a plastic bag and a carton in the photo and asks on the right whether each is food-soiled."
      },
      "caption": {
        "vi": "Màn hình thật của ứng dụng, lấy từ báo cáo đồ án. Vật chưa chắc thì ứng dụng hỏi lại trước khi chỉ thùng.",
        "en": "Real app screen from the project report. When unsure, the app asks before naming a bin."
      },
      "sourceUrl": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/docs/report/figures/ss_d_classify_result.jpg"
    },
    "screenshots": [
      {
        "id": "detection-result",
        "src": "/images/projects/waste-ai-danang-result.webp",
        "width": 1262,
        "height": 1110,
        "alt": {
          "vi": "Kết quả phân loại: ứng dụng khoanh túi nhựa và thùng carton trong ảnh, bên phải hỏi vật có dính thức ăn không.",
          "en": "Classification result: the app outlines a plastic bag and a carton in the photo and asks on the right whether each is food-soiled."
        },
        "caption": {
          "vi": "Màn hình thật của ứng dụng, lấy từ báo cáo đồ án. Vật chưa chắc thì ứng dụng hỏi lại trước khi chỉ thùng.",
          "en": "Real app screen from the project report. When unsure, the app asks before naming a bin."
        },
        "sourceUrl": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/docs/report/figures/ss_d_classify_result.jpg"
      },
      {
        "id": "phone-flow",
        "src": "/images/projects/waste-ai-danang-phone.webp",
        "width": 1420,
        "height": 940,
        "alt": {
          "vi": "Ba màn hình điện thoại: chai nhựa bỏ được ngay, cảnh báo pin phải giữ riêng, biểu mẫu báo điểm rác có bản đồ Đà Nẵng.",
          "en": "Three phone screens: a plastic bottle ready to bin, a battery warning to keep it separate, and a litter report form with a map of Da Nang."
        },
        "caption": {
          "vi": "Trên điện thoại: chỉ thùng, cảnh báo pin, báo điểm rác. Ảnh pin: Eric.Ray, CC BY 2.0. Bản đồ: © OpenStreetMap.",
          "en": "On a phone: naming the bin, warning about batteries, reporting litter. Battery photo: Eric.Ray, CC BY 2.0. Map: © OpenStreetMap."
        },
        "sourceUrl": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/docs/report/figures/ss_m_classify_mid.png"
      },
      {
        "id": "litter-map",
        "src": "/images/projects/waste-ai-danang-map.webp",
        "width": 1280,
        "height": 790,
        "alt": {
          "vi": "Bản đồ điểm rác ở Đà Nẵng, bên phải là khung gửi phản ánh.",
          "en": "Litter map of Da Nang with the report form on the right."
        },
        "caption": {
          "vi": "Bản đồ điểm rác. Các điểm đang hiện là dữ liệu chạy thử. Bản đồ: © OpenStreetMap.",
          "en": "Litter map. The points shown are test data. Map: © OpenStreetMap."
        },
        "sourceUrl": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/docs/report/figures/ss_d_map.jpg"
      }
    ],
    "missingAssets": {
      "vi": [
        "Ảnh thử nghiệm chụp tại Đà Nẵng."
      ],
      "en": [
        "Test photos taken in Da Nang."
      ]
    },
    "timeline": [
      {
        "date": "2026-12-17T09:55:57Z",
        "label": {
          "vi": "Chốt mô hình demo và hoàn thành báo cáo đồ án",
          "en": "Demo model frozen and project report completed"
        },
        "sourceId": "revision"
      }
    ],
    "sources": [
      {
        "id": "revision",
        "label": "Public commit / ef7d56c",
        "kind": "revision",
        "url": "https://github.com/HuyVo117/waste-ai-danang/commit/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e"
      },
      {
        "id": "readme",
        "label": "README.md",
        "kind": "readme",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/README.md"
      },
      {
        "id": "report",
        "label": "docs/report/BAO_CAO_DO_AN.md",
        "kind": "readme",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/docs/report/BAO_CAO_DO_AN.md"
      },
      {
        "id": "decisions",
        "label": "docs/DECISIONS.md",
        "kind": "readme",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/docs/DECISIONS.md"
      },
      {
        "id": "frontend",
        "label": "frontend/src/demo/ClassifyPage.jsx",
        "kind": "code",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/frontend/src/demo/ClassifyPage.jsx"
      },
      {
        "id": "manifest",
        "label": "frontend/package.json",
        "kind": "manifest",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/frontend/package.json"
      },
      {
        "id": "api",
        "label": "backend/app/main.py",
        "kind": "code",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/backend/app/main.py"
      },
      {
        "id": "database",
        "label": "backend/app/database.py",
        "kind": "code",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/backend/app/database.py"
      },
      {
        "id": "detector",
        "label": "backend/app/yolo_detector.py",
        "kind": "code",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/backend/app/yolo_detector.py"
      },
      {
        "id": "decision",
        "label": "backend/app/decision_engine.py",
        "kind": "code",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/backend/app/decision_engine.py"
      },
      {
        "id": "cities",
        "label": "backend/app/city_rules.py",
        "kind": "code",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/backend/app/city_rules.py"
      },
      {
        "id": "training",
        "label": "scripts/train_yolo_pilot.py",
        "kind": "code",
        "url": "https://github.com/HuyVo117/waste-ai-danang/blob/ef7d56ccc8c1211deb5456125d8d74dd704b5e7e/scripts/train_yolo_pilot.py"
      }
    ],
    "caseStudy": {
      "status": "ready",
      "sections": [
        {
          "id": "objective",
          "title": {
            "vi": "Bài toán & Vai trò của tôi",
            "en": "Problem & My Role"
          },
          "paragraphs": {
            "vi": [
              "Luật Bảo vệ môi trường 2020 chia rác sinh hoạt thành ba nhóm và yêu cầu phân loại tại nguồn. Nhưng cầm một cốc giấy dính trà sữa hay một viên pin trên tay, nhiều người không chắc phải bỏ vào đâu. Ở Đà Nẵng, rác còn nằm ngoài đường và bờ biển, người thấy cũng thường không biết báo cho ai.",
              "Nhóm tôi làm một ứng dụng web cho cả hai việc: chụp ảnh để biết bỏ thùng nào, và gửi ảnh kèm vị trí để báo điểm rác. Tôi là Team Lead, điều phối nhóm, review và tích hợp mô hình với backend và frontend."
            ],
            "en": [
              "Vietnam’s 2020 Law on Environmental Protection splits household waste into three groups and requires sorting at the source. Yet with a milk-tea-stained paper cup or a battery in hand, many people are unsure where it goes. In Da Nang, litter also lies on streets and beaches, and people who see it often do not know whom to tell.",
              "My team built one web app for both: take a photo to learn which bin to use, and send a photo with a location to report litter. I am the Team Lead, coordinating the team, reviewing, and integrating the model with the backend and frontend."
            ]
          },
          "sourceIds": [
            "report",
            "readme"
          ]
        },
        {
          "id": "approach",
          "title": {
            "vi": "Từ một nhãn cho cả ảnh đến từng vật",
            "en": "From One Label per Image to Each Object"
          },
          "paragraphs": {
            "vi": [
              "Bản đầu dùng MobileNetV3, mỗi ảnh ra một nhãn vật liệu. Ảnh thật thường có nhiều vật, và thùng rác phụ thuộc vào loại vật chứ không chỉ vật liệu. Vì vậy nhóm chuyển sang YOLO26n để khoanh từng vật theo chín nhóm.",
              "Kết quả nhận diện không đi thẳng ra thùng rác. Decision Engine xếp mỗi vật vào một trong bốn trạng thái: chỉ thùng ngay, hỏi thêm một câu, đề nghị chụp lại, hoặc cảnh báo nguy hại. Pin có bộ phân loại riêng vì bỏ nhầm pin gây nguy hiểm cho người thu gom."
            ],
            "en": [
              "The first version used MobileNetV3, giving each image one material label. Real photos often hold several objects, and the right bin depends on the kind of object, not only its material. The team therefore moved to YOLO26n, which outlines each object in nine groups.",
              "A detection does not go straight to a bin. A Decision Engine puts each object into one of four states: name the bin, ask one more question, request another photo, or raise a hazard warning. Batteries have their own classifier because a misplaced battery endangers collection workers."
            ]
          },
          "sourceIds": [
            "report",
            "detector",
            "decision",
            "decisions"
          ]
        },
        {
          "id": "architecture",
          "title": {
            "vi": "Kiến trúc hệ thống",
            "en": "System Architecture"
          },
          "paragraphs": {
            "vi": [
              "Một laptop làm máy chủ, chạy FastAPI và phục vụ cả giao diện React lẫn API. Điện thoại quét mã QR rồi mở bằng trình duyệt qua mạng nội bộ, không cần cài ứng dụng và không gửi ảnh lên dịch vụ đám mây.",
              "Ảnh phân loại không được lưu; kết quả chỉ giữ trong bộ nhớ tối đa ba giờ. SQLite chỉ lưu ảnh và tọa độ khi người dùng bấm gửi phản ánh. Quy định từng thành phố tách khỏi mô hình, nên cùng một vật có thể đổi thùng khi chuyển từ Đà Nẵng sang Nagasaki hay Yokkaichi mà không phải chạy lại mô hình."
            ],
            "en": [
              "A laptop acts as the server, running FastAPI and serving both the React interface and the API. Phones scan a QR code and use the browser over the local network, with nothing to install and no photo sent to a cloud service.",
              "Classified photos are not stored; results stay in memory for at most three hours. SQLite keeps a photo and coordinates only when the user submits a report. City rules are separate from the model, so the same object can change bins between Da Nang, Nagasaki, and Yokkaichi without running the model again."
            ]
          },
          "sourceIds": [
            "report",
            "api",
            "database",
            "cities",
            "manifest"
          ]
        },
        {
          "id": "highlights",
          "title": {
            "vi": "Chọn mô hình bằng số đo",
            "en": "Choosing the Model by Measurement"
          },
          "paragraphs": {
            "vi": [
              "Nhóm huấn luyện detector chín lần và chấm trên các tập kiểm thử đã khóa bằng mã băm, kèm khoảng tin cậy 95%. Bản đầu tiên vẫn được chọn: đúng nhóm 11/12 ảnh demo, khoảng 23 ms mỗi ảnh trên CPU. Bản lớn hơn có mAP cao hơn trên hai tập nhưng chỉ đúng 3/12 ảnh demo.",
              "Trên 182 vật chụp gần, bản được chọn không chỉ sai thùng lần nào, nhưng cũng chỉ chỉ đúng thùng cho 98 vật. Số còn lại được đề nghị chụp lại hoặc bị bỏ sót. Bộ lọc pin đạt precision 0,998 và recall 0,981 trên tập kiểm thử phát triển."
            ],
            "en": [
              "The team trained the detector nine times and scored it on test sets locked by hash, with 95% confidence intervals. The first version was kept: it got 11 of 12 demo photos right at about 23 ms per image on a CPU. A larger model scored higher mAP on two sets but got only 3 of 12 demo photos right.",
              "Across 182 close-up objects the chosen model never named a wrong bin, but it named the right one for only 98. The rest were sent back for another photo or missed. The battery filter reached 0.998 precision and 0.981 recall on the development test set."
            ]
          },
          "sourceIds": [
            "report",
            "training",
            "decisions"
          ]
        },
        {
          "id": "challenges",
          "title": {
            "vi": "Giới hạn & Hướng tiếp theo",
            "en": "Limits & Next Steps"
          },
          "paragraphs": {
            "vi": [
              "Mô hình nhận tốt vật chụp gần nhưng rất kém với rác nhỏ ở lề đường: chỉ tìm thấy khoảng 19% số vật. Tập kiểm thử chụp gần mới có chai và lon, chưa có ảnh nào chụp tại Đà Nẵng. Phản ánh điểm rác được lưu cho đơn vị xử lý xem, chưa tự gửi sang hệ thống của thành phố.",
              "Việc tiếp theo là chụp và gắn nhãn vài trăm ảnh ở Đà Nẵng, khóa làm tập kiểm thử rồi mới huấn luyện lại. Sau đó là thử chạy mô hình ngay trên điện thoại."
            ],
            "en": [
              "The model handles close-up objects well but is very weak on small roadside litter, finding only about 19% of objects. The close-up test set holds only bottles and cans, and no test photo was taken in Da Nang. Litter reports are stored for cleanup units to view and are not yet sent to the city’s own system.",
              "The next step is to photograph and label a few hundred images in Da Nang, lock them as a test set, and only then retrain. After that comes trying the model directly on phones."
            ]
          },
          "sourceIds": [
            "report"
          ]
        }
      ],
      "pending": {
        "vi": [
          "Thu thập ảnh tại Đà Nẵng làm tập kiểm thử trước khi huấn luyện lại."
        ],
        "en": [
          "Collect Da Nang photos as a test set before retraining."
        ]
      }
    },
    "translations": {
      "vi": {
        "category": "TRÍ TUỆ NHÂN TẠO",
        "summary": "Ứng dụng web chụp ảnh để biết rác bỏ thùng nào theo quy định ở Đà Nẵng, và gửi ảnh kèm vị trí để báo điểm rác.",
        "description": [
          "Người dùng chụp ảnh bằng điện thoại. YOLO26n khoanh từng vật, sau đó ứng dụng chỉ thùng, hỏi lại khi chưa chắc hoặc cảnh báo nếu nghi là pin. Gặp rác ngoài đường, người dùng gửi luôn ảnh và vị trí cho đơn vị xử lý.",
          "Đây là đồ án chuyên ngành, tiếp nối dự án AI Waste Classification trước đó. Dự án ghi lại cả những lần huấn luyện không tốt hơn và những điều số liệu chưa chứng minh được."
        ]
      },
      "en": {
        "category": "ARTIFICIAL INTELLIGENCE",
        "summary": "A web app that reads a photo to say which bin an item belongs in under Da Nang’s rules, and sends a photo with a location to report litter.",
        "description": [
          "Users take a photo on their phone. YOLO26n outlines each object, then the app names the bin, asks when unsure, or warns if it suspects a battery. For litter outdoors, users can send the photo and location to a cleanup unit.",
          "This is a university specialisation project that continues the earlier AI Waste Classification work. It also records training runs that did not improve results and what the numbers do not prove."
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
        "vi": "Project Lead — Game Design & Technical Direction",
        "en": "Project Lead — Game Design & Technical Direction"
      },
      "credits": {
        "vi": [],
        "en": []
      },
      "note": {
        "vi": "Dự án game 2D do HuyVo117 phát triển ý tưởng gameplay, thiết kế hệ thống tương tác vật lý và tối ưu hóa game loop trên nền tảng Flutter/Flame.",
        "en": "2D game project by HuyVo117, driving gameplay design, 2D physics integration, and game loop optimization with Flutter and Flame."
      }
    },
    "githubUrl": "https://github.com/HuyVo117/MergeBallGame",
    "demoPath": "blog/merge-queue#demo",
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
        "vi": "Engine vật lý Box2D và vòng lặp gameplay hoàn chỉnh, sẵn sàng mở rộng màn chơi.",
        "en": "Complete Box2D physics simulation and gameplay loop, ready for further level expansion."
      },
      "version": "1.0.0+1"
    },
    "coverImage": {
      "id": "ball-levels",
      "src": "/images/projects/merge-ball-levels.webp",
      "width": 1200,
      "height": 760,
      "alt": {
        "vi": "Bên trái là một ván Merge Ball đang chơi; bên phải là 11 cấp bóng từ Cherry đến Watermelon, vẽ đúng tỉ lệ.",
        "en": "A Merge Ball game in progress on the left; the 11 ball levels from Cherry to Watermelon, drawn to scale, on the right."
      },
      "caption": {
        "vi": "Ván chơi chụp từ bản chơi thử trên website này. Kích thước và màu 11 cấp bóng lấy từ mã gốc.",
        "en": "The game was captured from the playable version on this site. Sizes and colours of the 11 levels come from the original code."
      },
      "sourceUrl": "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/game/config/game_config.dart"
    },
    "screenshots": [
      {
        "id": "ball-levels",
        "src": "/images/projects/merge-ball-levels.webp",
        "width": 1200,
        "height": 760,
        "alt": {
          "vi": "Bên trái là một ván Merge Ball đang chơi; bên phải là 11 cấp bóng từ Cherry đến Watermelon, vẽ đúng tỉ lệ.",
          "en": "A Merge Ball game in progress on the left; the 11 ball levels from Cherry to Watermelon, drawn to scale, on the right."
        },
        "caption": {
          "vi": "Ván chơi chụp từ bản chơi thử trên website này. Kích thước và màu 11 cấp bóng lấy từ mã gốc.",
          "en": "The game was captured from the playable version on this site. Sizes and colours of the 11 levels come from the original code."
        },
        "sourceUrl": "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/game/config/game_config.dart"
      }
    ],
    "missingAssets": {
      "vi": [
        "Ảnh chụp màn hình thực tế của gameplay, bảng điểm số và giao diện game over."
      ],
      "en": [
        "Production captures of in-game physics, score overlays, and game-over states."
      ]
    },
    "timeline": [
      {
        "date": "2026-05-06T17:06:21Z",
        "label": {
          "vi": "Cột mốc hoàn thiện gameplay hợp nhất bóng và mô phỏng vật lý 2D với Flame Forge2D",
          "en": "Core gameplay and 2D physics simulation milestone using Flame Forge2D"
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
            "vi": "Ý tưởng Gameplay & Mục tiêu kỹ thuật",
            "en": "Game Concept & Engineering Goals"
          },
          "paragraphs": {
            "vi": [
              "Merge Ball là trò chơi giải đố vật lý: người chơi chọn vị trí thả, còn độ nảy, ma sát và va chạm quyết định phần còn lại.",
              "Mục tiêu kỹ thuật là giữ thế giới vật lý ổn định khi nhiều bóng hợp nhất cùng lúc, và tách phần hiển thị điểm khỏi phần mô phỏng."
            ],
            "en": [
              "Conceived an engaging 2D physics puzzle game combining strategic ball positioning with realistic restitution, elasticity, and gravity dynamics.",
              "The engineering goal was to keep the physics world stable when several balls merge at once, and to keep the score display separate from the simulation."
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
            "vi": "Mô phỏng vật lý & Hàng đợi va chạm",
            "en": "Physics Engine & Contact Queueing"
          },
          "paragraphs": {
            "vi": [
              "Lớp MergeBallGame kế thừa Forge2DGame, quản lý trọng lực, các vách ngăn của bồn chứa và đường dẫn hướng động khi người chơi chạm kéo trên màn hình.",
              "Điểm mấu chốt trong xử lý va chạm: thay vì hủy và tạo mới vật thể ngay trong callback va chạm của Box2D (dễ gây lỗi memory hoặc crash vật lý), hệ thống đưa các cặp bóng hợp lệ vào một hàng đợi để xử lý tuần tự trong hàm update."
            ],
            "en": [
              "MergeBallGame extends Forge2DGame, orchestrating gravity, boundary walls, and interactive drop guide trajectories translated from viewport touch coordinates.",
              "Critical collision design: rather than mutating or creating physics bodies directly inside Box2D contact callbacks (which leads to state corruption), qualifying pairs are queued and dispatched safely during the game update tick."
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
            "vi": "Kiến trúc Game Loop & Cấu hình tập trung",
            "en": "Game Loop & Configuration"
          },
          "paragraphs": {
            "vi": [
              "Ứng dụng Flutter bọc GameWidget kết hợp với overlayBuilderMap để hiển thị giao diện điểm số (score) và màn hình kết thúc (game over) phía trên khung game.",
              "GameConfig đóng vai trò trung tâm lưu trữ toàn bộ tham số cân bằng game: kích thước bồn chứa, gia tốc trọng lực, thời gian chờ thả bóng và đặc tính kích thước/màu sắc của từng cấp độ bóng."
            ],
            "en": [
              "A Flutter MaterialApp orchestrates GameWidget alongside overlayBuilderMap, cleanly layering score displays and game-over dialogs over the active canvas.",
              "GameConfig acts as the single source of truth for tuning parameters: container dimensions, gravity vectors, drop cooldown intervals, and radial/mass properties per ball tier."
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
            "vi": "Thuật toán hợp nhất & Xử lý phản lực",
            "en": "Merge Mechanics & Impulse Propagation"
          },
          "paragraphs": {
            "vi": [
              "Thuật toán hợp nhất tự động loại bỏ các cặp va chạm trùng lặp, tính toán tọa độ trung điểm giữa hai bóng cũ để sinh ra bóng cấp cao hơn, đồng thời áp một lực xung lượng (linear impulse) đẩy nhẹ các vật thể lân cận.",
              "Hệ thống vạch giới hạn (deadline timer) theo dõi thời gian bóng chạm hoặc vượt quá ngưỡng trên cùng; nếu vượt quá 2 giây, trạng thái game over sẽ được kích hoạt."
            ],
            "en": [
              "The merge logic deduplicates contact pairs, computes the exact midpoint of colliding bodies to spawn the next-tier ball, and applies radial impulse forces to perturb neighboring balls.",
              "A container deadline tracking mechanism monitors balls exceeding the upper threshold; exceeding the 2-second grace period triggers the game-over condition and displays the final score."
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
            "vi": "Thách thức vật lý & Kế hoạch mở rộng",
            "en": "Physics Challenges & Evolution"
          },
          "paragraphs": {
            "vi": [
              "Bóng lớn có thể xuyên qua vật khác khi di chuyển nhanh (tunneling). Game bật chế độ bullet của Box2D cho bóng từ cấp 8 trở lên để giảm hiện tượng này.",
              "Điểm số hiện tại được lưu trong bộ nhớ phiên chơi; việc tích hợp lưu trữ bền vững hoặc bảng xếp hạng trực tuyến là những hướng cải tiến có thể mở rộng tiếp theo."
            ],
            "en": [
              "Large balls can pass through other bodies when they move fast (tunneling). The game turns on Box2D's bullet mode for balls of level 8 and above to reduce it.",
              "Scores are currently managed within runtime session memory; persistent storage and online leaderboards represent future enhancement concepts."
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
          "Kế hoạch khảo sát cơ chế lưu trữ điểm số bền vững và tối ưu hóa hiệu năng render vật lý đa nền tảng."
        ],
        "en": [
          "Planned exploration of persistent score storage and cross-platform physics rendering optimizations."
        ]
      }
    },
    "translations": {
      "vi": {
        "category": "GAME / VẬT LÝ 2D",
        "summary": "Trò chơi thả và hợp nhất bóng vật lý 2D xây dựng bằng Flutter và Flame Forge2D, dùng hàng đợi để xử lý các cặp bóng va chạm.",
        "description": [
          "Merge Ball Game lấy cảm hứng từ thể loại Suika Game, nơi người chơi tính toán quỹ đạo thả bóng vào bồn chứa để hợp nhất các cặp bóng cùng cấp độ thành quả bóng lớn hơn và đạt điểm số tối đa.",
          "Trọng tâm kỹ thuật là mô phỏng vật lý bằng Box2D (Forge2D). Các cặp bóng va chạm cùng lúc được đưa vào hàng đợi và hợp nhất sau mỗi bước vật lý."
        ]
      },
      "en": {
        "category": "GAME / 2D PHYSICS",
        "summary": "2D physics drop-and-merge game built with Flutter and Flame Forge2D, with a queue that handles colliding pairs.",
        "description": [
          "Merge Ball Game is inspired by the Suika puzzle genre, challenging players to strategically drop balls into a container to merge identical tiers into larger balls and maximize scores.",
          "The technical focus is physics simulation with Box2D (Forge2D). Pairs that collide at the same time enter a queue and merge after each physics step."
        ]
      }
    }
  },
  {
    "id": "CF-04",
    "slug": "gugugaga",
    "title": "GuGuGaGa",
    "subtitle": "— Food Delivery",
    "category": "mobile",
    "technologies": [
      "Flutter",
      "Dart",
      "Node.js",
      "Express",
      "React",
      "Python",
      "PyTorch",
      "Firebase"
    ],
    "status": "published",
    "featured": true,
    "displayOrder": 4,
    "ownership": {
      "kind": "personal-attributed",
      "repositoryOwner": "HuyVo117",
      "attribution": "readme",
      "role": {
        "vi": "Project Lead — Full-Stack Architecture & Technology Strategy",
        "en": "Project Lead — Full-Stack Architecture & Technology Strategy"
      },
      "credits": {
        "vi": [],
        "en": []
      },
      "note": {
        "vi": "Dự án nền tảng giao đồ ăn đa dịch vụ do HuyVo117 định hướng kiến trúc tổng thể, đề xuất tech stack và chỉ đạo tích hợp từ mobile app đến cloud services.",
        "en": "Multi-service food delivery platform led by HuyVo117, driving end-to-end architecture, technology stack selection, and service integration."
      }
    },
    "githubUrl": "https://github.com/HuyVo117/GuGuGaGa",
    "snapshot": {
      "commit": "79d016784f7875f6e72a7e05df6a0f7e3ff4e585",
      "reviewedAt": "2026-11-13",
      "lastCommitAt": "2026-09-21T03:20:29Z",
      "runtimeTested": false,
      "visibility": "public",
      "fork": false
    },
    "development": {
      "state": "implementation-present",
      "note": {
        "vi": "Mã nguồn bao gồm đầy đủ 5 phân hệ: app khách hàng, app shipper, web admin, backend REST API và AI microservice.",
        "en": "Full codebase comprising 5 subsystems: customer app, shipper app, web admin dashboard, backend REST API, and AI microservice."
      },
      "version": "1.0.0"
    },
    "coverImage": {
      "id": "admin-products",
      "src": "/images/projects/gugugaga-admin-products.webp",
      "width": 1440,
      "height": 900,
      "alt": {
        "vi": "Trang quản trị GuGuGaGa: danh sách món ăn với tên, danh mục và giá.",
        "en": "GuGuGaGa admin panel: the dish list with name, category and price."
      },
      "caption": {
        "vi": "Trang quản trị chạy từ mã nguồn đã ghim, hiển thị dữ liệu mẫu của repo, chưa kết nối máy chủ.",
        "en": "Admin panel running from the pinned source with the repository's sample data, without the backend connected."
      },
      "sourceUrl": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/Admin/src/pages/Products.jsx"
    },
    "screenshots": [
      {
        "id": "admin-products",
        "src": "/images/projects/gugugaga-admin-products.webp",
        "width": 1440,
        "height": 900,
        "alt": {
          "vi": "Trang quản trị GuGuGaGa: danh sách món ăn với tên, danh mục và giá.",
          "en": "GuGuGaGa admin panel: the dish list with name, category and price."
        },
        "caption": {
          "vi": "Trang quản trị chạy từ mã nguồn đã ghim, hiển thị dữ liệu mẫu của repo, chưa kết nối máy chủ.",
          "en": "Admin panel running from the pinned source with the repository's sample data, without the backend connected."
        },
        "sourceUrl": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/Admin/src/pages/Products.jsx"
      },
      {
        "id": "order-flow",
        "src": "/images/projects/gugugaga-flow-vi.webp",
        "srcEn": "/images/projects/gugugaga-flow-en.webp",
        "width": 1200,
        "height": 810,
        "alt": {
          "vi": "Sơ đồ sáu bước của một đơn hàng: tìm món, đặt món, thanh toán, điều phối, giao hàng, theo dõi.",
          "en": "Six steps of an order: find a dish, order, pay, dispatch, deliver, track."
        },
        "caption": {
          "vi": "Sơ đồ vẽ theo mã nguồn đã ghim.",
          "en": "Diagram drawn from the pinned source."
        },
        "sourceUrl": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/Backend/src/services/order.service.js"
      },
      {
        "id": "admin-login",
        "src": "/images/projects/gugugaga-admin-login.webp",
        "width": 1440,
        "height": 900,
        "alt": {
          "vi": "Màn hình đăng nhập trang quản trị GuGuGaGa với ô số điện thoại và mật khẩu.",
          "en": "GuGuGaGa admin sign-in screen with phone number and password fields."
        },
        "caption": {
          "vi": "Trang đăng nhập quản trị, chạy từ mã nguồn đã ghim.",
          "en": "Admin sign-in page running from the pinned source."
        },
        "sourceUrl": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/Admin/src/pages/Login.jsx"
      }
    ],
    "missingAssets": {
      "vi": [
        "Ảnh chụp màn hình thực tế từ luồng đặt món khách hàng và điều hướng shipper."
      ],
      "en": [
        "Live screenshots from the customer ordering flow and shipper navigation."
      ]
    },
    "timeline": [
      {
        "date": "2026-09-21T03:20:29Z",
        "label": {
          "vi": "Đóng gói kiến trúc hoàn chỉnh cho toàn bộ hệ thống GuGuGaGa",
          "en": "Architecture integration milestone across all GuGuGaGa subsystems"
        },
        "sourceId": "revision"
      }
    ],
    "sources": [
      {
        "id": "revision",
        "label": "Public commit / 79d0167",
        "kind": "revision",
        "url": "https://github.com/HuyVo117/GuGuGaGa/commit/79d016784f7875f6e72a7e05df6a0f7e3ff4e585"
      },
      {
        "id": "readme",
        "label": "README.md",
        "kind": "readme",
        "url": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/README.md"
      },
      {
        "id": "backend-server",
        "label": "Backend/src/server.js",
        "kind": "code",
        "url": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/Backend/src/server.js"
      },
      {
        "id": "backend-manifest",
        "label": "Backend/package.json",
        "kind": "manifest",
        "url": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/Backend/package.json"
      },
      {
        "id": "ai-service",
        "label": "AI_Service/app.py",
        "kind": "code",
        "url": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/AI_Service/app.py"
      },
      {
        "id": "admin-manifest",
        "label": "Admin/package.json",
        "kind": "manifest",
        "url": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/Admin/package.json"
      },
      {
        "id": "customer-manifest",
        "label": "gugugaga/pubspec.yaml",
        "kind": "manifest",
        "url": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/gugugaga/pubspec.yaml"
      },
      {
        "id": "shipper-manifest",
        "label": "gugugaga shipper/pubspec.yaml",
        "kind": "manifest",
        "url": "https://github.com/HuyVo117/GuGuGaGa/blob/79d016784f7875f6e72a7e05df6a0f7e3ff4e585/gugugaga%20shipper/pubspec.yaml"
      }
    ],
    "caseStudy": {
      "status": "ready",
      "sections": [
        {
          "id": "objective",
          "title": {
            "vi": "Tầm nhìn hệ sinh thái & Vai trò lãnh đạo",
            "en": "Ecosystem Vision & Leadership Role"
          },
          "paragraphs": {
            "vi": [
              "GuGuGaGa là nền tảng đặt và giao đồ ăn, nơi ba nhóm người dùng cùng theo dõi một đơn hàng: khách hàng, shipper và quản trị viên nhà hàng.",
              "Với vai trò Project Lead, tôi đề xuất kiến trúc end-to-end, thiết lập lộ trình phân rã microservices và lựa chọn công nghệ cho từng thành phần."
            ],
            "en": [
              "GuGuGaGa is a food ordering and delivery platform where three groups follow the same order: customers, delivery drivers, and restaurant administrators.",
              "Serving as Project Lead, I spearheaded the end-to-end architecture, defined service decomposition boundaries, and selected the technology for each tier."
            ]
          },
          "sourceIds": [
            "readme",
            "backend-server"
          ]
        },
        {
          "id": "approach",
          "title": {
            "vi": "Chiến lược công nghệ đa nền tảng",
            "en": "Multi-Tier Technology Strategy"
          },
          "paragraphs": {
            "vi": [
              "Lựa chọn Flutter cho cả ứng dụng Khách hàng (gugugaga) và ứng dụng Shipper (gugugaga shipper) để tái sử dụng tối đa logic nghiệp vụ, và dùng chung một ngôn ngữ cho cả hai ứng dụng.",
              "Xây dựng cổng quản trị web cho nhà hàng bằng React và Vite, kết hợp backend Node.js/Express lưu dữ liệu trên Firebase Firestore. Ứng dụng di động cập nhật trạng thái đơn bằng cách hỏi lại máy chủ theo chu kỳ."
            ],
            "en": [
              "Adopted Flutter across both the Customer app (gugugaga) and Shipper app (gugugaga shipper) to reuse business logic and keep both apps in one language.",
              "Engineered the restaurant operations panel with React and Vite, backed by a Node.js/Express API that stores data in Firebase Firestore. The mobile apps refresh order status by polling the server."
            ]
          },
          "sourceIds": [
            "customer-manifest",
            "shipper-manifest",
            "admin-manifest",
            "backend-manifest"
          ]
        },
        {
          "id": "architecture",
          "title": {
            "vi": "Kiến trúc phân tầng & Tích hợp AI Microservice",
            "en": "Layered Architecture & AI Microservice"
          },
          "paragraphs": {
            "vi": [
              "Kiến trúc hệ thống được phân tầng rõ rệt: Mobile Apps và React Web giao tiếp với Backend trung tâm qua REST API; Backend quản lý dữ liệu và lưu thông báo trong ứng dụng cho từng người dùng.",
              "Tách biệt AI Service thành một microservice độc lập viết bằng Python/Flask, chuyên trách nạp mô hình PyTorch để nhận diện món ăn từ hình ảnh, tách khỏi luồng đặt hàng chính."
            ],
            "en": [
              "The decoupled system architecture connects mobile clients and web interfaces through a centralized REST API, which manages persistence and stores in-app notifications for each user.",
              "Isolated the AI vision engine into an autonomous Python/Flask microservice, which runs PyTorch food recognition separately from the ordering flow."
            ]
          },
          "sourceIds": [
            "backend-server",
            "ai-service",
            "readme"
          ]
        },
        {
          "id": "highlights",
          "title": {
            "vi": "Điểm nhấn kỹ thuật & Luồng xử lý đơn hàng",
            "en": "Technical Highlights & Order Workflow"
          },
          "paragraphs": {
            "vi": [
              "Luồng đặt hàng khép kín: Khách hàng chọn món hoặc quét ảnh AI để gợi ý món ăn → Backend tạo đơn và gửi thông báo → Shipper nhận đơn và cập nhật trạng thái di chuyển → Admin theo dõi tiến độ tổng thể.",
              "Hệ thống backend triển khai middleware xác thực JWT, phân quyền theo vai trò và luồng xác thực riêng cho shipper."
            ],
            "en": [
              "Closed-loop order lifecycle: Customer adds items or triggers AI photo dish suggestions → Backend creates the order and a notification → Shipper accepts it and updates its status → Admin follows overall progress.",
              "The backend architecture implements JWT authentication middleware, role-based access control, and a separate authentication flow for drivers."
            ]
          },
          "sourceIds": [
            "backend-server",
            "ai-service"
          ]
        },
        {
          "id": "challenges",
          "title": {
            "vi": "Thách thức mở rộng & Kế hoạch tối ưu",
            "en": "Scaling Challenges & Future Roadmap"
          },
          "paragraphs": {
            "vi": [
              "Điểm cần cải thiện là xung đột khi nhiều shipper cùng nhận một đơn. Backend hiện kiểm tra đơn đã có tài xế chưa rồi mới ghi; bước tiếp theo là gộp hai thao tác này vào một transaction của Firestore.",
              "Kế hoạch nâng cấp hệ thống bao gồm tích hợp thuật toán phân bổ đơn hàng thông minh dựa trên vị trí địa lý thực tế (geofencing) và đóng gói toàn bộ microservices bằng Docker/Kubernetes."
            ],
            "en": [
              "One area to improve is several drivers accepting the same order at once. The backend currently checks for an assigned driver and then writes; the next step is to combine both in a single Firestore transaction.",
              "Future engineering iterations focus on deploying geofencing-driven driver assignment algorithms and containerizing the entire microservices mesh with Docker and Kubernetes."
            ]
          },
          "sourceIds": [
            "backend-server",
            "readme"
          ]
        }
      ],
      "pending": {
        "vi": [
          "Kế hoạch nâng cấp thuật toán định tuyến đơn hàng theo thời gian thực và triển khai cụm microservices trên Kubernetes."
        ],
        "en": [
          "Planned real-time order dispatch optimization and microservices containerization with Kubernetes."
        ]
      }
    },
    "translations": {
      "vi": {
        "category": "NỀN TẢNG FULL-STACK",
        "summary": "Hệ sinh thái đặt món ăn trực tuyến: 2 app di động Flutter (Khách hàng & Shipper), Web Admin React, Node.js API và dịch vụ nhận diện AI.",
        "description": [
          "GuGuGaGa kết nối khách hàng, shipper và quản trị viên nhà hàng trong một luồng đặt món, từ lúc chọn món đến khi giao xong.",
          "Một dịch vụ thị giác máy tính riêng, thiết kế cho 30 món Việt Nam, nhận diện món ăn qua hình ảnh để hỗ trợ tìm món."
        ]
      },
      "en": {
        "category": "FULL-STACK PLATFORM",
        "summary": "Food delivery platform: 2 Flutter mobile apps (Customer & Shipper), React Admin, Node.js API, and AI vision microservice.",
        "description": [
          "GuGuGaGa connects customers, delivery drivers, and restaurant administrators in one ordering flow, from choosing a dish to delivery.",
          "A separate computer vision service, designed for 30 Vietnamese dishes, recognizes food from photos to help customers find it."
        ]
      }
    }
  }
] satisfies readonly Project[];
