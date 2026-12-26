"""Generate a public-safe one-page PDF résumé (no phone or email)."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.pagesizes import A4

root = Path(__file__).resolve().parents[1]
out = root / 'public' / 'gopi-tammana-resume.pdf'
navy = colors.HexColor('#0f172a')
blue = colors.HexColor('#0369a1')
gray = colors.HexColor('#475569')
styles = getSampleStyleSheet()
styles.add(ParagraphStyle('Name', fontName='Helvetica-Bold', fontSize=20, leading=25, textColor=navy, alignment=TA_CENTER, spaceAfter=3))
styles.add(ParagraphStyle('Subtitle', fontName='Helvetica', fontSize=10, leading=14, textColor=gray, alignment=TA_CENTER, spaceAfter=7))
styles.add(ParagraphStyle('Section', fontName='Helvetica-Bold', fontSize=10, leading=14, textColor=blue, spaceBefore=9, spaceAfter=3))
styles.add(ParagraphStyle('BodyTextSmall', fontName='Helvetica', fontSize=9, leading=12, textColor=navy, spaceAfter=3))
styles.add(ParagraphStyle('Role', fontName='Helvetica-Bold', fontSize=9.7, leading=13, textColor=navy, spaceBefore=5, spaceAfter=2))
story=[]
def add(text, style='BodyTextSmall'): story.append(Paragraph(text, styles[style]))
def section(name): add(name.upper(), 'Section')
def role(name, details):
    add(name, 'Role')
    for point in details: add('&#8226; ' + point)

add('GOPI VENKATA AJAY TAMMANA', 'Name')
add('Software Engineer 2 | React.js &amp; TypeScript | Hyderabad, India<br/><link href="https://www.linkedin.com/in/gopi-venkata-ajay-tammana/" color="#0369a1">LinkedIn</link> &nbsp;·&nbsp; <link href="https://github.com/80pi" color="#0369a1">GitHub</link>', 'Subtitle')
section('Professional summary')
add('Front-end engineer with 6+ years of experience building scalable, responsive and accessible applications. Strong in React, TypeScript, state management, API integration, automated testing, performance optimization and team collaboration. Uses AI-assisted engineering workflows with human-led review.')
section('Experience')
role('JPMorganChase | Software Engineer 2 | May 2025 – Present', [
'Develop and maintain React.js and TypeScript front-end applications; build reusable UI components and integrate APIs.',
'Collaborate with engineering and product teams on testing, code quality and feature delivery.'])
role('Accenture | Application Development Senior Analyst | Jun 2024 – May 2025', [
'Led 5+ developers delivering React.js and Node.js applications for 2+ core projects deployed on AWS Lambda.',
'Improved interaction speed by 20% and reduced page loads by 30% through REST and GraphQL integration.',
'Increased unit test coverage by 25%, reduced bugs by 20%, and improved user satisfaction by 30%.'])
role('Accenture | Application Development Analyst | Feb 2022 – Jun 2024', [
'Built reusable React.js and Redux Toolkit components documented in Storybook; managed 15+ repositories.',
'Reduced automated alerts to single digits and AWS costs by 15% through resource management.'])
role('Infosys | React.js Developer | Nov 2020 – Feb 2022', [
'Created 15+ responsive React components, integrated 10+ APIs and reduced data latency by 20%.',
'Created and executed 50+ unit and integration tests, increasing coverage by 25%.'])
add('Earlier internships: Infosys – Frontend Developer (Feb–Mar 2020); Swecha Telangana – Frontend Web Developer (Aug 2019–Jan 2020).')
section('Technical skills')
add('<b>Frontend:</b> React.js, TypeScript, JavaScript, HTML, CSS, Redux Toolkit, Zustand, Context API, React Query, Tailwind CSS, Material UI, SASS.<br/><b>Backend &amp; data:</b> Node.js, Express.js, REST, GraphQL, MongoDB, WebSockets.<br/><b>Quality &amp; tooling:</b> Jest, React Testing Library, Cypress, Vite, Webpack, Storybook, Git, CI/CD, Figma, AI-assisted engineering.<br/><b>Cloud:</b> AWS, Azure, Google Cloud.')
section('Certifications &amp; recognition')
add('Google Associate Cloud Engineer (Feb 2025); Microsoft Azure Developer Associate (May 2024); AWS Certified Cloud Practitioner (Oct 2023); Microsoft Azure Fundamentals (Dec 2021).')
add('Accenture Tech Star Award (Jul 2024); APEX Award (Mar 2023); IS Elite Advocate (FY23 &amp; FY24).')
section('Education')
add('B.Tech, Computer Science and Engineering | K L University | 2020')
SimpleDocTemplate(str(out), pagesize=A4, rightMargin=17*mm, leftMargin=17*mm, topMargin=14*mm, bottomMargin=12*mm, title='Gopi Venkata Ajay Tammana – Public Resume', author='Gopi Venkata Ajay Tammana').build(story)
print(out)
