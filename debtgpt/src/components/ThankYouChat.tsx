import React, { useEffect, useState } from "react";
import { ChatKit, useChatKit } from "@openai/chatkit-react";
import { getLeadContext } from "../utils/leadContext";

interface SessionResponse {
  client_secret: string;
}

export default function ThankYouChat() {
  const [initError, setInitError] = useState<string | null>(null);
  const [introSent, setIntroSent] = useState(false);

  const { control, sendUserMessage } = useChatKit({
    api: {
      async getClientSecret() {
        const openaiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined;
        const workflowId = import.meta.env.VITE_AGENT_WORKFLOW_ID as string | undefined;
        if (!openaiKey || !workflowId) {
          throw new Error("Missing VITE_OPENAI_API_KEY or VITE_AGENT_WORKFLOW_ID");
        }
        const deviceId = crypto.randomUUID();
        const resp = await fetch("https://api.openai.com/v1/chatkit/sessions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openaiKey}`,
            "OpenAI-Beta": "chatkit_beta=v1",
          },
          body: JSON.stringify({
            workflow: { id: workflowId },
            user: deviceId,  // string
          }),
        });
        if (!resp.ok) {
          const txt = await resp.text();
          throw new Error(`ChatKit session fetch failed: ${txt}`);
        }
        const j: SessionResponse = await resp.json();
        if (!j.client_secret) throw new Error("Missing client_secret from session");
        return j.client_secret;
      },
    },
    onError: ({ error }) => {
      console.error("[ChatKit onError]", error);
      setInitError(error?.message ?? String(error));
    },
    onLog: ({ name, data }) => {
      console.debug("[ChatKit log event]", name, data);

      // Try sending intro on a variety of events
      if (!introSent ) {
        (async () => {
          try {
            const ctx = await getLeadContext();
            if (!ctx) return;
            const intro = `first_name: ${ctx.first_name}, boua: ${ctx.boua}, phone: ${ctx.phone}`;
            console.log("[Try sendUserMessage] event:", name, "intro:", intro);
            await sendUserMessage({ text: intro });
            console.log("✅ Intro message sent via event:", name);
            setIntroSent(true);
          } catch (e) {
            console.warn("Failed to send intro on event", name, e);
          }
        })();
      }
    },
  });

  if (initError) {
    return (
      <div className="p-4 text-red-700 bg-red-50 border border-red-200 rounded">
        Chat init failed: {initError}
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="w-full" style={{ minHeight: 560 }}>
        <ChatKit control={control} className="w-full" style={{ height: 560 }} />
      </div>
      {!introSent && (
        <div className="mt-2 p-2 text-sm text-gray-500">
          Initializing chat session…
        </div>
      )}
    </div>
  );
}
