import type { TerminalCommand, TerminalOutput } from '../types/terminal';
import { portfolioConfig } from '../config/portfolio';
import { socialConfig } from '../config/socials';
import { projectsConfig } from '../config/projects';
import { skillsConfig } from '../config/skills';
import { experienceConfig } from '../config/experience';
import { educationConfig } from '../config/education';

export const COMMAND_REGISTRY: TerminalCommand[] = [
  {
    name: 'help',
    description: 'Show available commands',
    execute: (): TerminalOutput => {
      return {
        type: 'custom',
        content: `AVAILABLE COMMANDS:

help        - Show available commands
about       - About me and career goals
info        - Personal information
skills      - Show technical skills grouped by category
projects    - List all portfolio projects
project     - View detailed info for a project (Usage: project <id>)
experience  - Work experience history
education   - Academic background
contact     - Contact information
social      - Social profile links
github      - Open GitHub profile in new tab
linkedin    - Open LinkedIn profile in new tab
instagram   - Open Instagram profile in new tab
email       - Open email composer
resume      - Download resume PDF (Aliases: cv, download resume)
clear       - Clear terminal screen (Aliases: cls)
whoami      - Information about your current session
pwd         - Show current simulated working directory
date        - Show current date & time
echo        - Print text to screen
ls          - List portfolio sections
open        - Navigate to section or link (Usage: open <section|link>)
ask         - Ask AI terminal assistant a question`
      };
    }
  },
  {
    name: 'info',
    description: 'Personal information',
    execute: (): TerminalOutput => {
      return {
        type: 'custom',
        content: `PERSONAL INFORMATION:

Name      : ${portfolioConfig.name}
Role      : ${portfolioConfig.role}
Location  : ${portfolioConfig.location}
Phone     : ${portfolioConfig.phone}
Email     : ${portfolioConfig.email}
Website   : ${portfolioConfig.website}`
      };
    }
  },
  {
    name: 'about',
    description: 'About me & professional overview',
    execute: (): TerminalOutput => {
      return {
        type: 'custom',
        content: `ABOUT SARTHAK ARKHADE:

${portfolioConfig.bio}

TECHNOLOGIES:
React, TypeScript, Flutter, Python, FastAPI, PostgreSQL, LangChain, OpenAI, Gemini API, Vector DBs (Chroma, Qdrant).

CAREER GOAL:
${portfolioConfig.careerGoal}`
      };
    }
  },
  {
    name: 'skills',
    description: 'Show technical skills',
    execute: (): TerminalOutput => {
      const formattedSkills = skillsConfig
        .map(
          (cat) =>
            `## ${cat.title}\n` +
            cat.skills.map((s) => `  • ${s.name} (${s.level}%) - ${s.description}`).join('\n')
        )
        .join('\n\n');

      return {
        type: 'custom',
        content: `TECHNICAL SKILLS:\n\n${formattedSkills}`
      };
    }
  },
  {
    name: 'projects',
    description: 'Show portfolio projects',
    execute: (): TerminalOutput => {
      const formattedProjects = projectsConfig
        .map(
          (p, i) =>
            `${i + 1}. ${p.title} [ID: ${p.id}]
   ${p.subtitle}
   Tech: ${p.techStack.slice(0, 5).join(', ')}
   GitHub: ${p.githubUrl}
   Demo  : ${p.demoUrl}`
        )
        .join('\n\n');

      return {
        type: 'custom',
        content: `PORTFOLIO PROJECTS:\n\n${formattedProjects}\n\nType "project <id>" (e.g. project janarakshak-ai) for full project details.`
      };
    }
  },
  {
    name: 'project',
    description: 'Show details of a specific project',
    usage: 'project <id>',
    execute: (args: string[]): TerminalOutput => {
      if (!args.length) {
        return {
          type: 'error',
          content: 'Please specify a project ID or name. Example: "project janarakshak-ai" or "project rag-ai"'
        };
      }

      const query = args.join('-').toLowerCase();
      const proj = projectsConfig.find(
        (p) =>
          p.id.toLowerCase() === query ||
          p.title.toLowerCase().includes(query) ||
          (query === 'legal-ai' && p.id === 'janarakshak-ai') ||
          (query === 'to-do' && p.id === 'task-management-system')
      );

      if (!proj) {
        return {
          type: 'error',
          content: `Project "${args.join(' ')}" not found. Type "projects" to see available project IDs.`
        };
      }

      return {
        type: 'custom',
        content: `PROJECT: ${proj.title}
Subtitle    : ${proj.subtitle}
Category    : ${proj.category}

Description :
${proj.description}

Key Features:
${proj.features.map((f) => ` • ${f}`).join('\n')}

Technologies:
${proj.techStack.join(', ')}

Links:
GitHub: ${proj.githubUrl}
Demo  : ${proj.demoUrl}`
      };
    }
  },
  {
    name: 'experience',
    description: 'Show experience history',
    execute: (): TerminalOutput => {
      const formatted = experienceConfig
        .map(
          (exp) =>
            `ROLE: ${exp.role} @ ${exp.company}
Period  : ${exp.period} (${exp.type})
Location: ${exp.location}
Details :
${exp.description.map((d) => ` • ${d}`).join('\n')}
Skills  : ${exp.skills.join(', ')}`
        )
        .join('\n\n');

      return {
        type: 'custom',
        content: `WORK EXPERIENCE:\n\n${formatted}`
      };
    }
  },
  {
    name: 'education',
    description: 'Show education background',
    execute: (): TerminalOutput => {
      const formatted = educationConfig
        .map(
          (edu) =>
            `DEGREE: ${edu.degree}
Institution: ${edu.institution} (${edu.location})
Period     : ${edu.period} | Grade: ${edu.grade}
Courses    : ${edu.courses.join(', ')}`
        )
        .join('\n\n');

      return {
        type: 'custom',
        content: `EDUCATION:\n\n${formatted}`
      };
    }
  },
  {
    name: 'contact',
    description: 'Show contact information',
    execute: (): TerminalOutput => {
      return {
        type: 'custom',
        content: `CONTACT INFORMATION:

Email   : ${portfolioConfig.email}
Phone   : ${portfolioConfig.phone}
LinkedIn: ${portfolioConfig.linkedin}
GitHub  : ${portfolioConfig.github}

Type "open contact" to scroll smoothly to the contact section.`
      };
    }
  },
  {
    name: 'social',
    description: 'Show social links',
    execute: (): TerminalOutput => {
      return {
        type: 'custom',
        content: `SOCIAL PROFILES:

GitHub   : ${socialConfig.github}
LinkedIn : ${socialConfig.linkedin}
Instagram: ${socialConfig.instagram}
Email    : ${socialConfig.emailRaw}

Type "github", "linkedin", "instagram", or "email" to open them directly!`
      };
    }
  },
  {
    name: 'github',
    description: 'Open GitHub profile',
    execute: (): TerminalOutput => {
      window.open(socialConfig.github, '_blank', 'noopener,noreferrer');
      return {
        type: 'success',
        content: `Opening GitHub profile in a new tab: ${socialConfig.github}`
      };
    }
  },
  {
    name: 'linkedin',
    description: 'Open LinkedIn profile',
    execute: (): TerminalOutput => {
      window.open(socialConfig.linkedin, '_blank', 'noopener,noreferrer');
      return {
        type: 'success',
        content: `Opening LinkedIn profile in a new tab: ${socialConfig.linkedin}`
      };
    }
  },
  {
    name: 'instagram',
    description: 'Open Instagram profile',
    execute: (): TerminalOutput => {
      window.open(socialConfig.instagram, '_blank', 'noopener,noreferrer');
      return {
        type: 'success',
        content: `Opening Instagram profile in a new tab: ${socialConfig.instagram}`
      };
    }
  },
  {
    name: 'email',
    description: 'Send an email',
    execute: (): TerminalOutput => {
      window.open(socialConfig.email, '_blank');
      return {
        type: 'success',
        content: `Opening mail client for ${socialConfig.emailRaw}`
      };
    }
  },
  {
    name: 'resume',
    aliases: ['cv', 'download resume', 'download cv'],
    description: 'Download resume PDF',
    execute: (): TerminalOutput => {
      try {
        const link = document.createElement('a');
        link.href = `/${portfolioConfig.resumeUrl}`;
        link.download = "Sarthak-Arkhade-Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return {
          type: 'success',
          content: 'Preparing resume...\nDownloading resume...\nResume downloaded successfully.'
        };
      } catch (err) {
        return {
          type: 'error',
          content: 'Failed to initiate resume download.'
        };
      }
    }
  },
  {
    name: 'whoami',
    description: 'Session information',
    execute: (): TerminalOutput => {
      return {
        type: 'custom',
        content: `You are currently exploring ${portfolioConfig.name}'s portfolio terminal.

Role        : ${portfolioConfig.role}
Technologies: React 19, TypeScript, Flutter, Python, FastAPI, AI / LLMs
Status      : ${portfolioConfig.availability}`
      };
    }
  },
  {
    name: 'pwd',
    description: 'Print working directory',
    execute: (): TerminalOutput => {
      return {
        type: 'text',
        content: '/home/visitor/sarthak-portfolio'
      };
    }
  },
  {
    name: 'date',
    description: 'Display current date and time',
    execute: (): TerminalOutput => {
      return {
        type: 'text',
        content: new Date().toString()
      };
    }
  },
  {
    name: 'echo',
    description: 'Print text to terminal output',
    execute: (args: string[]): TerminalOutput => {
      return {
        type: 'text',
        content: args.join(' ')
      };
    }
  },
  {
    name: 'ls',
    description: 'List portfolio sections',
    execute: (): TerminalOutput => {
      return {
        type: 'custom',
        content: `about/      skills/       projects/      experience/
education/  certificates/ contact/       terminal/`
      };
    }
  },
  {
    name: 'open',
    description: 'Open section or external link',
    usage: 'open <section|link>',
    execute: (args: string[]): TerminalOutput => {
      if (!args.length) {
        return {
          type: 'error',
          content: 'Usage: open <section> (e.g. open projects, open contact, open github)'
        };
      }

      const target = args[0].toLowerCase().replace('/', '');

      if (['github', 'linkedin', 'instagram', 'email'].includes(target)) {
        if (target === 'github') window.open(socialConfig.github, '_blank');
        if (target === 'linkedin') window.open(socialConfig.linkedin, '_blank');
        if (target === 'instagram') window.open(socialConfig.instagram, '_blank');
        if (target === 'email') window.open(socialConfig.email, '_blank');
        return {
          type: 'success',
          content: `Opening ${target} link...`
        };
      }

      const sectionMap: Record<string, string> = {
        home: 'hero',
        hero: 'hero',
        about: 'about',
        skills: 'skills',
        techstack: 'techstack',
        tech: 'techstack',
        experience: 'experience',
        projects: 'projects',
        education: 'education',
        contact: 'contact',
        terminal: 'terminal'
      };

      const elementId = sectionMap[target];
      if (elementId) {
        const el = document.getElementById(elementId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return {
            type: 'success',
            content: `Navigating smoothly to #${elementId} section...`
          };
        }
      }

      return {
        type: 'error',
        content: `Section "${target}" not found. Try: open about, open skills, open projects, open experience, open contact`
      };
    }
  },
  {
    name: 'clear',
    aliases: ['cls'],
    description: 'Clear terminal screen',
    execute: (): TerminalOutput => {
      return {
        type: 'clear',
        content: ''
      };
    }
  },
  {
    name: 'ask',
    description: 'Ask AI terminal assistant',
    execute: (args: string[]): TerminalOutput => {
      if (!args.length) {
        return {
          type: 'info',
          content: 'Usage: ask <your question>\nExample: ask What technologies do you use?'
        };
      }
      return {
        type: 'info',
        content: '🤖 AI terminal assistant is currently operating in offline client mode. You can explore all details using commands like "skills", "projects", "about", and "info".'
      };
    }
  },
  {
    name: 'sudo',
    description: 'Run command with superuser privileges',
    execute: (): TerminalOutput => {
      return {
        type: 'text',
        content: 'Nice try 😄 Permission denied.'
      };
    }
  },
  {
    name: 'coffee',
    description: 'Brew coffee',
    execute: (): TerminalOutput => {
      return {
        type: 'text',
        content: '☕ Coffee.exe started... Energy levels restored to 100%!'
      };
    }
  },
  {
    name: 'hello',
    aliases: ['hi', 'hey'],
    description: 'Greet visitor',
    execute: (): TerminalOutput => {
      return {
        type: 'text',
        content: "Hello, visitor! 👋 Welcome to Sarthak's interactive portfolio terminal."
      };
    }
  },
  {
    name: 'matrix',
    description: 'Enter the Matrix',
    execute: (): TerminalOutput => {
      return {
        type: 'success',
        content: 'Entering the Matrix... 01000001 01001001 00100000 01010010 01110101 01101100 01100101 01110011 00100001'
      };
    }
  }
];

export function findCommand(commandName: string): TerminalCommand | undefined {
  const name = commandName.toLowerCase();
  return COMMAND_REGISTRY.find(
    (cmd) => cmd.name === name || (cmd.aliases && cmd.aliases.includes(name))
  );
}
