import { NextResponse } from "next/server";
import {
  validateWorkAbroadApplication,
  validateResumeFile,
  getResumeContentType,
} from "@/lib/work-abroad-validation";
import { notifyWorkAbroadApplication } from "@/lib/email/form-notifications";
import {
  getNotifyRecipientsFromEnv,
  isEmailServiceConfigured,
} from "@/lib/email/env-recipients";
import { scheduleBackgroundWork } from "@/lib/server/schedule-background-work";

export const runtime = "nodejs";

type ApplicationPayload = {
  name: string;
  email: string;
  phone: string;
  yearsOfExp: string;
  position: string;
  resume: string;
};

async function parseMultipartRequest(request: Request): Promise<{
  fields: ApplicationPayload;
  resumeFile: File;
} | null> {
  const form = await request.formData();
  const resumeEntry = form.get("resume");

  if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
    return null;
  }

  return {
    fields: {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      yearsOfExp: String(form.get("yearsOfExp") ?? "").trim(),
      position: String(form.get("position") ?? "").trim(),
      resume: resumeEntry.name,
    },
    resumeFile: resumeEntry,
  };
}

async function submitToGoogleSheet(
  url: string,
  flag: string,
  payload: ApplicationPayload
) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      flag,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      yearsOfExp: payload.yearsOfExp,
      position: payload.position,
      resume: payload.resume,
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

function scheduleWorkAbroadNotificationEmail(
  payload: ApplicationPayload,
  resumeBuffer: Buffer,
  resumeFilename: string,
  resumeContentType: string
) {
  const recipients = getNotifyRecipientsFromEnv("WORK_ABROAD_NOTIFY_TO");
  if (!recipients.length || !isEmailServiceConfigured()) return;

  scheduleBackgroundWork(async () => {
    await notifyWorkAbroadApplication(recipients, payload, {
      filename: resumeFilename,
      content: resumeBuffer,
      contentType: resumeContentType,
    });
  });
}

export async function POST(request: Request) {
  const url = process.env.WORK_ABROAD_FORM_URL;
  const flag = process.env.WORK_ABROAD_FORM_FLAG;

  if (!url || !flag) {
    return NextResponse.json(
      { success: false, error: "Failed to submit, Please try again later." },
      { status: 500 }
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }

  const parsed = await parseMultipartRequest(request);
  if (!parsed) {
    return NextResponse.json(
      { success: false, error: "Resume is required.", errors: { resume: "Resume is required." } },
      { status: 400 }
    );
  }

  const { fields, resumeFile } = parsed;

  const resumeError = validateResumeFile(resumeFile);
  const validation = validateWorkAbroadApplication({
    ...fields,
    resume: resumeFile.name,
  });

  if (resumeError) {
    return NextResponse.json(
      { success: false, error: resumeError, errors: { resume: resumeError } },
      { status: 400 }
    );
  }

  if (!validation.ok) {
    return NextResponse.json(
      { success: false, error: validation.message, errors: validation.errors },
      { status: 400 }
    );
  }

  const payload = validation.data;

  try {
    const resumeBuffer = Buffer.from(await resumeFile.arrayBuffer());
    const resumeContentType = getResumeContentType(resumeFile.name, resumeFile.type);

    const sheetResult = await submitToGoogleSheet(url, flag, payload);

    scheduleWorkAbroadNotificationEmail(
      payload,
      resumeBuffer,
      resumeFile.name,
      resumeContentType
    );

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
