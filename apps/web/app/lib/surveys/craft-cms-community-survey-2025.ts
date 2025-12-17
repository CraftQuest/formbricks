/**
 * Craft CMS Community Survey 2025
 *
 * A comprehensive community survey for the Craft CMS ecosystem.
 * Purpose: Community insights + CraftQuest content strategy
 * Estimated time: 10-12 minutes
 * Total questions: ~47 (38-40 in core path depending on branching)
 */
import { createId } from "@paralleldrive/cuid2";
import { TFunction } from "i18next";
import { TSurveyQuestionTypeEnum } from "@formbricks/types/surveys/types";
import { TTemplate } from "@formbricks/types/templates";
import {
  buildCTAQuestion,
  buildMultipleChoiceQuestion,
  buildOpenTextQuestion,
  buildRatingQuestion,
  buildSurvey,
  getDefaultSurveyPreset,
} from "@/app/lib/survey-builder";

export const craftCMSCommunitySurvey2025 = (t: TFunction): TTemplate => {
  const localSurvey = getDefaultSurveyPreset(t);

  // Question IDs for branching
  const frontendApproachId = createId();
  const headlessFrameworkId = createId();
  const jsFrameworkId = createId();
  const craftQuestUsedId = createId();
  const craftQuestImproveId = createId();
  const craftQuestTopicsId = createId();
  const otherTrainingResourcesId = createId();
  const finalThoughtsId = createId();

  // Choice IDs for frontend approach branching
  const frontendHeadlessId = createId();
  const frontendHybridId = createId();

  // Choice IDs for CraftQuest branching
  const craftQuestCurrentSubId = createId();
  const craftQuestPrevSubId = createId();
  const craftQuestFreeOnlyId = createId();
  const craftQuestNoDidntKnowId = createId();
  const craftQuestNoKnewHaventId = createId();

  return buildSurvey(
    {
      name: "Craft CMS Community Survey 2025",
      role: "productManager",
      industries: ["other"],
      channels: ["link"],
      description:
        "A comprehensive community survey for the Craft CMS ecosystem. Helps the community understand itself and guides CraftQuest content strategy.",
      endings: localSurvey.endings,
      questions: [
        // =====================================================================
        // SECTION 1: WHO YOU ARE
        // =====================================================================
        buildMultipleChoiceQuestion({
          headline: "What's your primary role?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: [
            "Developer",
            "Agency Owner",
            "Freelancer",
            "Content Editor/Manager",
            "Project Manager",
            "In-house (non-agency)",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "How many years have you been working with Craft CMS?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: ["Less than 1 year", "1-3 years", "3-5 years", "5-10 years", "10+ years"],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "How many years of total web development experience do you have?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: ["Less than 1 year", "1-3 years", "3-5 years", "5-10 years", "10-15 years", "15+ years"],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What best describes your work structure?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: [
            "Solo freelancer",
            "Work at an agency (2-5 people)",
            "Work at an agency (6-20 people)",
            "Work at an agency (21-50 people)",
            "Work at an agency (51+ people)",
            "Run an agency (2-5 people)",
            "Run an agency (6-20 people)",
            "Run an agency (21-50 people)",
            "Run an agency (51+ people)",
            "In-house at non-agency company",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "How many Craft CMS projects have you completed?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: [
            "1-5 projects",
            "6-10 projects",
            "11-25 projects",
            "26-50 projects",
            "51-100 projects",
            "100+ projects",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What region are you based in?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: false,
          choices: [
            "North America",
            "South America",
            "Europe",
            "Asia",
            "Africa",
            "Australia/Oceania",
            "Prefer not to say",
          ],
          t,
        }),

        // =====================================================================
        // SECTION 2: TECH STACK
        // =====================================================================
        buildCTAQuestion({
          headline: "Let's talk about your tech stack",
          subheader:
            "Understanding what technologies the Craft community uses helps everyone make better decisions.",
          buttonLabel: "Continue",
          buttonExternal: false,
          required: false,
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "Which Craft CMS versions are you currently running in production?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: true,
          choices: ["Craft 6", "Craft 5", "Craft 4", "Craft 3", "Still on Craft 2"],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What's your primary local development environment?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: [
            "DDEV",
            "Laravel Valet",
            "Docker (custom setup)",
            "Native stack (MAMP, XAMPP, etc.)",
            "Vagrant/Homestead",
            "Lando",
            "Other",
            "Don't develop locally",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          id: frontendApproachId,
          headline: "What's your front-end approach for most Craft projects?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choiceIds: [createId(), frontendHeadlessId, frontendHybridId, createId(), createId()],
          choices: [
            "Traditional Twig templates",
            "Headless (separate front-end application)",
            "Hybrid (mix of Twig and headless)",
            "Static site generation (SSG)",
            "Other",
          ],
          logic: [
            // Skip headless framework question if NOT headless or hybrid
            {
              id: createId(),
              conditions: {
                id: createId(),
                connector: "and",
                conditions: [
                  {
                    id: createId(),
                    leftOperand: { value: frontendApproachId, type: "question" },
                    operator: "doesNotEqual",
                    rightOperand: { type: "static", value: frontendHeadlessId },
                  },
                  {
                    id: createId(),
                    leftOperand: { value: frontendApproachId, type: "question" },
                    operator: "doesNotEqual",
                    rightOperand: { type: "static", value: frontendHybridId },
                  },
                ],
              },
              actions: [{ id: createId(), objective: "jumpToQuestion", target: jsFrameworkId }],
            },
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          id: headlessFrameworkId,
          headline: "If headless or hybrid, what front-end framework do you use?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: false,
          choices: [
            "Vue.js",
            "React",
            "Next.js",
            "Nuxt",
            "Svelte/SvelteKit",
            "Astro",
            "Gatsby",
            "11ty",
            "Angular",
            "Other",
            "None/vanilla JS",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          id: jsFrameworkId,
          headline: "What JavaScript framework/library do you use most often (if any)?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: true,
          choices: [
            "Alpine.js",
            "Vue.js",
            "React",
            "Svelte",
            "jQuery",
            "Vanilla JavaScript",
            "htmx",
            "Stimulus",
            "None - I don't use JavaScript frameworks",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What's your primary CSS approach?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: [
            "Tailwind CSS",
            "Custom CSS/Sass/SCSS",
            "Bootstrap",
            "CSS Modules",
            "Styled Components/CSS-in-JS",
            "Other utility framework",
            "No framework/vanilla CSS",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What database do you use most often with Craft?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: ["MySQL", "MariaDB", "PostgreSQL", "Other"],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What's your primary deployment/CI-CD tool?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: true,
          choices: [
            "Manual FTP/SFTP",
            "Git deploy (manual)",
            "GitHub Actions",
            "GitLab CI",
            "Buddy",
            "DeployBot",
            "Laravel Forge",
            "Ploi",
            "ServerPilot",
            "Custom scripts",
            "Other",
            "Don't use automated deployment",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "Where do you host most of your Craft projects?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: true,
          choices: [
            "AWS",
            "DigitalOcean",
            "Vultr",
            "Linode",
            "Platform.sh",
            "Heroku",
            "Laravel Forge",
            "Fortrabbit",
            "Servd",
            "Cloudways",
            "WP Engine (for Craft)",
            "Shared hosting (cPanel, etc.)",
            "Client's infrastructure",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "Which commercial Craft plugins do you use most often?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: false,
          choices: [
            "SEOmatic",
            "Retour",
            "Imager X",
            "Blitz",
            "Commerce",
            "Navigation",
            "Super Table",
            "Formie",
            "Freeform",
            "CKEditor",
            "Redactor",
            "Feed Me",
            "Element API",
            "Calendar",
            "Other",
            "Don't use commercial plugins",
          ],
          t,
        }),
        buildOpenTextQuestion({
          headline: "What are the biggest gaps in the Craft plugin ecosystem?",
          placeholder:
            "Example: Better multi-language support, advanced form builders, specific integrations, etc.",
          required: false,
          inputType: "text",
          longAnswer: true,
          t,
        }),
        buildOpenTextQuestion({
          headline: "What technologies are you learning or want to learn in the next 6-12 months?",
          placeholder: "Example: Laravel, TypeScript, Craft 6 features, headless architecture, etc.",
          required: false,
          inputType: "text",
          longAnswer: true,
          t,
        }),

        // =====================================================================
        // SECTION 3: WORK PATTERNS & CHALLENGES
        // =====================================================================
        buildCTAQuestion({
          headline: "Work patterns and challenges",
          subheader: "Help us understand how you work with Craft and where you face challenges.",
          buttonLabel: "Continue",
          buttonExternal: false,
          required: false,
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What types of projects do you primarily build with Craft?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: true,
          choices: [
            "Marketing/corporate websites",
            "E-commerce sites",
            "Member portals/communities",
            "News/editorial sites",
            "Multi-site/multi-lingual sites",
            "Headless/API-driven applications",
            "Intranet/internal tools",
            "Educational platforms",
            "Event/directory sites",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What's the typical budget range for your Craft projects?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: false,
          choices: [
            "Under $5,000",
            "$5,000 - $15,000",
            "$15,000 - $30,000",
            "$30,000 - $50,000",
            "$50,000 - $100,000",
            "$100,000 - $250,000",
            "$250,000+",
            "Prefer not to say",
            "Not applicable",
          ],
          t,
        }),
        buildOpenTextQuestion({
          headline: "What have been your biggest technical challenges with Craft in the last 12 months?",
          placeholder:
            "Example: Performance with large datasets, multi-site configuration, plugin compatibility, upgrade issues, etc.",
          required: false,
          inputType: "text",
          longAnswer: true,
          t,
        }),
        buildOpenTextQuestion({
          headline: "What have been your biggest business challenges related to Craft?",
          placeholder:
            "Example: Selling Craft to clients, finding Craft developers, training content editors, competing with WordPress, etc.",
          required: false,
          inputType: "text",
          longAnswer: true,
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "When you encounter a problem, how do you typically solve it?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: true,
          choices: [
            "Official Craft documentation",
            "Google/web search",
            "Craft Discord",
            "Stack Overflow",
            "CraftQuest",
            "Other video tutorials",
            "Ask another developer",
            "Trial and error",
            "Craft's support services",
            "Plugin documentation",
            "AI assistants (ChatGPT, Claude, etc.)",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "How much time do you spend per week learning/upskilling?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: [
            "Less than 1 hour",
            "1-3 hours",
            "3-5 hours",
            "5-10 hours",
            "10+ hours",
            "No dedicated time for learning",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What's your preferred format for learning new Craft skills?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: true,
          choices: [
            "Video courses (structured)",
            "Written tutorials/articles",
            "Live streams/webinars",
            "Interactive coding exercises",
            "Official documentation",
            "One-on-one mentoring",
            "Conference talks",
            "Trial and error on real projects",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What are your biggest barriers to learning?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: false,
          choices: [
            "Not enough time",
            "Cost of training resources",
            "Don't know what to learn next",
            "Can't find good resources on specific topics",
            "Learning materials too advanced",
            "Learning materials too basic",
            "Lack of real-world examples",
            "No clear learning path",
            "Other",
          ],
          t,
        }),
        buildOpenTextQuestion({
          headline: "What specific Craft CMS topics do you wish you understood better?",
          placeholder:
            "Example: GraphQL implementation, custom plugin development, performance optimization, advanced Twig, multi-site setup, etc.",
          required: false,
          inputType: "text",
          longAnswer: true,
          t,
        }),

        // =====================================================================
        // SECTION 4: CRAFT CMS ADOPTION & SENTIMENT
        // =====================================================================
        buildCTAQuestion({
          headline: "Your thoughts on Craft CMS",
          subheader: "Help us understand why people choose (or don't choose) Craft.",
          buttonLabel: "Continue",
          buttonExternal: false,
          required: false,
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "Why did you originally choose Craft CMS?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: true,
          choices: [
            "Flexibility/customization",
            "Clean, intuitive control panel",
            "Developer-friendly",
            "Matrix fields/content modeling",
            "Better than WordPress",
            "Client recommendation",
            "Agency standard",
            "Twig templating",
            "Project Config",
            "First-party features (no plugin bloat)",
            "Community/support",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "What other CMS platforms have you used in the last year?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: false,
          choices: [
            "WordPress",
            "Statamic",
            "Drupal",
            "Contentful",
            "Sanity",
            "Strapi",
            "Ghost",
            "Webflow",
            "Wix",
            "Squarespace",
            "ExpressionEngine",
            "Kirby",
            "ProcessWire",
            "Concrete CMS",
            "Other",
            "Only Craft",
          ],
          t,
        }),
        buildRatingQuestion({
          headline: "How satisfied are you with Craft CMS overall?",
          scale: "number",
          range: 10,
          lowerLabel: "Very Dissatisfied",
          upperLabel: "Very Satisfied",
          required: true,
          t,
        }),
        buildRatingQuestion({
          headline: "How likely are you to choose Craft for your next project?",
          scale: "number",
          range: 10,
          lowerLabel: "Very Unlikely",
          upperLabel: "Very Likely",
          required: true,
          t,
        }),
        buildOpenTextQuestion({
          headline: "What's the biggest reason you WOULDN'T use Craft on a project?",
          placeholder: "Be honest - what are Craft's limitations or weaknesses?",
          required: false,
          inputType: "text",
          longAnswer: true,
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "Would you recommend Craft CMS to other developers/agencies?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: ["Definitely yes", "Probably yes", "Not sure", "Probably not", "Definitely not"],
          t,
        }),
        buildOpenTextQuestion({
          headline: "Why or why not?",
          required: false,
          inputType: "text",
          longAnswer: true,
          t,
        }),

        // =====================================================================
        // SECTION 5: FUTURE & TRENDS
        // =====================================================================
        buildCTAQuestion({
          headline: "Looking ahead",
          subheader: "Where is Craft heading, and what matters to you?",
          buttonLabel: "Continue",
          buttonExternal: false,
          required: false,
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "Are you using or interested in Craft Cloud?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choices: [
            "Already using it",
            "Planning to migrate",
            "Interested but not ready",
            "Not interested",
            "Don't know what it is",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "How is AI affecting your Craft CMS workflow?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: false,
          choices: [
            "Using AI for code generation",
            "Using AI for content creation",
            "Using AI for debugging/problem-solving",
            "Using AI for learning Craft",
            "Exploring AI integrations in projects",
            "Not using AI yet but planning to",
            "Not interested in AI for Craft work",
            "Other",
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          headline: "Which upcoming Craft features are you most excited about?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: false,
          choices: [
            "Craft 6 on Laravel",
            "Improved performance features",
            "Enhanced multi-site capabilities",
            "GraphQL improvements",
            "AI/ML integrations",
            "Better headless support",
            "Improved content scheduling",
            "Enhanced security features",
            "Not sure/need to learn more",
            "Other",
          ],
          t,
        }),
        buildOpenTextQuestion({
          headline: "What concerns (if any) do you have about Craft's future?",
          placeholder:
            "Example: Market share vs WordPress, long-term viability, plugin ecosystem, pricing, etc.",
          required: false,
          inputType: "text",
          longAnswer: true,
          t,
        }),

        // =====================================================================
        // SECTION 6: CRAFTQUEST & OPEN FEEDBACK
        // =====================================================================
        buildMultipleChoiceQuestion({
          id: craftQuestUsedId,
          headline: "Have you used CraftQuest before?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceSingle,
          required: true,
          choiceIds: [
            craftQuestCurrentSubId,
            craftQuestPrevSubId,
            craftQuestFreeOnlyId,
            craftQuestNoDidntKnowId,
            craftQuestNoKnewHaventId,
          ],
          choices: [
            "Yes, current subscriber",
            "Yes, previously subscribed",
            "Yes, used free content only",
            "No, didn't know about it",
            "No, knew about it but haven't used it",
          ],
          logic: [
            // Skip CraftQuest improvement questions if NOT used CraftQuest
            {
              id: createId(),
              conditions: {
                id: createId(),
                connector: "or",
                conditions: [
                  {
                    id: createId(),
                    leftOperand: { value: craftQuestUsedId, type: "question" },
                    operator: "equals",
                    rightOperand: { type: "static", value: craftQuestNoDidntKnowId },
                  },
                  {
                    id: createId(),
                    leftOperand: { value: craftQuestUsedId, type: "question" },
                    operator: "equals",
                    rightOperand: { type: "static", value: craftQuestNoKnewHaventId },
                  },
                ],
              },
              actions: [{ id: createId(), objective: "jumpToQuestion", target: otherTrainingResourcesId }],
            },
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          id: craftQuestImproveId,
          headline: "If you've used CraftQuest, what would make you use it more?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: false,
          choices: [
            "Lower pricing",
            "More advanced topics",
            "More beginner content",
            "Better course organization",
            "Live Q&A sessions",
            "Community features",
            "Different video format/length",
            "Team/agency plans",
            "Pay-per-course option",
            "More frequent updates",
            "Other",
          ],
          t,
        }),
        buildOpenTextQuestion({
          id: craftQuestTopicsId,
          headline: "What Craft topics do you wish CraftQuest covered better?",
          placeholder: "Be specific - what topics, techniques, or workflows are missing?",
          required: false,
          inputType: "text",
          longAnswer: true,
          logic: [
            // Skip other training resources if USED CraftQuest (go to final thoughts)
            {
              id: createId(),
              conditions: {
                id: createId(),
                connector: "or",
                conditions: [
                  {
                    id: createId(),
                    leftOperand: { value: craftQuestUsedId, type: "question" },
                    operator: "equals",
                    rightOperand: { type: "static", value: craftQuestCurrentSubId },
                  },
                  {
                    id: createId(),
                    leftOperand: { value: craftQuestUsedId, type: "question" },
                    operator: "equals",
                    rightOperand: { type: "static", value: craftQuestPrevSubId },
                  },
                  {
                    id: createId(),
                    leftOperand: { value: craftQuestUsedId, type: "question" },
                    operator: "equals",
                    rightOperand: { type: "static", value: craftQuestFreeOnlyId },
                  },
                ],
              },
              actions: [{ id: createId(), objective: "jumpToQuestion", target: finalThoughtsId }],
            },
          ],
          t,
        }),
        buildMultipleChoiceQuestion({
          id: otherTrainingResourcesId,
          headline: "If you haven't used CraftQuest, what training resources DO you use?",
          type: TSurveyQuestionTypeEnum.MultipleChoiceMulti,
          required: false,
          choices: [
            "YouTube tutorials",
            "Official Craft docs only",
            "Other paid courses/platforms",
            "Blogs/articles",
            "Discord/community help",
            "Books",
            "Conference talks",
            "Free tutorials on creator websites",
            "Stack Overflow",
            "AI assistants",
            "Other",
          ],
          t,
        }),
        buildOpenTextQuestion({
          id: finalThoughtsId,
          headline: "Any other thoughts about the Craft CMS ecosystem?",
          placeholder: "Anything we didn't cover? Suggestions, frustrations, hopes for the future?",
          required: false,
          inputType: "text",
          longAnswer: true,
          buttonLabel: "Submit Survey",
          t,
        }),
      ],
    },
    t
  );
};

export default craftCMSCommunitySurvey2025;
