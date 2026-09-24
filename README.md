# Ken Chio - Portfolio Website

Personal portfolio website showcasing product management expertise, projects, and knowledge base.

🔗 **Live Site:** [https://almightyken0425.github.io](https://almightyken0425.github.io)

## About

This website serves as a professional portfolio for Ken Chio, Product Manager with 11+ years of experience across project engineering and software product management, including iGaming and SaaS platforms.

## Features

- **Projects Showcase**: Detailed presentation of SuSuGiGi (personal finance app) with complete product specifications
- **Knowledge Base**: Technical documentation and learning resources
- **Work Experience**: Professional timeline with key achievements
- **Contact Information**: Multiple ways to connect

## Key Projects

### SuSuGiGi - Personal Finance App
- **Specifications**: [SuSuGiGiSpec Repository](https://github.com/almightyken0425/SuSuGiGiSpec)
- **App**: [SuSuGiGiApp Repository](https://github.com/almightyken0425/SuSuGiGiApp)
- 59+ markdown specification documents covering product definition, equity model, module specs, and development management

### Knowledge Vault
- **Repository**: [KnowledgeVault](https://github.com/almightyken0425/KnowledgeVault)
- Technical learning documentation on Git, Server Knowledge, React, and more
- 23+ markdown documents

## Tech Stack

- HTML5
- CSS3 (Responsive Design)
- Vanilla JavaScript
- GitHub Pages for hosting

## Design Philosophy

Clean, professional, and content-focused design that emphasizes:
- Product thinking and documentation capabilities
- Clear information architecture
- Readability and accessibility
- No unnecessary animations or effects

## Local Development

From this repository root, start a local preview:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173/>. Serve only this repository, never the parent workspace.
`index.html` stays at this Git root. The local folder name does not change the public URL.

## Content Boundary

This public repository contains the general CV, portfolio and approved public assets.
Candidate master records, employer-specific CVs and application history belong to the separate private Git.
OpenNet's tailored page and PDF have been removed from this candidate. The live site changes only after publication.
Removing the files does not erase earlier public Git history.

PDF export uses Node.js and Puppeteer. An optional output path preserves the current downloadable PDF during validation:

```bash
node export-pdf.mjs /tmp/general-cv-check.pdf
```

## Deployment

Automatically deployed via GitHub Pages when changes are pushed to the `main` branch.

## Contact

- **Email**: almightyken0425@gmail.com
- **GitHub**: [@almightyken0425](https://github.com/almightyken0425)
- **LinkedIn**: [Ken Chiu](https://www.linkedin.com/in/ken-chiu-35828557)

---

*Making everything makes sense.*
