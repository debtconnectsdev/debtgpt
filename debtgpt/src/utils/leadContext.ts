export type LeadContext = {
  first_name: string;
  boua: number;
  phone: string;
};

export async function getLeadContext(): Promise<LeadContext | null> {
  const g: any = (globalThis as any).__lead;
  if (g?.first_name && (g?.boua ?? g?.boua === 0) && g?.phone) {
    return sanitize(g.first_name, g.boua, g.phone);
  }

  const qs = new URLSearchParams(globalThis.location?.search ?? "");
  const first_name = qs.get("first_name") ?? qs.get("fname");
  const bouaStr = qs.get("boua");
  const phone = qs.get("phone");

  if (first_name && bouaStr && phone) {
    return sanitize(first_name, Number(bouaStr), phone);
  }

  const leadId = qs.get("leadId");
  if (leadId) {
    const r = await fetch(`/api/leads/${encodeURIComponent(leadId)}`);
    if (r.ok) {
      const data = await r.json();
      if (data?.first_name && (data?.boua ?? data?.boua === 0) && data?.phone) {
        return sanitize(data.first_name, Number(data.boua), String(data.phone));
      }
    }
  }

  const storedData = localStorage.getItem('apiResponse');
  const storedFormData = localStorage.getItem('formData');

  if (storedData && storedFormData) {
    try {
      const apiData = JSON.parse(storedData);
      const formData = JSON.parse(storedFormData);

      const firstName = apiData?.data?.ghlInfo?.firstName || formData?.firstName;
      const boua = apiData?.data?.ghlInfo?.boua;
      const phoneNumber = apiData?.data?.ghlInfo?.mobileNumber || formData?.phone;

      if (firstName && (boua ?? boua === 0) && phoneNumber) {
        return sanitize(firstName, Number(boua), String(phoneNumber));
      }
    } catch (error) {
      console.error('Failed to parse localStorage data:', error);
    }
  }

  return null;
}

function sanitize(first_name: string, boua: number, phone: string): LeadContext | null {
  const cleanName = String(first_name).trim().slice(0, 100);
  const cleanBoua = Number.isFinite(boua) ? Math.max(0, Math.round(Number(boua))) : NaN;
  const cleanPhone = String(phone).replace(/[^\d+]/g, "").slice(0, 20);
  if (!cleanName || !Number.isFinite(cleanBoua) || !cleanPhone) return null;
  return { first_name: cleanName, boua: cleanBoua, phone: cleanPhone };
}
