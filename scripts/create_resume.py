"""Generate the one-page, public-safe resume (no phone number or email)."""
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.pagesizes import A4

OUT = Path(__file__).resolve().parents[1] / 'public' / 'gopi-tammana-resume.pdf'
INK = colors.HexColor('#111827')
ACCENT = colors.HexColor('#075985')
STYLES = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=19, leading=22, textColor=INK, alignment=TA_CENTER),
    'subtitle': ParagraphStyle('subtitle', fontName='Helvetica', fontSize=10, leading=13, alignment=TA_CENTER, textColor=INK, spaceAfter=4),
    'section': ParagraphStyle('section', fontName='Helvetica-Bold', fontSize=10.7, leading=13, textColor=ACCENT, spaceBefore=7, spaceAfter=3, keepWithNext=True),
    'role': ParagraphStyle('role', fontName='Helvetica-Bold', fontSize=10.5, leading=13.3, textColor=INK, spaceBefore=4, spaceAfter=2, keepWithNext=True),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=10.5, leading=13.2, textColor=INK, spaceAfter=2.5),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=10.5, leading=13.2, textColor=INK, leftIndent=9, bulletIndent=0, spaceAfter=2.2),
}
story = []

def add(text, style='body'):
    story.append(Paragraph(text, STYLES[style]))

def paragraph(text):
    add(escape(text))

def section(name):
    add(escape(name.upper()), 'section')

def role(title, bullets):
    add(escape(title), 'role')
    for bullet in bullets:
        story.append(Paragraph(escape(bullet), STYLES['bullet'], bulletText='•'))

add('GOPI VENKATA AJAY TAMMANA', 'name')
add('Senior Front-End Developer | React.js &amp; TypeScript | Hyderabad, India<br/><link href="https://www.linkedin.com/in/gopi-venkata-ajay-tammana/" color="#075985">LinkedIn</link> &nbsp;|&nbsp; <link href="https://github.com/80pi" color="#075985">GitHub</link>', 'subtitle')
section('Professional summary')
paragraph('Front-end engineer with 6+ years of experience delivering scalable, accessible React applications. Strong in React 19, TypeScript, XState, micro-frontends, reusable components, automated testing and CI/CD. Combines technical leadership with AI-driven development and human-led review.')
section('Professional experience')
role('JPMorganChase | Software Engineer 2 | May 2025 - Present', [
    'Core developer and technical lead for four legacy Java-based workflows migrated to React 19 in an enterprise banking application, improving responsiveness and usability.',
    'Delivered two end-to-end features and widely reused Storybook components using TypeScript, XState and micro-frontends; contributed to accessible production-ready UI and business logic.',
    'Reduced build time from 45 minutes to approximately 17-20 minutes (56-62%) and increased overall code coverage from 40% to nearly 90% with Jest and React Testing Library.',
    'Led three developers, mentored junior engineers, reviewed code, resolved cross-functional blockers and contributed to 5+ releases and deployments.',
    'Developed 8+ team-focused and 12+ organization-wide AI agent skills, adopted across multiple teams; reduced one API integration workflow from roughly half a day to 15 minutes.',
    'Contributed to security readiness, AI workshops and organization-wide knowledge sharing; ranked 21st individually in the JPMC AWS AI League.',
])
role('Accenture | Application Development Senior Analyst | Jun 2024 - May 2025', [
    'Led 5+ developers delivering React.js and Node.js applications for 2+ core projects on AWS Lambda; improved user satisfaction by 30% and retention by 20%.',
    'Improved API interaction speed by 20%, reduced page load time by 30%, increased unit test coverage by 25% and reduced bugs by 20%.',
])
role('Accenture | Application Development Analyst | Feb 2022 - Jun 2024', [
    'Built reusable React.js components; managed 15+ repositories, reduced automated alerts to single digits and reduced AWS resource costs by 15%.',
])
role('Infosys | Systems Engineer (React.js Developer) | Nov 2020 - Feb 2022', [
    'Built 15+ responsive React components and integrated 10+ REST APIs, reducing data latency by 20%; created 50+ tests and increased test coverage by 25%.',
])
section('Technical skills')
add('<b>Frontend:</b> React 19, TypeScript, JavaScript, HTML5, CSS3, XState, Redux Toolkit, Zustand, Context API, React Query, Micro-frontends, Storybook, Material UI, Tailwind CSS, Accessibility.')
add('<b>Quality &amp; delivery:</b> Jest, React Testing Library, Cypress, Git, Vite, Webpack, CI/CD, AI agents, Claude, GitHub Copilot. <b>APIs &amp; cloud:</b> REST, GraphQL, Node.js, Express.js, AWS, Azure, Google Cloud.')
section('Certifications and recognition')
paragraph('Google Associate Cloud Engineer (2025); Microsoft Azure Developer Associate AZ-204 (2024); AWS Certified Cloud Practitioner (2023); Microsoft Azure Fundamentals AZ-900 (2021).')
paragraph('Accenture Tech Star Award; APEX Award; IS Elite Advocate (FY23 & FY24).')
section('Education')
paragraph('B.Tech, Computer Science and Engineering | K L University | 2020')

SimpleDocTemplate(str(OUT), pagesize=A4, rightMargin=15*mm, leftMargin=15*mm, topMargin=13*mm, bottomMargin=13*mm, title='Gopi Venkata Ajay Tammana - Public Resume', author='Gopi Venkata Ajay Tammana').build(story)
print(OUT)
