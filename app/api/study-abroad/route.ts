import { NextResponse } from "next/server";
import { validateStudyAbroadEnquiry } from "@/lib/study-abroad-validation";
import { notifyStudyAbroadEnquiry } from "@/lib/email/form-notifications";
import {
  getNotifyRecipientsFromEnv,
  isEmailServiceConfigured,
} from "@/lib/email/env-recipients";
import { scheduleBackgroundWork } from "@/lib/server/schedule-background-work";

export const runtime = "nodejs";

type EnquiryBody = {
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  message?: string;
};

type EnquiryPayload = {
  name: string;
  email: string;
  phone: string;
  country: string;
  message: string;
};

async function submitToGoogleSheet(url: string, flag: string, payload: EnquiryPayload) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      flag,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      country: payload.country,
      message: payload.message,
    }),
  });

  if (!res.ok) {
    throw new Error(`Sheet API returned ${res.status}`);
  }

  try {
    return await res.json();
  } catch {
    return { success: true };
  }
}

function scheduleStudyAbroadNotificationEmail(payload: EnquiryPayload) {
  const recipients = getNotifyRecipientsFromEnv("STUDY_ABROAD_NOTIFY_TO");
  if (!recipients.length || !isEmailServiceConfigured()) return;

  scheduleBackgroundWork(async () => {
    await notifyStudyAbroadEnquiry(recipients, payload);
  });
}

export async function POST(request: Request) {
  const url = process.env.STUDY_ABROAD_FORM_URL;
  const flag = process.env.STUDY_ABROAD_FORM_FLAG;

  if (!url || !flag) {
    return NextResponse.json(
      { success: false, error: "Failed to submit, Please try again later." },
      { status: 500 }
    );
  }

  let body: EnquiryBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }

  const validation = validateStudyAbroadEnquiry({
    name: body.name ?? "",
    email: body.email ?? "",
    phone: body.phone ?? "",
    country: body.country ?? "",
    message: body.message ?? "",
  });

  if (!validation.ok) {
    return NextResponse.json(
      { success: false, error: validation.message, errors: validation.errors },
      { status: 400 }
    );
  }

  const payload = validation.data;

  try {
    const sheetResult = await submitToGoogleSheet(url, flag, payload);
    scheduleStudyAbroadNotificationEmail(payload);

    return NextResponse.json({
      success: true,
      ...(typeof sheetResult === "object" && sheetResult !== null ? sheetResult : {}),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to submit, Please try again later." },
      { status: 502 }
    );
  }
}
