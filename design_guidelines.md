# Design Guidelines: Lakshana Sampath Portfolio

## Design Approach
**Reference-Based Approach**: Apple's minimal aesthetic combined with modern glassmorphism trends, inspired by contemporary portfolio designs with data visualization (like Linear's analytics, Stripe's dashboards).

## Core Visual Identity

### Color Palette
- Primary: Pastel lilac (#E8D5F2, #D4B5E8)
- Secondary: Soft purple (#B388D6, #9B6FCC)
- Accent: Vibrant purple (#8B5FBF)
- Neutrals: White (#FFFFFF), Light gray (#F8F9FA), Subtle gray (#E9ECEF)
- Text: Charcoal (#2D3748) for body, Purple-black (#4A3856) for headings

### Typography
- **Headings**: Inter or SF Pro Display
  - H1 (Hero): 56px/64px, weight 700
  - H2 (Sections): 40px/48px, weight 600
  - H3 (Cards): 24px/32px, weight 600
- **Body**: Inter or SF Pro Text
  - Large: 18px/28px, weight 400
  - Regular: 16px/24px, weight 400
  - Small: 14px/20px, weight 400

### Spacing System
Use Tailwind units: 2, 4, 6, 8, 12, 16, 24, 32
- Component padding: p-8 to p-12
- Section spacing: py-20 to py-32
- Card gaps: gap-6 to gap-8

## Glassmorphism System

### Glass Cards (Universal Component)
- Background: `rgba(255, 255, 255, 0.7)` with backdrop blur (20px)
- Border: 1px solid `rgba(232, 213, 242, 0.3)`
- Border radius: 24px to 30px
- Shadow: Soft multi-layer shadow (0 8px 32px rgba(179, 136, 214, 0.15))
- Hover state: Lift effect (translateY -8px) + enhanced glow shadow

### Glow Effects
- Soft purple glow on interactive elements: `0 0 20px rgba(179, 136, 214, 0.4)`
- Intensify on hover: `0 0 30px rgba(139, 95, 191, 0.6)`

## Section-Specific Guidelines

### Hero Section
- Full viewport height (100vh)
- Gradient background: Diagonal gradient from pastel lilac (#F5EDFA) to soft purple (#E8D5F2)
- Center-aligned content with generous vertical spacing
- Tagline: "Blending clarity, craft, and clean flow into every build." in H2 with lighter weight
- Two CTA buttons side-by-side:
  - Primary: "View Resume" (solid purple fill, white text)
  - Secondary: "Explore Projects" (glass style, purple text with border)
- Subtle fade-in animation (0.8s ease) + gentle float animation (2s infinite)
- **No hero image** - pure gradient background with floating decorative elements (optional abstract purple shapes)

### About Me Section
- Glass card centered with max-width 800px
- Left: Circular profile image placeholder (200px diameter) with soft glowing lilac border (3px solid with glow)
- Right: Bio text with comfortable line-height
- Two-column layout on desktop, stacked on mobile

### Skills Section
- Pill-shaped skill tags in responsive grid (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- Each pill: Glass background, rounded-full, px-6 py-3
- Categorized groups with subtle spacing separation
- Hover: Slight scale (1.05) + purple glow
- Staggered fade-in animation on scroll

### Projects Section
- Card grid: 1 column mobile, 2 columns tablet, 3 columns desktop
- Each ProjectCard:
  - Glass container with 24px border-radius
  - Placeholder image area (16:9 aspect ratio) with gradient overlay
  - Title, description, tech stack pills
  - GitHub icon link + "View Project" button at bottom
  - Hover: Lift effect + enhanced shadow

### Performance Analytics Dashboard (NEW MAJOR SECTION)
- Full-width section with dark glass background overlay
- 2-column responsive grid for charts
- **Chart Components**:
  
  1. **LeetCode Problem Distribution**: Donut/Pie chart
     - Three segments: Easy (green-purple), Medium (lilac), Hard (deep purple)
     - Glass card container with title "Problem Categories"
  
  2. **Rating Progression**: Dual-line chart
     - LeetCode (purple gradient line) + CodeChef (lilac gradient line)
     - Area fill with gradient opacity
     - Tooltip on hover showing exact rating
  
  3. **GitHub Contributions Heatmap**: 
     - Weekly grid blocks with purple intensity scale
     - Hover shows contribution count
     - Pastel purple color gradient (light to dark)
  
  4. **Total Problems Counter**: 
     - Large circular progress ring (1100+)
     - Animated count-up effect on scroll into view
     - Center text: "1100+ Problems Solved"
  
  5. **Platform Comparison**: Horizontal bar chart
     - 5 bars for platforms with activity counts
     - Purple gradient fills
     - Platform icons on left
  
  6. **Badges Showcase**: 
     - Three badge cards (Gold, Silver, Bronze)
     - Icon + label in glass containers
     - Subtle glow effect matching badge color
  
  7. **Contest Participation**: Radial/donut chart
     - Show frequency with purple segments
     - Center stat: Total contests

- All charts use Recharts library with custom styling
- Consistent purple-lilac color scheme across all visualizations
- Tooltips with glassmorphic background
- Smooth transitions and hover effects

### CP Stats Section
- Grid of platform stat cards (2 columns on mobile, 3-4 on desktop)
- Each card: Icon, platform name, rating/rank, profile link
- Badges displayed as smaller cards below main stats
- Hover glow animation specific to each platform's brand color (subtle purple tint)

### Achievements Section
- Vertical timeline with glass nodes
- Left: Date/context, Right: Achievement details
- Purple connector line between nodes
- Each achievement in glass card with icon

### Contact Section
- Two-column layout: Form (left) + Static info (right)
- Form inputs with glass styling:
  - Focus state: Purple border glow
  - Soft purple shadow underneath
  - Rounded corners (12px)
- Submit button: Full-width, solid purple with hover lift
- Static info with social icons linked

### Navbar
- Fixed top position with glassmorphic background
- Backdrop blur for scroll-over content
- Logo/name on left, navigation links center/right
- Smooth scroll behavior to sections
- Active link indicator (purple underline)

### Footer
- Minimal centered design
- Single line: "Designed with 💜 by Lakshana"
- Subtle top border (1px solid lilac)
- Padding: py-12

## Animations & Interactions

### Global Animations
- **Fade-in on scroll**: Intersection Observer triggers for section reveals
- **Slide-up**: Elements translate from 20px below with opacity 0 to 1
- **Stagger delays**: Child elements animate sequentially (0.1s delay each)

### Interactive States
- **Buttons**: Scale(1.05) + brightness increase on hover, scale(0.98) on active
- **Cards**: Lift (translateY -8px) + enhanced shadow on hover
- **Links**: Purple color shift + underline animation
- **Charts**: Tooltip fade-in, segment highlight on hover

### Performance Considerations
- Minimize animations: Use sparingly for impact
- CSS transforms for smooth 60fps animations
- Lazy load charts and heavy components

## Responsive Breakpoints
- Mobile: < 768px (single column layouts)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3-4 columns where appropriate)

## Images

### Profile Image
- Circular professional headshot for About section
- Location: About Me card, left side
- Size: 200px diameter
- Style: Soft lilac border (3px) with subtle glow effect

### Project Placeholders
- 16:9 aspect ratio placeholder images for project cards
- Overlay gradient (purple-to-transparent) for text readability
- Will be replaced with actual project screenshots

### Decorative Elements
- Abstract geometric shapes in hero background (floating circles/blobs in pastel purple)
- Optional: Subtle pattern texture in section backgrounds

**No large hero image** - design relies on gradient backgrounds and glassmorphism for visual impact.