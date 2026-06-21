const ROLE_LABELS = {
  assistant: "Assistant",
  user: "You"
};

const MODE_LABELS = {
  career_coach: "Career Coach",
  code_reviewer: "Code Reviewer",
  tutor: "Tutor"
};

const LANGUAGE_LABELS = {
  en: "English",
  ur: "Urdu"
};

export function exportConversationToTxt({ language, messages, mode }) {
  const timestamp = new Date().toISOString();
  const transcript = [
    "RoboChat Console Transcript",
    `Exported: ${timestamp}`,
    `Mode: ${MODE_LABELS[mode] || mode}`,
    `Language: ${LANGUAGE_LABELS[language] || language}`,
    "",
    ...messages.map((message) => {
      const label = ROLE_LABELS[message.role] || message.role;
      return `${label}: ${message.content || "[streaming response]"}`;
    })
  ].join("\n\n");

  const blob = new Blob([transcript], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `robochat-${timestamp.slice(0, 10)}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
