import type { ImageMetadata } from 'astro';

export type MockupVariant =
  | 'keys-chat'
  | 'keys-providers'
  | 'keys-models'
  | 'keys-privacy'
  | 'keys-markdown'
  | 'pastagain-capture'
  | 'pastagain-pantry'
  | 'pastagain-markdown'
  | 'pastagain-backups';

export type FeatureIconName =
  | 'lock'
  | 'bolt'
  | 'shield'
  | 'layers'
  | 'sliders'
  | 'bell'
  | 'palette'
  | 'download'
  | 'wifi-off'
  | 'git-branch'
  | 'star'
  | 'file-text'
  | 'key'
  | 'sparkles'
  | 'edit'
  | 'clipboard'
  | 'compass'
  | 'arrow-left-right'
  | 'key-round'
  | 'cpu-ai';

export interface ScrollStep {
  num: string;
  icon: FeatureIconName;
  tabLabel: string;
  title: string;
  description: string;
  caption: string;
  mockup: MockupVariant;
  screenshotLight?: ImageMetadata;
  screenshotDark?: ImageMetadata;
  screenshotAlt: string;
}

export interface BentoItem {
  icon: FeatureIconName;
  title: string;
  description: string;
  wide?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AppData {
  slug: 'keys-ai' | 'pastagain';
  bodyClass: 'keysai' | 'pastagain';
  name: string;
  icon: string;
  status: 'live' | 'coming-soon';
  statusLabel: string;
  platform: string;
  // Paste Google Play URL here to enable the "Get it on Google Play" button
  storeUrl?: string;
  tagline: string;
  homeSummary: string;
  heroSummary: string;
  pills: string[];
  homeTags: string[];
  previewMockup: MockupVariant;
  showcaseHeading: string;
  showcaseSub: string;
  steps: ScrollStep[];
  bentoHeading: string;
  bentoSub: string;
  bento: BentoItem[];
  makersNote?: {
    heading: string;
    body: string;
  };
  privacyPledge: {
    heading: string;
    body: string;
  };
  faqs: FaqItem[];
}

export const APPS: AppData[] = [
  {
    slug: 'keys-ai',
    bodyClass: 'keysai',
    name: 'Keys AI',
    icon: '/assets/keys-ai-icon.svg',
    status: 'live',
    statusLabel: 'Live on Android',
    platform: 'Android',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.itsdecker.keysai',
    tagline: 'One clean Android chat app for top AI models, powered by your own API keys.',
    homeSummary:
      'Chat with models from Anthropic, OpenAI, DeepSeek, and OpenRouter using your own API keys. Pay providers directly only for what you use.',
    heroSummary:
      'Skip juggling multiple monthly subscriptions. Bring your own API keys, explore models across providers, keep your chats encrypted on your device, and pay only for what you use.',
    pills: ['Anthropic', 'OpenAI', 'DeepSeek', 'OpenRouter'],
    homeTags: ['Bring your own keys', 'Many models', 'Encrypted & local'],
    previewMockup: 'keys-chat',
    showcaseHeading: 'Take a quick tour',
    showcaseSub: 'Four simple reasons Keys AI makes chatting with AI feel yours again.',
    steps: [
      {
        num: '01',
        icon: 'key-round',
        tabLabel: 'Your keys',
        title: 'Bring your own keys',
        description:
          'Connect your own API keys from Anthropic, OpenAI, DeepSeek, or OpenRouter. Pay providers directly for what you use instead of stacking monthly subscriptions.',
        caption: 'Pay providers directly with no middleman markup',
        mockup: 'keys-providers',
        screenshotAlt: 'Keys AI provider setup screen listing Anthropic, OpenAI, DeepSeek, and OpenRouter keys',
      },
      {
        num: '02',
        icon: 'cpu-ai',
        tabLabel: 'Many models',
        title: 'Explore models across providers',
        description:
          'Try models from Anthropic, OpenAI, Google, DeepSeek, Mistral, Qwen, Grok, and more from one searchable list, and star your favorites to keep them handy.',
        caption: 'Search across providers and pin your favorite models',
        mockup: 'keys-models',
        screenshotAlt: 'Keys AI searchable model picker showing starred favorites and supported providers',
      },
      {
        num: '03',
        icon: 'lock',
        tabLabel: 'Private & local',
        title: 'Encrypted data kept local',
        description:
          'Your API keys and chat history stay encrypted right on your device, and your messages go straight from your phone to the AI provider you choose.',
        caption: 'Keys and conversations stay encrypted on your phone',
        mockup: 'keys-privacy',
        screenshotAlt: 'Keys AI encrypted local storage and direct provider connection screen',
      },
      {
        num: '04',
        icon: 'file-text',
        tabLabel: 'Markdown',
        title: 'Clean Markdown & tables',
        description:
          'Assistant replies render cleanly with headings, lists, readable code blocks, and scrollable tables so longer answers stay easy to read on a phone.',
        caption: 'Readable code blocks, lists, and scrollable tables',
        mockup: 'keys-markdown',
        screenshotAlt: 'Keys AI chat reply rendered with formatted Markdown, code block, and table',
      },
    ],
    bentoHeading: 'Also included',
    bentoSub: 'Thoughtful touches built for everyday chatting.',
    bento: [
      {
        icon: 'git-branch',
        title: 'Fork any reply into a new chat',
        description:
          'Long-press an assistant reply to start a fresh conversation from that point using the same model or a different one.',
        wide: true,
      },
      {
        icon: 'star',
        title: 'Favorite models',
        description:
          'Star your go-to models so they stay pinned at the top of the model picker.',
      },
      {
        icon: 'bell',
        title: 'Background replies',
        description:
          'Switch apps or lock your phone while a model is thinking and get notified the moment your reply finishes.',
      },
      {
        icon: 'arrow-left-right',
        title: 'Multiple keys per provider',
        description:
          'Save separate work or personal keys, set defaults, and switch which key a chat uses anytime.',
      },
      {
        icon: 'download',
        title: 'Backup & phone transfer',
        description:
          'Export and import a backup from Settings when moving to a new phone, or clear chats and keys in a tap.',
      },
    ],
    privacyPledge: {
      heading: 'Keys and chats stay on your device',
      body: 'Your API keys and conversations stay encrypted locally, with separate opt-out controls in settings for anonymous usage data and crash reports.',
    },
    faqs: [
      {
        question: 'How does pricing work with Bring Your Own Keys?',
        answer:
          'Instead of paying a middleman subscription, you paste an API key from Anthropic, OpenAI, DeepSeek, or OpenRouter. Your requests go directly to that provider and you only pay their standard per-token API rates.',
      },
      {
        question: 'Where are my API keys and chat history stored?',
        answer:
          'Everything stays encrypted locally on your Android device, and you can export or import a local backup from Settings whenever you want a copy or switch phones.',
      },
      {
        question: 'Can I switch models or try a different one on a thread?',
        answer:
          'Each conversation is tied to its selected model once started, and you can fork any assistant reply into a new chat with any supported model from Anthropic, OpenAI, DeepSeek, or OpenRouter.',
      },
      {
        question: 'Is Keys AI available on iOS?',
        answer:
          'Right now Keys AI is built natively for Android. If you’d like to see an iOS version down the road, drop a quick email to let me know.',
      },
    ],
  },
  {
    slug: 'pastagain',
    bodyClass: 'pastagain',
    name: 'Pastagain',
    icon: '/assets/pastagain-icon.png',
    status: 'coming-soon',
    statusLabel: 'Launching soon',
    platform: 'Android',
    storeUrl: undefined,
    tagline: 'Quick notes, Markdown formatting, and an easy clipboard companion for Android.',
    homeSummary:
      'Jot down quick notes, format to-do lists in Markdown, and save snippets or links through the share sheet, text-selection menu, or quick actions.',
    heroSummary:
      'A fast Android companion for quick notes, Markdown formatting, and saving snippets you want to reuse. Drop in a thought, checklist, or link without folders or setup, with more features on the way.',
    pills: ['Quick notes', 'Clipboard companion', 'Markdown & to-do lists', 'More planned'],
    homeTags: ['Quick notes', 'Clipboard companion', 'Markdown'],
    previewMockup: 'pastagain-pantry',
    showcaseHeading: 'Take a quick tour',
    showcaseSub: 'Quick notes, easy clipboard saving, proper Markdown formatting, and room to grow.',
    steps: [
      {
        num: '01',
        icon: 'edit',
        tabLabel: 'Quick notes',
        title: 'Quick notes, zero friction',
        description:
          'Open Pastagain and jot down a thought, reminder, or link right away. Everything stays searchable in one clean list with no folders or tags getting in the way.',
        caption: 'Fast notes and instant search with no folder overhead',
        mockup: 'pastagain-pantry',
        screenshotAlt: 'Pastagain Pantry list showing quick notes, saved clips, and search bar',
      },
      {
        num: '02',
        icon: 'clipboard',
        tabLabel: 'Easy save',
        title: 'Clipboard companion with easy save',
        description:
          'Save text and links from any app via Android’s share sheet, the text-selection menu, launcher shortcuts, or a Quick Settings tile, so you can copy and pasta again whenever you need it.',
        caption: 'Save from anywhere and copy back in a tap',
        mockup: 'pastagain-capture',
        screenshotAlt: 'Pastagain capture sheet saving highlighted text and a link into the Pantry',
      },
      {
        num: '03',
        icon: 'file-text',
        tabLabel: 'Markdown',
        title: 'Proper Markdown & to-do lists',
        description:
          'Go beyond plain clips with real Markdown formatting: headings, bold and italic text, links, bullet lists, and to-do checklists.',
        caption: 'Headings, links, lists, and to-do checklists in Markdown',
        mockup: 'pastagain-markdown',
        screenshotAlt: 'Pastagain Markdown note view with headings, formatting, links, and to-do checklist',
      },
      {
        num: '04',
        icon: 'sparkles',
        tabLabel: 'More planned',
        title: 'Simple today, more features planned',
        description:
          'Pastagain starts lean and fast on your device with JSON export and optional auto-backups, with more features planned as it grows.',
        caption: 'Portable backups today, with more features on the way',
        mockup: 'pastagain-backups',
        screenshotAlt: 'Pastagain backup and settings screen showing JSON export and auto-backup options',
      },
    ],
    bentoHeading: 'Also included',
    bentoSub: 'Built to stay quick, readable, and easy to grow.',
    bento: [
      {
        icon: 'bolt',
        title: 'Easy save from anywhere',
        description:
          'Stash snippets or start a new note via the share sheet, text-selection menu, launcher shortcuts, or Quick Settings tile.',
        wide: true,
      },
      {
        icon: 'file-text',
        title: 'To-do lists & Markdown',
        description:
          'Format notes with headings, checklists, links, and clean Markdown rendering.',
      },
      {
        icon: 'palette',
        title: 'Themes & dynamic color',
        description:
          'Supports light and dark mode with warm tones or Android dynamic color.',
      },
      {
        icon: 'download',
        title: 'JSON export & auto-backups',
        description:
          'Export your library anytime or turn on scheduled folder backups in Settings.',
      },
      {
        icon: 'sparkles',
        title: 'More features planned',
        description:
          'Launching focused on fast saving, quick notes, and Markdown first, with more planned next.',
      },
    ],
    privacyPledge: {
      heading: 'Your library stays yours',
      body: 'Pastagain stores your clips locally on your device. Optional usage analytics are strictly off by default and never include your saved text or links.',
    },
    faqs: [
      {
        question: 'How does Pastagain work as a clipboard companion?',
        answer:
          'Instead of silently watching everything you copy in the background, Pastagain gives you quick save entry points from the Android share sheet, text-selection menu, launcher shortcuts, and a Quick Settings tile. Saved clips land in your Pantry so you can search and copy them back anytime.',
      },
      {
        question: 'What Markdown formatting is supported?',
        answer:
          'Pastagain renders proper Markdown including headings, bold and italic text, links, lists, and to-do checklists, right alongside simple one-line clips.',
      },
      {
        question: 'Are more features planned?',
        answer:
          'Yes. Pastagain is launching with a fast, focused core around quick notes, easy saving, and Markdown, with additional features planned after launch.',
      },
      {
        question: 'How do backups and privacy work?',
        answer:
          'Your saved clips and notes stay on your device. You can export JSON anytime or turn on scheduled folder backups in Settings, and optional usage analytics remain off unless you opt in.',
      },
    ],
  },
];

export const APPS_BY_SLUG = Object.fromEntries(APPS.map((app) => [app.slug, app])) as Record<
  AppData['slug'],
  AppData
>;
