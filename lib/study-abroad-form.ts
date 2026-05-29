export type StudyAbroadEnquiry = {
  name: string;
  email: string;
  phone: string;
  country: string;
  message: string;
};

export type StudyAbroadEnquiryResponse = {
  success: boolean;
  error?: string;
};

export async function submitStudyAbroadEnquiry(
  data: StudyAbroadEnquiry
): Promise<StudyAbroadEnquiryResponse> {
  const res = await fetch("/api/study-abroad", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = (await res.json()) as StudyAbroadEnquiryResponse;

  if (!res.ok) {
    throw new Error(json.error ?? "Failed to submit enquiry");
  }

  return json;
}
