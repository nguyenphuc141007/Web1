import nodemailer from "nodemailer";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeHeader(value, maxLength = 160) {
  return String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, configured: false, message: "Dữ liệu gửi lên không hợp lệ." },
      { status: 400 }
    );
  }

  const cleanFullName = sanitizeHeader(body?.fullName, 120);
  const cleanStudentCode = sanitizeHeader(body?.studentCode, 120);
  const cleanEmail = sanitizeHeader(body?.email, 160);
  const cleanGoal = sanitizeHeader(body?.goal, 200);

  if (
    cleanFullName.length < 2 ||
    cleanStudentCode.length < 4 ||
    !EMAIL_REGEX.test(cleanEmail) ||
    cleanGoal.length === 0
  ) {
    return Response.json(
      { ok: false, configured: false, message: "Thông tin đăng ký chưa đầy đủ hoặc sai định dạng." },
      { status: 400 }
    );
  }

  const gmailUser = sanitizeHeader(process.env.GMAIL_USER, 160);
  const gmailAppPassword = String(process.env.GMAIL_APP_PASSWORD ?? "").replace(/\s+/g, "");
  const notifyTo = sanitizeHeader(process.env.WORKSHOP_NOTIFY_TO || gmailUser, 160);

  if (!gmailUser || !gmailAppPassword) {
    return Response.json(
      {
        ok: false,
        configured: false,
        message: "Gmail SMTP chưa được cấu hình trên Vercel.",
      },
      { status: 200 }
    );
  }

  const submittedAt = new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "medium",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date());

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const subject = `[NGÀY 3 BỮA] Đăng ký Workshop mới - ${cleanFullName} (${cleanStudentCode})`;

  const text = [
    "THÔNG TIN ĐĂNG KÝ WORKSHOP NGÀY 3 BỮA (ULIS - NHÓM 108)",
    "",
    `Họ và tên: ${cleanFullName}`,
    `Mã sinh viên / Khoa: ${cleanStudentCode}`,
    `Email liên hệ: ${cleanEmail}`,
    `Nội dung quan tâm: ${cleanGoal}`,
    `Thời gian đăng ký (VN): ${submittedAt}`,
    "",
    "Gợi ý: Bấm Trả lời (Reply) để phản hồi trực tiếp tới email của sinh viên.",
  ].join("\n");

  const html = `
    <div style="margin:0;padding:24px;background-color:#fbf9f6;font-family:'Be Vietnam Pro',Arial,sans-serif;color:#111827;">
      <div style="max-width:560px;margin:0 auto;background-color:#ffffff;border:1px solid rgba(0,0,0,0.12);border-radius:10px;overflow:hidden;">
        <div style="background-color:#234386;color:#ffffff;padding:20px 24px;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#ffc400;">
            NGÀY 3 BỮA · ULIS NHÓM 108
          </p>
          <h1 style="margin:0;font-size:20px;line-height:1.3;color:#ffffff;">
            Đăng ký Workshop mới từ website
          </h1>
        </div>

        <div style="padding:24px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;color:#4b5563;width:38%;">Họ và tên</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-weight:700;color:#234386;">${escapeHtml(cleanFullName)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;color:#4b5563;">MSV / Khoa (ULIS)</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-weight:600;">${escapeHtml(cleanStudentCode)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;color:#4b5563;">Email liên hệ</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-weight:600;">
                <a href="mailto:${escapeHtml(cleanEmail)}" style="color:#c44f0e;text-decoration:none;">${escapeHtml(cleanEmail)}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;color:#4b5563;">Nội dung quan tâm</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;">${escapeHtml(cleanGoal)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;color:#4b5563;">Thời gian gửi</td>
              <td style="padding:10px 0;color:#374151;">${escapeHtml(submittedAt)}</td>
            </tr>
          </table>

          <p style="margin:20px 0 0;padding:12px 14px;background-color:#fbf9f6;border-left:3px solid #ffc400;font-size:13px;color:#374151;">
            Bấm <strong>Trả lời (Reply)</strong> trên email này để gửi phòng học hoặc thông báo trực tiếp tới sinh viên.
          </p>
        </div>
      </div>
    </div>
  `.trim();

  try {
    await transporter.sendMail({
      from: `"NGÀY 3 BỮA - ULIS" <${gmailUser}>`,
      to: notifyTo,
      replyTo: cleanEmail,
      subject,
      text,
      html,
    });

    return Response.json({ ok: true, configured: true }, { status: 200 });
  } catch (error) {
    console.error("[workshop-notify] SMTP error:", error);
    return Response.json(
      { ok: false, configured: true, message: "Không gửi được email thông báo." },
      { status: 500 }
    );
  }
}
