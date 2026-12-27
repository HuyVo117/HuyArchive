import type { Article } from "../types.ts";

const repo = "https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/game";

const contact = `void beginContact(Object other, Contact contact) {
  if (other is Ball && !isMerging && !other.isMerging) {
    if (level == other.level && level < GameConfig.maxLevel) {
      game.scheduleMerge(this, other);
    }
  }
}`;
const schedule = `for (final pair in _pendingMerges) {
  if ((pair.a == a && pair.b == b) || (pair.a == b && pair.b == a)) return;
}
_pendingMerges.add(_MergePair(a, b));`;
const process = `for (final pair in merges) {
  if (pair.a.isMerging || pair.b.isMerging) continue;
  if (!pair.a.isMounted || !pair.b.isMounted) continue;

  pair.a.isMerging = true;
  pair.b.isMerging = true;
  // ...
}`;

export const mergeQueue: Article = {
  slug: "merge-queue",
  status: "published",
  sources: [
    { label: "merge_ball_game.dart", url: `${repo}/merge_ball_game.dart` },
    { label: "components/ball.dart", url: `${repo}/components/ball.dart` },
  ],
  translations: {
    vi: {
      title: "Hợp nhất bóng mà không sửa thế giới vật lý giữa chừng",
      summary: "Trong Merge Ball, hai quả bóng chạm nhau chưa hợp nhất ngay. Chúng vào một hàng đợi, và hàng đợi này giải quyết ba vấn đề khác nhau.",
      publishedAt: "2026-12-24",
      paragraphs: [
        "Luật của Merge Ball ngắn gọn: hai quả bóng cùng cấp chạm nhau thì biến thành một quả lớn hơn. Cách viết đầu tiên người ta nghĩ tới là xóa hai quả cũ và tạo quả mới ngay trong hàm báo va chạm. Với Forge2D thì không nên làm vậy.",
        { demo: {
          title: "Chơi thử ngay tại đây",
          help: "Di chuột hoặc kéo ngón tay để ngắm, thả ra để bóng rơi. Dùng bàn phím: chọn khung chơi, bấm mũi tên trái hoặc phải rồi bấm phím cách.",
          score: "Điểm", next: "Cấp kế tiếp", over: "Hết lượt: có bóng nằm trên vạch đỏ quá 2 giây.", restart: "Chơi lại",
          note: "Đây là bản viết lại bằng TypeScript cho trang web này. Kích thước bóng, cách tính điểm và luật thua lấy từ mã gốc; phần vật lý đã được đơn giản hóa, bóng không xoay và không nảy. Ứng dụng gốc chạy bằng Flutter và Forge2D.",
          nojs: "Bản chơi thử cần JavaScript. Phần còn lại của bài vẫn đọc được bình thường.",
        } },
        { heading: "Không đổi thế giới khi nó đang tính" },
        "Forge2D gọi beginContact trong lúc đang tính một bước vật lý. Ở thời điểm đó thế giới bị khóa, không được tạo hay hủy vật thể. Vì vậy hàm va chạm chỉ ghi lại rằng cặp bóng này cần hợp nhất.",
        { code: contact },
        "Việc hợp nhất thật sự diễn ra trong update, sau khi super.update(dt) đã chạy xong bước vật lý.",
        { heading: "Một va chạm, hai lời báo" },
        "Cả hai quả bóng đều lắng nghe va chạm, nên một lần chạm có thể được báo hai lần: A chạm B và B chạm A. Hàng đợi kiểm tra cả hai chiều trước khi thêm cặp mới.",
        { code: schedule },
        { heading: "Ba quả cùng cấp" },
        "Khi ba quả cùng cấp chạm nhau trong một bước, hàng đợi có hai cặp A-B và B-C. Nếu xử lý cả hai, quả B sẽ được dùng hai lần. Cờ isMerging chặn việc đó: cặp đầu đánh dấu A và B, cặp sau thấy B đã được dùng nên bỏ qua.",
        { code: process },
        "Dòng kiểm tra isMounted lo trường hợp còn lại: một quả bóng đã rời khỏi thế giới trước khi tới lượt nó.",
        { heading: "Cảm giác nổ" },
        "Sau khi quả mới xuất hiện ở trung điểm, các quả xung quanh bị đẩy ra. Lực giảm theo bình phương của độ gần, nên quả sát bên bật mạnh còn quả ở rìa gần như không nhúc nhích. Cấp của quả mới càng cao thì lực càng lớn, và người chơi cảm nhận được sức nặng của lần hợp nhất.",
      ],
    },
    en: {
      title: "Merging balls without changing the physics world mid-step",
      summary: "In Merge Ball, two balls that touch do not merge right away. They enter a queue, and that queue solves three separate problems.",
      publishedAt: "2026-12-24",
      paragraphs: [
        "The rule of Merge Ball is short: when two balls of the same level touch, they become one larger ball. The first idea is to delete both balls and create the new one inside the collision callback. With Forge2D, that is a bad place to do it.",
        { demo: {
          title: "Play it right here",
          help: "Move the mouse or drag a finger to aim, then release to drop the ball. On a keyboard, focus the board, press the left or right arrow, then the space bar.",
          score: "Score", next: "Next level", over: "Game over: a ball stayed above the red line for 2 seconds.", restart: "Restart",
          note: "This is a TypeScript rewrite made for this site. Ball sizes, scoring and the losing rule come from the original code; the physics is simplified, so balls do not spin or bounce. The original app runs on Flutter and Forge2D.",
          nojs: "The playable version needs JavaScript. The rest of the article reads fine without it.",
        } },
        { heading: "Do not change the world while it is computing" },
        "Forge2D calls beginContact while it is computing a physics step. The world is locked at that point, and bodies cannot be created or destroyed. The callback therefore only records that this pair needs to merge.",
        { code: contact },
        "The actual merge happens in update, after super.update(dt) has finished the physics step.",
        { heading: "One collision, two reports" },
        "Both balls listen for contacts, so a single touch can be reported twice: A touches B, and B touches A. The queue checks both orders before it adds a pair.",
        { code: schedule },
        { heading: "Three balls of the same level" },
        "When three balls of the same level touch in one step, the queue holds two pairs, A-B and B-C. Processing both would use ball B twice. The isMerging flag prevents that: the first pair marks A and B, and the second pair is skipped because B is already taken.",
        { code: process },
        "The isMounted check covers the remaining case: a ball that left the world before its turn came.",
        { heading: "Making it pop" },
        "Once the new ball appears at the midpoint, nearby balls are pushed away. The force falls off with the square of closeness, so a ball right next to the merge jumps while one at the edge barely moves. Higher-level merges push harder, and the player feels the weight of each one.",
      ],
    },
  },
};
