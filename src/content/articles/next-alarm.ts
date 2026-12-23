import type { Article } from "../types.ts";

const repo = "https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up";

const candidate = `for (int offset = 0; offset <= 7; offset++) {
  final candidate = DateTime(
    now.year,
    now.month,
    now.day + offset,
    hour,
    minute,
  );
  // ...
}`;
const skipToday = `if (sortedDays.contains(candidate.weekday)) {
  // Nếu là hôm nay, chỉ tính nếu chưa qua giờ
  if (offset == 0 && !candidate.isAfter(now)) {
    continue;
  }
  return candidate;
}`;

export const nextAlarm: Article = {
  slug: "next-alarm-calculator",
  status: "published",
  sources: [
    { label: "next_alarm_calculator.dart", url: `${repo}/lib/features/alarms/domain/next_alarm_calculator.dart` },
  ],
  translations: {
    vi: {
      title: "Tính lần chuông kế tiếp: vì sao phải xét 8 ngày",
      summary: "Một tuần có 7 ngày, nhưng vòng lặp trong Wake Up chạy 8 lần. Lần thứ tám xử lý đúng một trường hợp dễ bị bỏ sót.",
      publishedAt: "2026-12-24",
      paragraphs: [
        "Báo thức lặp nghe có vẻ đơn giản: người dùng chọn giờ, chọn các thứ trong tuần, ứng dụng tìm lần kêu gần nhất. Trong Wake Up, việc này nằm trong NextAlarmCalculator, một lớp Dart thuần không phụ thuộc giao diện hay plugin.",
        { heading: "Thử từng ngày" },
        "Cách làm là đi từ hôm nay về phía trước, dựng thời điểm báo thức của từng ngày rồi kiểm tra ngày đó có nằm trong danh sách lặp không.",
        { code: candidate },
        "Vòng lặp chạy từ 0 đến 7, tức 8 lần. Giả sử hôm nay là thứ Ba, 8 giờ sáng, và báo thức chỉ lặp vào thứ Ba lúc 7 giờ 30. Hôm nay đã qua giờ, nên lần kêu kế tiếp là thứ Ba tuần sau, đúng 7 ngày nữa. Nếu chỉ xét 7 ngày, từ 0 đến 6, hàm sẽ không tìm thấy kết quả nào.",
        { heading: "Hôm nay là trường hợp riêng" },
        "Chỉ có hôm nay mới có thể đã qua giờ. Vì vậy điều kiện so sánh với thời điểm hiện tại chỉ áp dụng khi offset bằng 0.",
        { code: skipToday },
        "Dùng isAfter còn có nghĩa là báo thức đặt đúng vào phút hiện tại được tính là đã qua. Nhờ vậy, khi hàm được gọi ngay lúc chuông vừa kêu, nó trả về lần sau chứ không trả lại chính lần đang kêu.",
        { heading: "Cộng ngày, không cộng 24 giờ" },
        "Đoạn mã cộng offset vào trường ngày thay vì cộng một khoảng Duration. DateTime của Dart tự chuyển ngày 32 tháng 10 thành ngày 1 tháng 11, nên ranh giới tháng và năm không cần xử lý riêng. Ở những nơi có giờ mùa hè, một ngày có thể dài 23 hoặc 25 giờ. Cộng 24 giờ khi đó sẽ làm báo thức lệch đi một giờ, còn cộng ngày thì không.",
        { heading: "Truyền thời gian vào từ ngoài" },
        "Hàm nhận now làm tham số, không tự gọi DateTime.now(). Nhờ thế bài kiểm thử có thể đặt thời điểm tùy ý: 23 giờ 59 với báo thức lúc 0 giờ 30, tối 31 tháng 10, hay tối 31 tháng 12. Các trường hợp này đều có trong bộ test của dự án.",
      ],
    },
    en: {
      title: "Finding the next alarm: why the loop checks 8 days",
      summary: "A week has 7 days, but the loop in Wake Up runs 8 times. The eighth pass handles one case that is easy to miss.",
      publishedAt: "2026-12-24",
      paragraphs: [
        "A repeating alarm sounds simple: the user picks a time and some weekdays, and the app finds the nearest occurrence. In Wake Up this lives in NextAlarmCalculator, a plain Dart class with no dependency on the UI or any plugin.",
        { heading: "Trying one day at a time" },
        "The approach is to walk forward from today, build the alarm time for each day, and check whether that weekday is in the repeat list.",
        { code: candidate },
        "The loop runs from 0 to 7, which is 8 passes. Say today is Tuesday, 8:00, and the alarm repeats only on Tuesdays at 7:30. Today's time has passed, so the next occurrence is next Tuesday, exactly 7 days away. Checking only 7 days, from 0 to 6, would find nothing.",
        { heading: "Today is the special case" },
        "Only today's alarm can already be in the past, so the comparison with the current time applies only when offset is 0.",
        { code: skipToday },
        "Using isAfter also means that an alarm set for this exact moment counts as past. When the function is called just as an alarm rings, it returns the following occurrence and not the one that is ringing.",
        { heading: "Adding days, not 24 hours" },
        "The code adds offset to the day field instead of adding a Duration. Dart's DateTime turns October 32 into November 1, so month and year boundaries need no special handling. Where daylight saving time applies, a day can last 23 or 25 hours. Adding 24 hours would then shift the alarm by an hour; adding a day does not.",
        { heading: "Passing the time in" },
        "The function takes now as a parameter and never calls DateTime.now() itself. Tests can therefore set any moment they need: 23:59 with an alarm at 0:30, the evening of October 31, or the evening of December 31. All of these are in the project's test suite.",
      ],
    },
  },
};
