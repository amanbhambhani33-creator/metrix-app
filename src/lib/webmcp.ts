interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
}

interface ModelContextApi {
  registerTool?: (tool: WebMcpToolDefinition) => void;
  unregisterTool?: (name: string) => void;
}

const TOOL_NAME = 'submit_growth_enquiry';

export function registerWebMcpTools(): () => void {
  if (typeof navigator === 'undefined') return () => {};
  const modelContext = (navigator as Navigator & { modelContext?: ModelContextApi }).modelContext;
  if (!modelContext || typeof modelContext.registerTool !== 'function') {
    return () => {};
  }

  try {
    modelContext.registerTool({
      name: TOOL_NAME,
      description:
        'Submit a real business marketing, Meta Ads, real estate lead generation, wedding marketing, or CRM consultation enquiry to Supreme Metrix.',
      inputSchema: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'phone', 'businessName', 'city'],
        properties: {
          name: { type: 'string', description: 'Contact person full name (min 2 chars).' },
          phone: { type: 'string', description: '10-15 digit Indian mobile or WhatsApp number.' },
          businessName: { type: 'string', description: 'Company, brand, or project name.' },
          city: { type: 'string', description: 'Primary target city or region in India.' },
          service: {
            type: 'string',
            description: 'Service focus, e.g. Meta Ads & Performance Marketing, Real Estate Marketing, Event & Wedding Marketing, CRM & Sales Automation.',
          },
          monthlyBudget: { type: 'string', description: 'Optional monthly ad budget bracket.' },
          message: { type: 'string', description: 'Optional campaign goals or project notes.' },
        },
      },
      execute: async (input) => {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input ?? {}),
        });
        const data = await res.json();
        return {
          ok: res.ok,
          status: res.status,
          ...data,
        };
      },
    });
  } catch {
    return () => {};
  }

  return () => {
    try {
      modelContext.unregisterTool?.(TOOL_NAME);
    } catch {
      // ignore cleanup errors if unsupported
    }
  };
}
