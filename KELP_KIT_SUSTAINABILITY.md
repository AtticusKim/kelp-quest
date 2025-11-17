# Kelp Kits for Kids: A Digital Learning Tool for Ocean Sustainability

## Executive Summary

The Kelp Kits for Kids initiative introduces an interactive browser-based game, "Kelp Quest," designed to educate K-12 students about marine ecosystem restoration, carbon sequestration, and sustainability through hands-on digital gameplay. Developed in partnership with AltaSea and piloted at TAS (The Academy of Science), this 5-10 minute educational experience transforms complex environmental concepts into accessible, engaging learning moments. By simulating kelp forest management over 10 in-game years, students learn about biodiversity, climate mitigation, and the interconnected challenges facing our oceans.

**Critically, Kelp Quest goes beyond being just an educational game—it serves as a model for how students can use AI-assisted coding to build their own sustainability education tools.** The game was developed through AI-assisted programming (using Claude Code), demonstrating that students with environmental passion and basic computer literacy can create sophisticated educational software by collaborating with AI, without requiring years of programming expertise. This dual-layer approach democratizes both ocean literacy AND computational literacy, empowering urban schools to deliver cutting-edge sustainability education while simultaneously teaching students to become creators of educational technology for issues they care about.

## Introduction

Ocean ecosystems are facing unprecedented challenges from climate change, pollution, and biodiversity loss. Yet for many students—especially those in urban settings—the ocean remains an abstract concept, disconnected from their daily lives. The Kelp Kits for Kids program bridges this gap by bringing marine science directly into the classroom through interactive digital simulation.

Kelp Quest is more than a game—it's an experiential learning platform that allows students to become ocean managers, making real-time decisions about ecosystem health while learning about carbon cycles, species interactions, and human impacts on marine environments. Grounded in current research from AltaSea at the Port of Los Angeles, this tool translates cutting-edge sustainability practices into age-appropriate gameplay that inspires curiosity, systems thinking, and environmental action.

**Uniquely, Kelp Quest also serves as a proof-of-concept for AI-assisted educational game development.** The game was created through collaboration between a student with environmental passion and AI coding tools—demonstrating that young people can build sophisticated educational software without traditional programming backgrounds. This document not only presents an educational game, but provides educators with a detailed, replicable methodology for empowering students to become creators of sustainability education tools using AI as a collaborative partner. The result is a dual-impact model: students learn about ocean ecosystems while simultaneously gaining the computational literacy and agency to build solutions for environmental challenges they identify in their own communities.

## Background/Context

### The Critical Role of Kelp Forests

Kelp forests are among the most productive ecosystems on Earth, providing:
- **Carbon Sequestration**: Capturing up to 20 times more carbon per acre than terrestrial forests
- **Biodiversity Hotspots**: Supporting over 1,000 species of marine life
- **Coastal Protection**: Buffering shorelines from wave action and erosion
- **Economic Value**: Supporting fisheries, tourism, and emerging blue economy sectors

However, kelp forests worldwide have declined by over 40% in recent decades due to warming oceans, pollution, and disruption of trophic cascades (such as sea otter decline leading to urchin barrens).

### AltaSea's Leadership in Ocean Innovation

Located at the Port of Los Angeles, AltaSea serves as a hub for ocean research, education, and industry. Their work on kelp restoration, blue carbon initiatives, and sustainable aquaculture provides the scientific foundation for Kelp Quest. By partnering with AltaSea, students access real-world data and solutions being implemented today to restore ocean health.

### Urban Education and Access Gaps

Students in urban schools often lack opportunities for meaningful ocean education:
- Limited access to coastal field experiences
- Insufficient STEM resources for complex environmental topics
- Disconnect between climate curriculum and tangible action
- Need for culturally relevant, place-based learning tools

Digital simulations like Kelp Quest overcome these barriers, bringing the ocean into any classroom with internet access.

## Problem/Importance of Problem

### The Climate and Ocean Crisis Requires Urgent Education

Young people today will inherit a planet facing:
- Rising sea temperatures threatening marine ecosystems
- Ocean acidification disrupting food webs
- 8+ million tons of plastic entering oceans annually
- Declining fish populations impacting global food security

**Education is essential for change**, yet traditional environmental curricula often emphasize problems without empowering solutions. Students need tools that:
1. Make abstract concepts (like carbon cycles) concrete and interactive
2. Demonstrate agency—showing how human actions create positive outcomes
3. Build systems thinking skills to understand interconnected environmental challenges
4. Inspire optimism and engagement rather than eco-anxiety

### Why Traditional Approaches Fall Short

- **Textbook learning** lacks emotional engagement and fails to show dynamic ecosystem interactions
- **Documentaries** are passive, not participatory
- **Field trips** are cost-prohibitive and logistically challenging for many urban schools
- **Static simulations** don't capture the urgency and decision-making required in real environmental management

### The Opportunity Gap

Students in under-resourced urban schools have the least access to ocean education yet live in communities most vulnerable to climate impacts (coastal flooding, food insecurity, air quality). Kelp Quest addresses this environmental justice issue by providing an equitable, scalable learning tool.

## Ethical Strategy for Engaging with Community

### Principles Guiding Development

**1. Co-Design with Educators and Students**
- Pilot program at TAS incorporates feedback from K-12 teachers across grade levels
- Student testing sessions inform gameplay balance and accessibility
- Iterative design ensures age-appropriate complexity and cultural relevance

**2. Scientific Accuracy with Accessible Language**
- Game mechanics grounded in peer-reviewed research from AltaSea partners
- Simplification for gameplay does not sacrifice conceptual accuracy
- In-game "Reef Reports" use data literacy skills with real scientific metrics

**3. Empowerment, Not Despair**
- Game design emphasizes agency—players' actions directly improve ocean health
- Even "failure" rounds provide learning opportunities and encourage retry
- Endgame messages are constructive, focusing on learning and growth

**4. Open Access and Equity**
- Browser-based platform requires no special software or high-end devices
- Free and open-source for all schools
- Multilingual support planned for Phase 2 to serve diverse communities
- Designed to work with limited internet bandwidth (lightweight code)

**5. Privacy and Safety**
- No personal data collection from students
- Compliant with COPPA (Children's Online Privacy Protection Act)
- No ads or commercial partnerships that could bias educational content

### Community Engagement Process

- **Phase 1 (Current)**: Beta testing with TAS students and teachers
- **Phase 2**: Expand to 5 partner schools in LAUSD (diverse demographics)
- **Phase 3**: Open-source release with teacher guides and lesson plans
- **Ongoing**: Annual updates incorporating new AltaSea research findings

## Proposed Solution/Design

### Kelp Quest: A Digital Kelp Kit

**Format**: Browser-based game (JavaScript/p5.js) playable on any device
**Duration**: 5-10 minutes per session
**Learning Modality**: Click-and-manage eco-simulation

### Core Learning Objectives

By playing Kelp Quest, students will be able to:

1. **Explain carbon sequestration**: Understand how kelp captures atmospheric CO₂ and why ocean-based solutions matter for climate mitigation
2. **Identify ecosystem interactions**: Recognize predator-prey relationships (otters-urchins-kelp) and trophic cascades
3. **Analyze human impacts**: Connect plastic pollution and ocean warming to ecosystem decline
4. **Practice systems thinking**: Manage multiple variables simultaneously (nutrients, energy, biodiversity, carbon)
5. **Apply decision-making under uncertainty**: Allocate limited resources in response to random events (simulating real environmental management)

### Gameplay Mechanics as Learning Tools

| Game Element | Real-World Concept | Educational Value |
|--------------|-------------------|-------------------|
| Planting kelp | Restoration ecology | Agency in environmental repair |
| Carbon capture meter | Climate mitigation | Quantifying impact |
| Plastic removal clicks | Pollution prevention | Individual action matters |
| Sea otter deployment | Keystone species management | Biodiversity interconnectedness |
| Heat wave events | Climate change impacts | Urgency and adaptation |
| Ocean health score | Ecosystem indicators | Data-driven assessment |

### Progressive Difficulty (5 Rounds)

1. **Round 1 - Calm Waters**: Tutorial—learn planting, watch kelp grow (low stress)
2. **Round 2 - Plastic Drift**: Introduce pollution as immediate, clickable threat
3. **Round 3 - Urchin Invasion**: Add biological complexity with predator management
4. **Round 4 - Heat Wave**: Layer in climate pressure requiring strategic upgrades
5. **Round 5 - Carbon Challenge**: Integrate all systems—culminating test of mastery

### Integration with Classroom Learning

**Pre-Game Activities**:
- Teacher-led discussion of local ocean issues (Port of LA, coastal ecosystems)
- Video introduction from AltaSea scientists explaining kelp research

**During Gameplay**:
- Students work individually or in pairs
- Teacher dashboard shows class-wide carbon capture and ocean health averages

**Post-Game Reflection**:
- Guided debrief using "Reef Report" data
- Discussion prompts: "What happened when you prioritized carbon over biodiversity?" "How did you balance short-term vs. long-term decisions?"
- Extension activities: Calculate real-world kelp carbon capture, research local kelp forests, design solutions for plastic pollution

### Scalability and Replication

**Teacher Support Materials**:
- 30-minute lesson plan aligned to NGSS standards
- Facilitation guide for class discussions
- Assessment rubric connecting gameplay to learning objectives
- Extension activities for different grade levels (K-5, 6-8, 9-12)

**Technical Requirements**:
- Any device with web browser (phones, tablets, Chromebooks, computers)
- Minimal bandwidth needed (~5MB initial load)
- Works offline after first load (cached gameplay)

**Adaptation Potential**:
- Template can be modified for other ecosystems (coral reefs, mangroves)
- Open-source codebase allows customization by educators
- Multilingual interface supports ELL students

## AI-Assisted Development: Empowering Students as Game Creators

### A Paradigm Shift in Computer Science Education

Kelp Quest represents not only an educational game about sustainability—it is itself a demonstration of how artificial intelligence can democratize coding and empower students to become creators, not just consumers, of educational technology. This game was developed through **AI-assisted programming**, using conversational AI tools (Claude Code) to translate conceptual ideas into functional code without requiring years of programming expertise.

**The revolutionary insight**: If one person with an environmental science idea and basic computer literacy can build Kelp Quest by collaborating with AI, then **students can do the same**—creating their own sustainability games tailored to issues they care about.

### How Kelp Quest Was Built: A Replicable Process

This section provides educators with a transparent, step-by-step methodology for how this game was created, enabling them to guide students through similar AI-assisted development projects.

#### Phase 1: Conceptual Design (No Code Required)

**Student Action**: Ideate the game concept through research and discussion

**Process**:
1. **Identify the sustainability issue**: Students research a local or global environmental challenge (e.g., kelp forest decline, plastic pollution, urban heat islands, wetland loss)
2. **Define learning goals**: What should players understand after playing? (e.g., carbon cycles, ecosystem interactions)
3. **Design core gameplay loop**: How will players interact with the system? (click to plant, manage resources, respond to events)
4. **Map real-world concepts to game mechanics**:
   - Real-world phenomenon → Game representation
   - Scientific accuracy → Simplified but truthful mechanics
5. **Write a game design document**: Describe the game in plain language (no code)

**Example from Kelp Quest**:
Students wrote a natural language description covering:
- Game title and genre (click-and-manage eco-sim)
- Five progressive rounds with increasing difficulty
- Core mechanics (plant kelp, remove plastic, deploy otters)
- Win condition (capture 100 tons of carbon in 10 in-game years)
- Visual style (Google Doodle aesthetic)

**Deliverable**: A markdown file (like `CLAUDE.md`) describing the entire game concept

**Time Required**: 2-3 class periods (includes research, brainstorming, peer review)

#### Phase 2: AI-Assisted Code Generation

**Student Action**: Collaborate with AI to translate design into working code

**Process**:
1. **Choose an AI coding assistant**: Claude Code, GitHub Copilot, ChatGPT, or similar
2. **Provide the design document as context**: Upload or paste the game design description
3. **Request initial code scaffold**:
   - "Create a p5.js sketch that implements the basic structure of this game"
   - AI generates starter code with canvas setup, basic game loop, placeholder functions
4. **Iteratively build features through conversation**:
   - "Add the ability to plant kelp by clicking the mouse"
   - "Create a carbon counter that updates when kelp grows"
   - "Implement the plastic drift event from Round 2"
5. **Test frequently in the browser**: Run code after each addition, identify bugs
6. **Debug through AI dialogue**:
   - "The kelp aren't appearing when I click—here's the error message: [paste error]"
   - AI suggests fixes, explains the problem
7. **Refine and polish**: Request visual improvements, sound effects, UI enhancements

**Key Skills Students Practice**:
- **Prompt engineering**: Learning to communicate technical requirements clearly
- **Iterative development**: Building features incrementally
- **Debugging literacy**: Reading error messages, describing problems precisely
- **Code comprehension**: Understanding AI-generated code (even if they couldn't write it from scratch)
- **Creative problem-solving**: Adapting when AI suggestions don't work perfectly

**Example Prompt Sequence**:
```
Student: "Create a p5.js game where players click to plant kelp on the ocean floor"
AI: [Generates basic sketch with setup(), draw(), mousePressed() functions]

Student: "Make each kelp grow taller over time and capture 0.05 tons of carbon per second"
AI: [Adds kelp object class with growth and carbon tracking]

Student: "In Round 2, add plastic bottles that drift from left to right. If they hit kelp, the kelp dies"
AI: [Implements plastic event system with collision detection]

Student: "The collision detection isn't working—plastic passes through kelp. Here's my code: [paste]"
AI: [Identifies issue with hitbox calculation, provides fix]
```

**Deliverable**: A working game prototype (HTML/JavaScript files)

**Time Required**: 4-6 class periods (includes testing, debugging, revision)

#### Phase 3: Scientific Validation and Refinement

**Student Action**: Ensure game mechanics accurately represent real science

**Process**:
1. **Consult domain experts**: Share prototype with scientists (AltaSea researchers, local environmental organizations)
2. **Fact-check mechanics**: Do the carbon capture rates make sense? Are ecosystem interactions accurate?
3. **Adjust game balance**: Work with AI to modify values based on feedback
   - "Update kelp growth rate to reflect that 1 hectare captures ~20 tons CO₂/year"
   - "Add a temperature threshold where kelp growth slows by 40% during heat waves"
4. **Incorporate authentic data**: Use real numbers from research studies
5. **Add educational context**: Create in-game "info" buttons linking to sources

**Deliverable**: Scientifically validated game with citations

**Time Required**: 2-3 class periods (includes research, consultation, revision)

#### Phase 4: User Testing and Iteration

**Student Action**: Playtest with peers and gather feedback

**Process**:
1. **Internal testing**: Students swap games and playtest each other's work
2. **Collect structured feedback**: Use rubrics assessing fun, clarity, educational value
3. **Identify pain points**: Where do players get confused? What feels unbalanced?
4. **Revise with AI assistance**:
   - "Players say the game is too hard—reduce plastic spawn rate by 30%"
   - "Add a tutorial screen explaining the controls before Round 1"
5. **Polish presentation**: Improve visuals, add sound effects, refine UI

**Deliverable**: Refined, playtested game ready for classroom use

**Time Required**: 2-3 class periods (includes testing, feedback, revision)

### Complete Development Timeline

**Total Project Duration**: 10-15 class periods (approximately 3-4 weeks in a typical schedule)

| Phase | Student Role | AI Role | Duration |
|-------|-------------|---------|----------|
| Conceptual Design | Research issue, design gameplay, write game doc | Not yet involved | 2-3 periods |
| Code Generation | Provide prompts, test features, debug | Generate code, explain concepts, fix bugs | 4-6 periods |
| Scientific Validation | Consult experts, verify accuracy | Adjust mechanics based on feedback | 2-3 periods |
| User Testing | Playtest, gather feedback, refine | Implement requested changes | 2-3 periods |

### Pedagogical Benefits of AI-Assisted Game Development

**1. Democratizes Coding**
- Students without prior programming experience can create functional software
- Focus shifts from syntax memorization to computational thinking and design
- Removes barrier that prevents many students (especially from underrepresented groups) from seeing themselves as "programmers"

**2. Authentic STEM Integration**
- Science (kelp ecology, carbon cycles)
- Technology (coding, AI interaction)
- Engineering (iterative design, debugging)
- Math (resource management, growth rates, optimization)

**3. Develops 21st Century Skills**
- **AI Literacy**: Understanding capabilities and limitations of AI tools
- **Prompt Engineering**: Communicating technical requirements clearly and precisely
- **Critical Evaluation**: Assessing AI-generated code for correctness and quality
- **Collaborative Problem-Solving**: Treating AI as a coding partner, not magic solution

**4. Empowers Student Voice**
- Students create games about issues *they* care about (food deserts, air quality, local wildlife)
- Shifts power dynamic—students become educational content creators
- Builds agency: "I can build tools to teach others about problems I want to solve"

**5. Project-Based Learning at Scale**
- Coding projects traditionally require 1:1 teacher support due to technical complexity
- AI assistants provide personalized debugging help, freeing teachers to focus on conceptual guidance
- Enables ambitious projects that would be infeasible with traditional teaching constraints

**6. Metacognitive Development**
- Students must *understand* their game concept deeply to explain it to AI
- Debugging requires analyzing what *should* happen vs. what *is* happening
- Reflection on AI's suggestions builds critical thinking: "Does this code do what I intended?"

### Implementation Guide for Educators

#### Classroom Structure

**Week 1: Research and Design**
- Students form teams (2-3 students per team)
- Research sustainability topics (provide curated resources from AltaSea, NOAA, local environmental groups)
- Brainstorm game mechanics that teach key concepts
- Write game design document using provided template

**Week 2-3: AI-Assisted Development**
- Introduce AI coding tool (ensure school/district approval for student use)
- Model effective prompting through whole-class demonstration
- Students work in teams, alternating who "talks" to AI
- Teacher circulates to guide conceptual understanding, not code syntax
- Daily stand-up: Each team shares one success and one challenge

**Week 4: Testing and Presentation**
- Peer playtesting with feedback protocols
- Revisions based on feedback
- Final presentations: Demo game + explain design decisions and scientific accuracy
- Reflection: Write about the AI collaboration process

#### Teacher Preparation and Support

**Technical Requirements**:
- Device per student team with internet access
- Free AI coding tool account (most offer educational tiers)
- Web browser for testing p5.js games
- Optional: GitHub accounts for version control and sharing

**Teacher Training** (provided by Kelp Kits for Kids initiative):
- 2-hour workshop on AI-assisted coding pedagogy
- Hands-on experience using AI to build a simple game
- Facilitation strategies for guiding student-AI collaboration
- Assessment rubrics balancing technical achievement with conceptual understanding

**Support Materials**:
- Game design document template
- Prompt library with examples ("How to ask AI to...")
- Debugging guide for common errors
- Sample games created by other students
- Connection to teacher community of practice

#### Assessment Framework

**Formative Assessment** (During Development):
- Game design document completeness and scientific accuracy
- Quality of AI prompts (clarity, specificity, iteration)
- Debugging process documentation (how did you solve problems?)
- Peer feedback participation

**Summative Assessment** (Final Product):
- **Functionality** (30%): Does the game work? Are mechanics implemented as designed?
- **Scientific Accuracy** (25%): Do game mechanics accurately represent real-world concepts? Are sources cited?
- **Educational Value** (25%): Would a player learn the intended concepts? Is information clear?
- **Design Quality** (20%): Is the game engaging? Are visuals/UI polished? Is it accessible?

**Reflection Component**: Students write 1-2 pages analyzing:
- How did AI help you accomplish things you couldn't do alone?
- What did you learn about coding/AI/your sustainability topic?
- If you continued developing this game, what would you add next?

### Extension: Student-Created Kelp Kits

The ultimate goal is for students to create their own "Kelp Kit" style games addressing sustainability issues they're passionate about:

**Student-Generated Game Topics** (from pilot testing):
- **Urban Heat Island Quest**: Plant trees to cool neighborhoods, manage water resources
- **Wetland Warriors**: Restore marshes, balance development with conservation
- **Compost Commander**: Reduce school food waste, create healthy soil
- **Bee Keeper**: Manage pollinator gardens, respond to pesticide threats
- **Watershed Watch**: Prevent stormwater pollution from reaching local creeks

Each student game becomes a teaching resource for other classes, creating a **student-driven library of sustainability education tools**. The AltaSea partnership can provide scientific review for student games, connecting young developers with professional researchers.

### Addressing Ethical Considerations in AI-Assisted Learning

**Transparency**:
- Students clearly document which parts of code were AI-generated vs. student-modified
- Assignments require explanation of *how* code works, not just that it works
- Discuss AI limitations and potential for errors

**Academic Integrity**:
- Frame AI as a "coding tutor," similar to asking a teacher for help
- Focus assessment on understanding (can you explain this code?) not production (did you write it?)
- Require design work and conceptual planning before any coding begins

**Digital Equity**:
- Provide school devices and AI tool access for all students
- Ensure offline alternatives for students with limited home internet
- Offer multiple formats for submitting projects (video demo if hosting is unavailable)

**Workforce Preparation**:
- Acknowledge that AI coding tools are standard in professional software development
- Position students as learning "real-world" development practices
- Emphasize that AI augments but doesn't replace human creativity and critical thinking

## Societal Readiness Analysis

### Educational Landscape

**FAVORABLE CONDITIONS**:
- **NGSS Alignment**: Next Generation Science Standards emphasize systems thinking and climate education—Kelp Quest directly supports MS-LS2 (Ecosystems) and MS-ESS3 (Human Impacts)
- **Digital Literacy Push**: Post-pandemic comfort with online learning tools in K-12
- **Climate Curriculum Mandates**: States like California requiring climate education creates demand for engaging resources
- **Blue Economy Growth**: Increasing recognition of ocean industries (aquaculture, offshore wind) makes ocean literacy economically relevant

**POTENTIAL BARRIERS**:
- **Teacher Training Needs**: Educators may lack background in marine science to facilitate deep discussions
  - *Mitigation*: Professional development workshops led by AltaSea educators
- **Screen Time Concerns**: Some parents/schools limit digital tools
  - *Mitigation*: Short gameplay sessions (5-10 min), position as educational tool, provide non-digital extension activities
- **Equity in Device Access**: Not all students have personal devices
  - *Mitigation*: Design for shared classroom devices, partner with schools providing Chromebooks

### Technical Feasibility

- **Proven Platform**: p5.js used successfully in thousands of educational games
- **Low Development Cost**: Open-source tools, volunteer developer community
- **Maintenance**: Minimal hosting costs (static site), community-driven updates

### Stakeholder Support

**Confirmed Partners**:
- AltaSea (scientific advisors, content review)
- TAS (pilot school, teacher feedback)

**Potential Expansion Partners**:
- LAUSD STEM curriculum team
- California Coastal Commission education programs
- National Marine Sanctuary Foundation
- Local environmental nonprofits (Heal the Bay, Ocean Conservancy)

### Cultural Relevance

Los Angeles students see the Port daily—Kelp Quest connects their urban environment to ocean health. Future versions can incorporate local stories (Gabrielino-Tongva indigenous kelp use, local fishing communities, youth activists like Port of LA environmental justice advocates).

## Social Impact Statement

### Intended Outcomes

**For Students**:
- Develop ocean literacy and climate science understanding
- Build confidence in environmental problem-solving
- See themselves as capable of creating positive change
- Gain transferable skills: systems thinking, data interpretation, resource management
- **Computational empowerment**: Experience creating software, demystifying coding as an accessible skill
- **AI literacy**: Understand how to effectively collaborate with AI tools as creative partners
- **Digital agency**: Transform from passive technology consumers to active creators and problem-solvers

**For Teachers**:
- Access high-quality, standards-aligned STEM resource
- Engage students through interactive, student-centered pedagogy
- Connect classroom learning to real-world research and careers
- Foster interdisciplinary connections (science, math, social studies, ethics, **computer science**)
- **AI pedagogy training**: Learn to facilitate student use of AI coding tools effectively and ethically
- **Scalable project-based learning**: Enable ambitious coding projects without requiring 1:1 technical support
- **Professional development**: Gain skills in AI-assisted education applicable across subjects

**For Schools and Districts**:
- Strengthen climate education without major budget investment
- Demonstrate innovation in sustainability education
- Build partnerships with research institutions (AltaSea)
- Serve as model for urban schools nationwide

**For the Broader Environmental Movement**:
- Cultivate next generation of ocean advocates and blue economy workers
- Normalize nature-based climate solutions in public discourse
- Shift narrative from eco-anxiety to empowered action
- Create replicable model for game-based environmental education

### Measuring Impact

**Short-Term (Year 1)**:
- 500+ students complete Kelp Quest at TAS and partner schools
- 80%+ teacher satisfaction with integration into curriculum
- Pre/post knowledge assessment shows 40%+ improvement in kelp ecology understanding
- **AI-Assisted Development Pilot**: 3-5 student teams complete their own sustainability games using the documented methodology
- Student surveys show increased confidence in coding abilities and AI literacy

**Medium-Term (Years 2-3)**:
- 5,000+ students across 25 schools (LAUSD and beyond) play Kelp Quest
- **Student Creator Pipeline**: 100+ students build their own sustainability games using AI assistance
- Student-created games used in peer teaching and younger grade classrooms
- Student projects inspired by gameplay (school kelp gardens, plastic reduction campaigns)
- Teacher professional learning community sharing best practices
- Portfolio of 20+ student-created sustainability games available in open-source library

**Long-Term (Years 4-5+)**:
- 50,000+ students nationally play Kelp Quest or student-created variants
- **1,000+ student developers** have built their own educational games on environmental topics
- Student-created game library becomes go-to resource for sustainability education nationwide
- Documented influence on student career interests (marine science, environmental engineering, **game design, software development, AI/tech fields**)
- Measurable behavior change (participation in beach cleanups, reduced plastic use)
- Adaptation by other educators for different ecosystems and regions
- **Alumni stories**: Students who built games in middle school pursue STEM/environmental careers in high school and college

### Equity and Justice Considerations

This project explicitly centers environmental justice:
- **Access**: Free, low-tech requirements ensure Title I schools can participate
- **Representation**: Game visuals and future content will reflect diverse communities
- **Local Relevance**: Pilots in urban schools most impacted by climate change
- **Career Pathways**: Connects students to growing blue economy jobs in their region

By demystifying marine science and showing students their agency, Kelp Quest counters the narrative that environmentalism is only for privileged communities—urban youth become ocean stewards.

## Conclusion

The Kelp Kits for Kids initiative, through the Kelp Quest game, represents a new paradigm in sustainability education: accessible, engaging, scientifically rigorous, action-oriented, and **student-empowered through AI collaboration**. By transforming AltaSea's cutting-edge research into playable learning experiences, we empower students to understand one of our planet's most powerful climate solutions—kelp forest restoration. More radically, by documenting the AI-assisted development process, we empower students to become creators of sustainability education tools themselves.

In just 5-10 minutes of gameplay, students grasp concepts that traditionally require semesters of study: carbon cycles, trophic cascades, ecosystem resilience, and the urgency of climate action. More importantly, they experience their own capacity to make a difference. Every kelp they plant, every piece of plastic they remove, every urchin they manage with sea otters translates into measurable ocean health—a powerful metaphor for real-world environmental stewardship.

**The meta-lesson is equally powerful**: This game was built by someone passionate about ocean health collaborating with AI, not by a professional game developer. When students learn this, they realize: *"I could build a game about air quality in my neighborhood. I could create a simulation about food waste in our cafeteria. I could design an educational tool about any environmental issue I care about."* This shift—from consumer to creator, from student to educator—is transformative.

As we pilot this program at TAS and prepare for broader implementation, we are pursuing a dual mission:
1. **Teaching WITH the game**: Using Kelp Quest to build ocean literacy and systems thinking
2. **Teaching THROUGH the game's creation process**: Using the AI-assisted development methodology to democratize coding and empower student voice

We are not just teaching about kelp—we are cultivating a generation of systems thinkers who see themselves as part of nature, not separate from it. We are building ocean literacy in communities that have been excluded from marine science. We are proving that urban schools can be leaders in sustainability education. **And we are demonstrating that every student can be an educational technology creator, using AI as a collaborative partner to translate their environmental passion into tools that teach others.**

The replicable model of Kelp Quest demonstrates that innovative educational technology need not be expensive, complex, or reserved for professional developers. With open-source tools, AI coding assistants, community partnerships, and commitment to equity, we can empower students to build a library of sustainability games addressing issues they care about—creating a student-driven movement of environmental education from the ground up.

The ocean's health depends on human decisions. Through Kelp Kits for Kids, we ensure the next generation has the knowledge, skills, and inspiration to make those decisions wisely—and the computational literacy to build tools that amplify their impact. The future of our blue planet is being shaped in classrooms today, by students who are learning not just to understand environmental challenges, but to create solutions and teach others. Let's make sure every student has that opportunity.

---

**For More Information**:
- AltaSea at the Port of Los Angeles: [altasea.org](https://altasea.org)
- Project GitHub Repository: [Link to open-source code]
- Contact: [Your project team email]

**Acknowledgments**:
This project is made possible through collaboration between AltaSea, TAS, and dedicated educators committed to empowering the next generation of ocean stewards.
