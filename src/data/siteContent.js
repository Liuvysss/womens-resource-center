export const siteContent = {
  brand: {
    fullName: "Women's Resource Center",
    accent: "Women's",
  },
  quickExit: {
    href: 'https://weather.com',
    label: 'x',
    panelLabel: 'Quick Exit',
    ariaLabel: 'Emergency Escape: Redirects to a neutral safe website',
    title: 'Quick Exit: Press Enter to leave immediately',
  },
  navigation: {
    openLabel: 'Open site navigation',
    closeLabel: 'Close site navigation',
    panelHeading: 'Navigation',
    panelDescription: 'Choose a section or use Quick Exit if you need to leave the site immediately.',
  },
  emergency: {
    title: 'Need immediate safety support?',
    description:
      'If you are in immediate danger, call 911. Confidential support is also available through the National Domestic Violence Hotline.',
    note: 'Use a safe device when possible. The Quick Exit button in the header leaves this page immediately.',
    dismissLabel: 'Dismiss emergency support banner',
    reopenLabel: 'Show emergency support banner',
    mobileTriggerLabel: 'Open emergency support options',
    buttonLabel: 'Emergency Support',
    actions: [
      {
        label: 'Call 911',
        href: 'tel:911',
        variant: 'primary',
      },
      {
        label: 'National Hotline',
        href: 'tel:18007997233',
        variant: 'secondary',
      },
    ],
  },
  routes: [
    {
      id: 'home',
      path: '/',
      title: "Women's Resource Center | You Are Not Alone",
      showInNav: false,
    },
    {
      id: 'getHelp',
      path: '/pages/get-help.html',
      label: 'Get Help',
      title: "Women's Resource Center | Get Help",
      showInNav: true,
      heading: 'Help is available right now.',
      description:
        'Confidential advocates can help you think through safety planning, emergency shelter, legal options, and the next safe step for you.',
      image: {
        src: '/images/help.jpg',
        alt: 'A woman receiving calm and compassionate support',
      },
      primaryAction: {
        label: 'Call or Text 24/7',
        href: 'tel:18007997233',
      },
      secondaryAction: {
        label: 'Return Home',
        to: '/',
      },
      sectionTitle: 'Support Can Look Like',
      sectionDescription:
        'You do not have to make every decision today. The first safe conversation can focus on the immediate needs that matter most to you.',
      highlights: [
        {
          heading: 'Safety Planning',
          description:
            'Build a plan tailored to your home, work, children, transportation, and digital safety needs.',
        },
        {
          heading: 'Emergency Shelter',
          description:
            'Connect with confidential shelter options when staying where you are is no longer safe.',
        },
        {
          heading: 'Legal Guidance',
          description:
            'Talk through protection orders, documentation, and court-related questions with informed support.',
        },
        {
          heading: 'Practical Next Steps',
          description:
            'Get help organizing identification, medications, finances, and trusted contact plans at your pace.',
        },
      ],
    },
    {
      id: 'heal',
      path: '/pages/heal.html',
      label: 'Healing Journey',
      title: "Women's Resource Center | Healing Journey",
      showInNav: true,
      heading: 'Healing does not have to happen alone.',
      description:
        'Recovery can be gentle, uneven, and deeply personal. Survivor-centered support can help you move from crisis response toward steadier ground.',
      image: {
        src: '/images/healing.jpg',
        alt: 'A woman standing outdoors in a calm and reflective moment',
      },
      primaryAction: {
        label: 'Explore Support',
        href: '/pages/get-help.html',
      },
      secondaryAction: {
        label: 'Return Home',
        to: '/',
      },
      sectionTitle: 'Healing Can Include',
      sectionDescription:
        'There is no single right timeline for healing. What matters is having support that honors your experience and your choices.',
      highlights: [
        {
          heading: 'Trauma-Informed Care',
          description:
            'Work with people who understand the effects of trauma and center your agency in each step forward.',
        },
        {
          heading: 'Peer Connection',
          description:
            'Find relief in spaces where survivors can share, listen, and rebuild a sense of belonging.',
        },
        {
          heading: 'Restoring Confidence',
          description:
            'Reclaim trust in your intuition, your voice, and your right to boundaries, peace, and dignity.',
        },
        {
          heading: 'Long-Term Stability',
          description:
            'Healing support can include housing, employment, parenting, and ongoing advocacy as life changes.',
        },
      ],
    },
    {
      id: 'about',
      path: '/pages/about.html',
      label: 'Our Commitment',
      title: "Women's Resource Center | Our Commitment",
      showInNav: true,
      heading: 'Advocacy rooted in dignity, privacy, and trust.',
      description:
        'Our commitment is to meet survivors with compassion, practical support, and respect for the choices they make about their own lives.',
      image: {
        src: '/images/about.jpg',
        alt: 'A group of women standing together in community and solidarity',
      },
      primaryAction: {
        label: 'Reach Out Safely',
        href: 'mailto:support@wrc.org',
      },
      secondaryAction: {
        label: 'Return Home',
        to: '/',
      },
      sectionTitle: 'What Guides Our Work',
      sectionDescription:
        'Every interaction should feel grounded, respectful, and clear. Survivors deserve support that protects both safety and autonomy.',
      highlights: [
        {
          heading: 'Confidential Care',
          description:
            'Privacy is foundational. Support should never create additional risk for the person seeking help.',
        },
        {
          heading: 'Survivor Choice',
          description:
            'We believe survivors are experts in their own lives and deserve options instead of pressure.',
        },
        {
          heading: 'Accessible Guidance',
          description:
            'Clear language, thoughtful navigation, and usable information make it easier to get help when stress is high.',
        },
        {
          heading: 'Community Accountability',
          description:
            'Meaningful advocacy includes education, prevention, and standing with survivors beyond moments of crisis.',
        },
      ],
    },
    {
      id: 'donate',
      path: '/pages/donate.html',
      label: 'Get Involved',
      title: "Women's Resource Center | Get Involved",
      showInNav: true,
      heading: 'Support survivors through steady community care.',
      description:
        'Giving time, resources, or visibility can strengthen the network of safety that survivors rely on when they are ready to reach out.',
      image: {
        src: '/images/donate.jpg',
        alt: 'Hands holding a donation box to support community care',
      },
      primaryAction: {
        label: 'Contact Our Team',
        href: 'mailto:support@wrc.org',
      },
      secondaryAction: {
        label: 'Return Home',
        to: '/',
      },
      sectionTitle: 'Ways to Help',
      sectionDescription:
        'Support can take many forms. Each contribution helps expand access to shelter, advocacy, healing, and hope.',
      highlights: [
        {
          heading: 'Financial Support',
          description:
            'Donations help sustain emergency shelter, advocacy services, transportation, and essential daily needs.',
        },
        {
          heading: 'Volunteer Time',
          description:
            'Community members can help strengthen programs through practical support, outreach, and behind-the-scenes care.',
        },
        {
          heading: 'Material Giving',
          description:
            'Supplies like toiletries, clothing, household items, and emergency go-bag essentials can make an immediate difference.',
        },
        {
          heading: 'Share Awareness',
          description:
            'Talking about available resources helps more people know support exists before or during a crisis.',
        },
      ],
    },
  ],
  homePage: {
    hero: {
      heading: "Abuse can take many forms. Let's figure this out together.",
      accent: "Let's figure this out together.",
      description:
        'We understand that reaching out is a monumental step. You might be feeling confused, frightened, or unsure if what you are experiencing is "bad enough." Your safety and peace of mind matter.',
      cta: {
        label: 'I need help right now',
        to: '/pages/get-help.html',
      },
      image: {
        src: '/images/hug.jpg',
        alt: 'Two women embracing in a supportive gesture',
      },
    },
    calmHeading: 'First, breathe. You are safe here.',
    resources: [
      {
        icon: 'home',
        title: 'Emergency Shelter',
        description:
          'Immediate, confidential safe housing for you and your children when home is no longer safe.',
        href: '/pages/get-help.html',
        linkLabel: 'Find Shelter',
      },
      {
        icon: 'shield',
        title: 'Legal Advocacy',
        description:
          'Navigate protection orders and legal proceedings with an advocate by your side.',
        href: '/pages/get-help.html',
        linkLabel: 'Get Legal Help',
      },
      {
        icon: 'community',
        title: 'Support Groups',
        description:
          'Break the isolation by connecting with others who understand your journey in a safe, guided space.',
        href: '/pages/heal.html',
        linkLabel: 'Join a Group',
      },
    ],
    importance: {
      title: 'Why Reaching Out Matters',
      description:
        "Choosing to share your story is the first act of reclaiming your narrative. It's more than just asking for help; it’s an investment in the version of you that is ready to thrive.",
      image: {
        src: '/images/healing2.jpg',
        alt: 'A woman looking forward with a sense of peace and confidence',
      },
      items: [
        {
          heading: 'Self-Respect',
          description:
            'Acknowledging your worth is a radical act. Reaching out confirms that you deserve a life free from fear and full of dignity.',
        },
        {
          heading: 'Safety',
          description:
            "You don't have to navigate risks alone. Professional support provides a tangible shield and a strategic plan to protect your well-being.",
        },
        {
          heading: 'Clarity',
          description:
            'Abuse thrives in confusion. Speaking with an advocate helps untangle the "gaslighting" and provides a grounded perspective.',
        },
        {
          heading: 'Healing',
          description:
            'Trauma loses its power when it is shared. Connecting with a community begins the process of turning survival into restoration.',
        },
      ],
    },
    impactStats: [
      {
        number: '1 in 4',
        label: 'Women experience severe physical violence by an intimate partner.',
      },
      {
        number: '1,200+',
        label: 'Nights of safe, secure shelter provided to local families last year.',
      },
      {
        number: '24/7',
        label: 'Confidential support available every single day of the year.',
      },
    ],
    abuseAwareness: {
      title: 'Understanding Forms of Abuse',
      description:
        "Abuse is about power, and it isn't always physical. Recognizing these patterns is the first step toward reclaiming your agency and safety.",
      image: {
        src: '/images/fighting.jpg',
        alt: 'A couple in a heated argument, illustrating patterns of conflict',
      },
      items: [
        {
          heading: 'Emotional Abuse',
          description:
            'Tactics like gaslighting, name-calling, or constant criticism used to erode your self-esteem and reality.',
        },
        {
          heading: 'Financial Sabotage',
          description:
            'Restricting access to bank accounts, withholding funds, or preventing you from maintaining employment.',
        },
        {
          heading: 'Digital Stalking',
          description:
            'Monitoring your location via GPS, demanding passwords, or using social media to harass and intimidate.',
        },
        {
          heading: 'Social Isolation',
          description:
            'Driving wedges between you and your family or friends to limit your support system and independence.',
        },
      ],
    },
    testimonial: {
      quote:
        "I didn't think I qualified for help because he never hit me. The Center showed me that my peace of mind was worth fighting for.",
      author: 'Sarah G., Survivor',
    },
  },
  supportSection: {
    title: "We're ready when you are.",
    description:
      "Reaching out is a brave step, and you don't have to take it alone. Whether you need a safe place to stay, legal advice, or just someone to listen, our advocates are here to support you at your own pace.",
    contacts: [
      {
        label: 'Call or Text (24/7)',
        href: 'tel:18007997233',
        value: '1-800-799-SAFE (7233)',
      },
      {
        label: 'Confidential Email',
        href: 'mailto:support@wrc.org',
        value: 'support@wrc.org',
      },
    ],
    form: {
      fields: [
        {
          id: 'name',
          name: 'name',
          label: 'Name (or Alias):',
          type: 'text',
          placeholder: 'How should we address you?',
        },
        {
          id: 'email',
          name: 'email',
          label: 'Email or Safe Phone:',
          type: 'text',
          placeholder: 'How can we reach you safely?',
          required: true,
        },
        {
          id: 'message',
          name: 'message',
          label: 'Your Message:',
          as: 'textarea',
          rows: 4,
          placeholder: 'How can we help you today?',
        },
      ],
      submitLabel: 'Send Message Safely',
      disclaimer: 'Your safety is our priority. This form is encrypted and confidential.',
    },
  },
  footer: {
    ariaLabel: 'Site footer',
    homeLabel: 'Home',
    description:
      'Confidential support, survivor-centered advocacy, and healing resources for every step forward.',
    navigationHeading: 'Explore',
    resourcesHeading: 'Resources',
    contactHeading: 'Contact',
    contactNote: 'Reach out when it is safe for you. Confidential support is available every day.',
    resourceLinks: [
      {
        label: 'Emergency Shelter',
        href: '/pages/get-help.html',
      },
      {
        label: 'Legal Advocacy',
        href: '/pages/get-help.html',
      },
      {
        label: 'Healing Journey',
        href: '/pages/heal.html',
      },
    ],
    cta: {
      eyebrow: 'Stand With Survivors',
      description:
        'Help strengthen shelter, advocacy, and healing support for individuals and families across the community.',
      label: 'Get Involved',
      to: '/pages/donate.html',
    },
  },
  notFound: {
    title: "Women's Resource Center | Page Not Found",
    heading: 'We could not find that page.',
    description:
      'The link may have changed, but confidential support and the main resource hub are still available.',
  },
};
