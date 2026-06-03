export type WorkAbroadApplication = {
  name: string;
  email: string;
  phone: string;
  yearsOfExp: string;
  position: string;
  resume: string;
};

export type WorkAbroadApplicationResponse = {
  success: boolean;
  error?: string;
  errors?: Record<string, string>;
  emailSent?: boolean;
};

export async function submitWorkAbroadApplication(
  data: WorkAbroadApplication,
  resumeFile: File
): Promise<WorkAbroadApplicationResponse> {
  const form = new FormData();
  form.append("name", data.name);
  form.append("email", data.email);
  form.append("phone", data.phone);
  form.append("yearsOfExp", data.yearsOfExp);
  form.append("position", data.position);
  form.append("resume", resumeFile, resumeFile.name);

  const res = await fetch("/api/work-abroad", {
    method: "POST",
    body: form,
  });

  const json = (await res.json()) as WorkAbroadApplicationResponse;

  if (!res.ok) {
    throw new Error(json.error ?? "Failed to submit application");
  }

  return json;
}
