import { readPublicForm, limitTelegramForm } from "@/lib/public-form.server";
import { createFileRoute } from "@tanstack/react-router";
import {
  sendTelegram,
  telegramMessageIds,
  type TelegramMessageRef,
} from "@/lib/telegram-api.server";

export const Route = createFileRoute("/api/brand-discovery")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const raw = await readPublicForm(request, 4_500_000);
          if (raw === null)
            return Response.json(
              { success: false, error: "Request is too large." },
              { status: 413 },
            );
          const invalid = () =>
            Response.json({ success: false, error: "Invalid questionnaire." }, { status: 400 });
          let body;
          try {
            body = JSON.parse(raw);
          } catch {
            return invalid();
          }
          if (!body || typeof body !== "object") return invalid();
          const { formData, moodboardImages, selections, adminPdfBase64, pdfBase64 } = body;

          if (
            !formData ||
            typeof formData !== "object" ||
            Array.isArray(formData) ||
            Object.entries(formData).some(([key, value]) =>
              key === "wantMascot" ? typeof value !== "boolean" : typeof value !== "string",
            ) ||
            !(formData.brandNameFa?.trim() || formData.brandNameEn?.trim())
          )
            return invalid();
          if (
            moodboardImages !== undefined &&
            (!Array.isArray(moodboardImages) ||
              moodboardImages.length > 15 ||
              moodboardImages.some(
                (item) =>
                  typeof item?.base64 !== "string" ||
                  (item.base64 &&
                    !/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(item.base64)),
              ))
          )
            return invalid();
          if (
            selections !== undefined &&
            (!Array.isArray(selections) ||
              selections.length > 9 ||
              selections.some(
                (item) =>
                  !item ||
                  typeof item !== "object" ||
                  typeof item.chosenFeeling !== "string" ||
                  typeof item.chosenBrand !== "string",
              ))
          )
            return invalid();
          const pdf = adminPdfBase64 || pdfBase64;
          if (pdf && (typeof pdf !== "string" || !/^JVBERi0[A-Za-z0-9+/]*={0,2}$/.test(pdf)))
            return invalid();

          // Check for Telegram environment variables
          const limited = await limitTelegramForm("brand-discovery");
          if (limited) return limited;
          const botToken =
            (typeof process !== "undefined" ? process.env.TELEGRAM_BOT_TOKEN : undefined) ||
            (typeof import.meta !== "undefined" && (import.meta as any).env?.TELEGRAM_BOT_TOKEN);

          const chatId =
            (typeof process !== "undefined" ? process.env.TELEGRAM_CHAT_ID : undefined) ||
            (typeof import.meta !== "undefined" && (import.meta as any).env?.TELEGRAM_CHAT_ID);

          if (!botToken || !chatId) {
            console.warn("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured.");
            return new Response(
              JSON.stringify({
                success: false,
                error: "Telegram delivery is not configured.",
              }),
              {
                status: 503,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          // ==========================================
          // MESSAGE 1: Comprehensive Questionnaire
          // ==========================================
          const brandFa = formData?.brandNameFa?.trim() || "مشخص نشده";
          const brandEn = formData?.brandNameEn?.trim() || "مشخص نشده";
          const primaryLang = formData?.primaryLanguage?.trim() || "مشخص نشده";
          const slogan = formData?.slogan?.trim() || "ندارد";
          const activity = formData?.activity?.trim() || "مشخص نشده";
          const nameHistory = formData?.nameHistory?.trim() || "مشخص نشده";

          let mascotAnswer = "خیر";
          if (formData?.wantMascot) {
            mascotAnswer = formData?.mascotDescription?.trim()
              ? `بله — ${formData.mascotDescription.trim()}`
              : "بله";
          }

          const targetAudience = formData?.targetAudience?.trim() || "مشخص نشده";
          const competitors = formData?.competitors?.trim() || "مشخص نشده";
          const brandAttributes = formData?.brandAttributes?.trim() || "مشخص نشده";
          const favoriteForms = formData?.favoriteForms?.trim() || "مشخص نشده";
          const layoutPreference = formData?.layoutPreference?.trim() || "مشخص نشده";
          const mainApplications = formData?.mainApplications?.trim() || "مشخص نشده";
          const scalability = formData?.scalability?.trim() || "مشخص نشده";
          const forbiddenElements = formData?.forbiddenElements?.trim() || "موردی ذکر نشده است";
          const additionalNotes = formData?.additionalNotes?.trim() || "موردی ذکر نشده است";

          let message1 = `Section 1 : Comprehensive Questionnaire\n\n`;

          message1 += `Basic Information & Brand Identity\n`;
          message1 += `[ نام برند به زبان فارسی ] = [ ${brandFa} ]\n`;
          message1 += `[ نام برند به زبان انگلیسی ] = [ ${brandEn} ]\n`;
          message1 += `[ اولویت با کدام زبان است؟ ] = [ ${primaryLang} ]\n`;
          message1 += `[ شعار برند (Slogan / Tagline) ] = [ ${slogan} ]\n`;
          message1 += `[ حوزه فعالیت و معرفی کوتاه ] = [ ${activity} ]\n`;
          message1 += `[ تاریخچه‌ی نام ] = [ ${nameHistory} ]\n`;
          message1 += `[ طراحی مسکات (کاراکتر برند) ] = [ ${mascotAnswer} ]\n\n`;

          message1 += `Target Audience & Market\n`;
          message1 += `[ مخاطبان اصلی چه کسانی هستند؟ ] = [ ${targetAudience} ]\n`;
          message1 += `[ بررسی رقبا ] = [ ${competitors} ]\n\n`;

          message1 += `Visual Style & Brand Personality\n`;
          message1 += `[ صفات برند ] = [ ${brandAttributes} ]\n`;
          message1 += `[ فرم‌های مورد علاقه برای نشان ] = [ ${favoriteForms} ]\n\n`;

          message1 += `Technical Requirements & Applications\n`;
          message1 += `[ نحوه چیدمان دو‌زبان ] = [ ${layoutPreference} ]\n`;
          message1 += `[ کاربردهای اصلی لوگو ] = [ ${mainApplications} ]\n`;
          message1 += `[ مقیاس‌پذیری ] = [ ${scalability} ]\n\n`;

          message1 += `Forbidden Elements & Boundaries\n`;
          message1 += `[ المان‌های ممنوعه و خط قرمزها ] = [ ${forbiddenElements} ]\n\n`;

          message1 += `Anything I missed ?\n`;
          message1 += `[ نکته جامانده یا توضیحات تکمیلی ] = [ ${additionalNotes} ]`;

          // Send Message 1
          telegramMessageIds(
            await sendTelegram<TelegramMessageRef>(botToken, "sendMessage", {
              chat_id: chatId,
              text: message1,
            }),
          );

          // Helper to send photos in batches of max 10 via sendMediaGroup
          const sendPhotoBatch = async (
            items: { base64: string; caption?: string }[],
            albumCaption: string,
          ) => {
            if (!items.length) return;
            for (let chunkIdx = 0; chunkIdx < items.length; chunkIdx += 10) {
              const chunk = items.slice(chunkIdx, chunkIdx + 10);
              try {
                const formMedia = new FormData();
                formMedia.append("chat_id", chatId);
                const mediaArray: any[] = [];

                for (let i = 0; i < chunk.length; i++) {
                  const item = chunk[i];
                  if (!item || !item.base64) continue;

                  const attachKey = `photo_${chunkIdx + i}`;
                  const binaryString = atob(item.base64.split(",")[1] || item.base64);
                  const bytes = new Uint8Array(binaryString.length);
                  for (let j = 0; j < binaryString.length; j++) {
                    bytes[j] = binaryString.charCodeAt(j);
                  }
                  const photoBlob = new Blob([bytes], { type: "image/jpeg" });

                  formMedia.append(attachKey, photoBlob, `${attachKey}.jpg`);

                  mediaArray.push({
                    type: "photo",
                    media: `attach://${attachKey}`,
                    caption: i === 0 ? albumCaption : undefined,
                  });
                }

                if (mediaArray.length === 1) {
                  const attachmentName = String(mediaArray[0].media).replace("attach://", "");
                  const photo = formMedia.get(attachmentName);
                  if (!(photo instanceof Blob)) throw new Error("Moodboard image is missing.");
                  const singlePhoto = new FormData();
                  singlePhoto.append("chat_id", chatId);
                  singlePhoto.append("photo", photo, "moodboard.jpg");
                  singlePhoto.append("caption", albumCaption);
                  telegramMessageIds(
                    await sendTelegram<TelegramMessageRef>(botToken, "sendPhoto", singlePhoto),
                  );
                } else if (mediaArray.length > 1) {
                  formMedia.append("media", JSON.stringify(mediaArray));
                  telegramMessageIds(
                    await sendTelegram<TelegramMessageRef[]>(botToken, "sendMediaGroup", formMedia),
                  );
                }
              } catch (mediaErr) {
                console.error(
                  "Failed to send photo batch to Telegram:",
                  mediaErr instanceof Error ? mediaErr.name : "unknown",
                );
                throw mediaErr;
              }
            }
          };

          // ==========================================
          // MESSAGE 2: Grouped Moodboard Selected Images
          // ==========================================
          if (Array.isArray(moodboardImages) && moodboardImages.length > 0) {
            await sendPhotoBatch(
              moodboardImages.map((img: any) => ({
                base64: img.base64,
              })),
              "Moodboard Sellected Images",
            );
          } else {
            // If user did not select any moodboard images
            telegramMessageIds(
              await sendTelegram<TelegramMessageRef>(botToken, "sendMessage", {
                chat_id: chatId,
                text: "Moodboard Selected Images\n(هیچ تصویری انتخاب نشده است)",
              }),
            );
          }

          // ==========================================
          // MESSAGE 3: Coupled Logos Preferences
          // Output: "<محور فارسی> ← <حس انتخابی>  (رفرنس: <برند>)"
          // If empty/skipped, write "مشخص نشده"
          // ==========================================
          const PAIR_CATEGORIES: { id: number; faName: string }[] = [
            { id: 1, faName: "جسور و سنگین / سبک و آزاد (BoldHeavy vs LightFree)" },
            { id: 2, faName: "پرجزئیات / مینیمال و ساده (Detailed vs Minimal)" },
            { id: 3, faName: "تایپوگرافی پرکار / تایپوگرافی تمیز (DetailedType vs SimpleType)" },
            { id: 4, faName: "فونت دست‌نویس و نرم / فونت تیز و برنده (Handwritten vs Sharp)" },
            { id: 5, faName: "فونت مدرن و معاصر / فونت اصیل و سنتی (Modern vs Old)" },
            { id: 6, faName: "فونت لطیف و منحنی / فونت زاویه‌دار و نوک‌تیز (Softy vs Pointy)" },
            { id: 7, faName: "تخت دو‌بعدی / سه‌بعدی سایه‌دار (Flat vs Shaded3D)" },
            { id: 8, faName: "خطی و کانتور / سه‌بعدی و توپر (Line vs 3DFilled)" },
            { id: 9, faName: "سنس‌سریف مدرن / سریف کلاسیک (Sanserif vs Serif)" },
          ];

          let message3 = `Section 3 : Coupled Logos Preferences (Aesthetics & Feelings)\n\n`;

          PAIR_CATEGORIES.forEach((pairCat) => {
            const foundChoice = Array.isArray(selections)
              ? selections.find((s: any) => s.pairId === pairCat.id)
              : null;

            if (foundChoice && foundChoice.chosenFeeling) {
              const brand = foundChoice.chosenBrand || "مشخص نشده";
              const feeling = foundChoice.chosenFeeling || "مشخص نشده";
              message3 += `${pairCat.faName} ← ${feeling}  (رفرنس: ${brand})\n\n`;
            } else {
              message3 += `${pairCat.faName} ← مشخص نشده\n\n`;
            }
          });

          // Send Message 3
          telegramMessageIds(
            await sendTelegram<TelegramMessageRef>(botToken, "sendMessage", {
              chat_id: chatId,
              text: message3.trim(),
            }),
          );

          // 4. Send Admin PDF Document to Telegram (Includes strategic feelings)
          const targetPdf = adminPdfBase64 || pdfBase64;
          if (targetPdf) {
            const binaryString = atob(targetPdf);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
            }
            const blob = new Blob([bytes], { type: "application/pdf" });
            const formDataDoc = new FormData();
            formDataDoc.append("chat_id", chatId);
            formDataDoc.append(
              "caption",
              `📄 گزارش تحلیل جامع هویت دیداری (مخصوص استودیو با احساسات و جزئیات) — ${brandFa || brandEn || "Brand"}`,
            );

            const brandClean = (brandEn || brandFa || "Brand")
              .trim()
              .replace(/[^a-zA-Z0-9_\u0600-\u06FF]+/g, "-");
            const d = new Date();
            const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
            const pdfFileName = `${brandClean}-${dateStr}-Visual Identity Brief (Studio).pdf`;

            formDataDoc.append("document", blob, pdfFileName);

            telegramMessageIds(
              await sendTelegram<TelegramMessageRef>(botToken, "sendDocument", formDataDoc),
            );
          }

          return new Response(JSON.stringify({ success: true }), {
            headers: { "Content-Type": "application/json" },
          });
        } catch (error: any) {
          console.error(
            "Visual identity Telegram delivery failed:",
            error instanceof Error ? error.name : "unknown",
          );
          return new Response(
            JSON.stringify({
              success: false,
              error: "Could not confirm Telegram delivery. Download the PDF and send it directly.",
            }),
            {
              status: 502,
              headers: { "Content-Type": "application/json" },
            },
          );
        }
      },
    },
  },
});
