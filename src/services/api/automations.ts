export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

const MOCK_AUTOMATIONS: AutomationAction[] = [
  { 
    id: "send_email", 
    label: "Send Email", 
    params: ["to", "subject", "body"] 
  },
  { 
    id: "generate_doc", 
    label: "Generate Document", 
    params: ["template_id", "recipient_name"] 
  },
  { 
    id: "slack_notification", 
    label: "Slack Notification", 
    params: ["channel", "message"] 
  }
];

export const getAutomations = async (): Promise<AutomationAction[]> => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_AUTOMATIONS);
    }, 500);
  });
};
