# Sports Assessment App Design Guidelines

## Design Approach
**Reference-Based Approach**: Netflix-inspired interface
- Draw from Netflix's dark theme, grid layouts, and content discovery patterns
- Adapt their visual hierarchy and interaction models for sports content
- Maintain Netflix's signature red accent while incorporating sports-themed elements

## Core Design Elements

### A. Color Palette
**Dark Mode Primary** (Netflix-inspired):
- Background: 0 0% 8% (deep charcoal)
- Surface: 0 0% 12% (elevated surfaces)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 0 0% 70% (muted gray)

**Brand Colors**:
- Primary: 0 79% 63% (Netflix red for CTAs and highlights)
- Success: 142 76% 47% (green for completed assessments)
- Warning: 38 92% 50% (amber for in-progress items)

**Light Mode** (optional secondary):
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text adjustments maintaining contrast ratios

### B. Typography
**Primary Font**: Inter (Google Fonts)
- Headers: 700 weight, various sizes (text-4xl to text-lg)
- Body: 400 weight, text-base
- UI Elements: 500 weight, text-sm

**Secondary Font**: Roboto (Google Fonts)
- Data/metrics display
- Assessment questions

### C. Layout System
**Tailwind Spacing Units**: 2, 4, 8, 12, 16
- Consistent spacing: p-4, m-8, gap-4
- Component padding: p-6, p-8
- Section margins: mb-12, mt-16

### D. Component Library

**Navigation**:
- Fixed dark header with logo and user profile
- Role-based navigation items (athlete/parent/coach views)
- Search functionality for sports/assessments

**Content Cards**:
- Sport selection cards with hover effects
- Assessment progress cards with completion indicators
- Practice plan cards with difficulty levels
- Netflix-style thumbnails with overlay information

**Forms**:
- Dark-themed form inputs with subtle borders
- Multi-step assessment wizard with progress indicators
- Role selection during registration

**Data Displays**:
- Progress bars for assessment completion
- Skill level indicators (beginner/intermediate/advanced)
- Practice plan timelines and schedules

**Overlays**:
- Modal dialogs for assessment details
- Practice plan previews
- User profile management

### E. Netflix-Style Patterns

**Hero Section**:
- Large hero image showcasing featured sport
- Gradient overlay (0 0% 8% to transparent)
- Main CTA with variant="outline" buttons on blurred backgrounds

**Content Rows**:
- Horizontal scrolling sport categories
- "Continue Assessment" and "Recommended for You" sections
- Grid layouts for practice plans

**Interaction States**:
- Smooth hover animations on cards
- Loading skeletons matching Netflix patterns
- Subtle scale transforms on interactive elements

## Role-Based UI Variations

**Athlete View**:
- Personal dashboard with assessment history
- Individual practice plan tracking
- Skill progression visualization

**Parent View**:
- Multiple athlete management
- Progress overview for children
- Communication features with coaches

**Coach View**:
- Team assessment overview
- Bulk practice plan assignments
- Athlete performance analytics

## Key Visual Elements
- Sport-specific iconography from Heroicons
- Minimal use of animations (subtle fades and scales only)
- High contrast for accessibility
- Consistent dark theme across all components including forms
- Strategic use of Netflix red for primary actions and highlights

This design maintains Netflix's sophisticated content discovery experience while adapting it for sports assessment and training, ensuring familiarity and usability across all user roles.