import { esc, regNo } from './_content.js';
export function emailHTML(heading, content, site){
  const logo=(size,margin)=>site?`<img src="${esc(site)}/assets/link-email-emblem-v2.png" width="${size}" height="${size}" alt="LINK logo" style="display:block;${margin};border:0">`:'';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${esc(heading)} | LINK</title>
  <style>
    body { margin:0 !important; padding:0 !important; background:#f8f6f1; }
    table { border-collapse:collapse; }
    img { border:0; outline:none; text-decoration:none; }
    @media screen and (max-width:620px) {
      .outer-pad { padding:18px 8px !important; }
      .content-pad { padding-left:22px !important; padding-right:22px !important; }
      .footer-pad { padding-left:22px !important; padding-right:22px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:#f8f6f1;font-family:Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
    style="width:100%;background:#f8f6f1;">
    <tr>
      <td align="center" class="outer-pad" style="padding:35px 12px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
          style="width:100%;max-width:600px;background:#ffffff;">
          <tr>
            <td align="center" style="background:#7b1c1c;padding:25px 25px 24px;">
              <div style="width:76px;height:76px;margin:0 auto 15px;">
                ${logo(76,"margin:0 auto")}
              </div>
              <div style="height:1px;line-height:1px;background:#b99a55;width:52px;margin:0 auto 13px;">&nbsp;</div>
              <div style="font-family:Arial,sans-serif;font-size:9px;line-height:1.5;letter-spacing:3px;color:#e7d8b6;">
                CONNECTION &bull; OPPORTUNITY &bull; GROWTH
              </div>
            </td>
          </tr>
          <tr>
            <td class="content-pad" style="padding:38px 35px 12px;">
              <div style="width:42px;height:2px;background:#b99a55;font-size:1px;line-height:2px;">&nbsp;</div>
              <h1 style="font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:25px;line-height:1.4;color:#7b1c1c;margin:25px 0;">
                ${esc(heading)}
              </h1>
            </td>
          </tr>
          <tr>
            <td class="content-pad" style="padding:0 35px 35px;font-family:Arial,sans-serif;font-size:15px;line-height:1.9;color:#49433d;">
              ${content}
            </td>
          </tr>
          <tr>
            <td class="footer-pad" style="padding:25px 30px;background:#f8f6f1;border-top:1px solid #e9e4dc;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="top" style="font-family:Arial,sans-serif;font-size:11px;line-height:1.9;color:#756e65;">
                    <div style="font-family:Georgia,'Times New Roman',serif;font-size:17px;letter-spacing:3px;color:#7b1c1c;margin-bottom:8px;">LINK</div>
                    <strong style="font-weight:normal;color:#7b1c1c;">SECURE. SAFE. SWIFT.</strong><br>
                    <a href="mailto:office@getlinked.co.za" style="color:#7b1c1c;text-decoration:none;">office@getlinked.co.za</a><br>
                    <a href="https://www.getlinked.co.za" style="color:#7b1c1c;text-decoration:none;">www.getlinked.co.za</a><br>
                    +27 74 571 8332
                  </td>
                  <td width="76" align="right" valign="middle" style="padding-left:12px;">
                    <div style="width:62px;height:62px;margin-left:auto;">
                      ${logo(62,"margin-left:auto")}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="font-family:Arial,sans-serif;font-size:9px;line-height:1.5;color:#aaa197;letter-spacing:1px;padding-top:17px;">
                    CONNECT. GROW. MOVE FORWARD.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:16px 28px 20px;background:#ffffff;border-top:1px solid #e9e4dc;font-family:Arial,sans-serif;font-size:10px;line-height:1.7;color:#89847e;">
              GET LINK (PTY) LTD &bull; Reg. no: ${regNo}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
