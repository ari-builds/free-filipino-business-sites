# FANHS Oregon Chapter — Photo Credits & Sources

## Current Status
All images are currently **placeholder SVGs** generated for development. These must be replaced with real photos before deployment.

## Required Real Photos (Minimum: Hero + 4 section images per page)

### Home Page (index.html)
| Image | Suggested Source | Description |
|-------|------------------|-------------|
| `hero.jpg` | FANHS Oregon Facebook / Oregon Historical Society archives | Community gathering at OHS, wide shot |
| `oral-history.jpg` | FANHS Oregon event photos | Elder sharing stories during oral history recording |
| `exhibit.jpg` | "Manongs of the Pacific Northwest" exhibit photos | Exhibit display with historical photographs |
| `school-partnership.jpg` | School visit photos | Students engaged in Filipino American history presentation |
| `community-gathering.jpg` | Annual chapter gathering photos | Members at potluck/community event |

### Events Page (events.html)
| Image | Suggested Source | Description |
|-------|------------------|-------------|
| `events-hero.jpg` | FANHS Oregon event photos | Event at Oregon Historical Society |
| `event-monthly.jpg` | Monthly meeting photos | Chapter meeting at community center |
| `event-workshop.jpg` | Workshop photos | Oral history workshop participants |
| `event-lecture.jpg` | Lecture event photos | Guest historian presenting |
| `event-school.jpg` | School partnership photos | Classroom visit / student showcase |
| `gallery-1.jpg` | Exhibit opening photos | "Manongs of the Pacific Northwest" opening |
| `gallery-2.jpg` | Oral history day photos | Community elders recording session |
| `gallery-3.jpg` | Student showcase photos | Filipino American History Month event |
| `gallery-4.jpg` | Annual gathering photos | Chapter potluck/community meal |

### About Page (about.html)
| Image | Suggested Source | Description |
|-------|------------------|-------------|
| `about-hero.jpg` | FANHS Oregon archives | Founding members at OHS (1990) |
| `founding-members.jpg` | Historical archives | Original chapter founders |
| `board-1.jpg` | Maria Santos provided photo | Chapter President headshot |
| `board-2.jpg` | Dr. Carlos Reyes provided photo | Vice President headshot |
| `board-3.jpg` | Linda Cruz provided photo | Secretary headshot |
| `board-4.jpg` | James Tan provided photo | Treasurer headshot |

### Visit Page (visit.html)
| Image | Suggested Source | Description |
|-------|------------------|-------------|
| `visit-hero.jpg` | Portland tourism / Google Maps | Portland skyline with Mount Hood |
| `venue-ohs.jpg` | Oregon Historical Society website | OHS building exterior |
| `venue-multco.jpg` | Multnomah County Library website | Central library building |
| `venue-psu.jpg` | Portland State University website | Campus landmark |
| `venue-community.jpg` | Beaverton Community Center website | Community center exterior |

### Membership Page (membership.html)
| Image | Suggested Source | Description |
|-------|------------------|-------------|
| `membership-hero.jpg` | Annual gathering photos | Members at chapter event |

---

## Photo Sourcing Checklist

### Primary Sources (Preferred - Real Org Photos)
- [ ] FANHS Oregon Facebook page: `facebook.com/fanhsoregon`
- [ ] FANHS Oregon website (if exists): `oregonfanhs.org`
- [ ] Oregon Historical Society digital collections
- [ ] Chapter members' personal archives
- [ ] Google Maps / Google Street View for venue exteriors
- [ ] Yelp / Google Reviews for venue photos

### Fallback: Free-License Stock (Pexels/Unsplash)
If primary sources unavailable, use these search terms:

| Image Type | Pexels Search | Unsplash Search | Credit Format |
|------------|---------------|-----------------|---------------|
| Portland community | "Portland Oregon community event" | "Portland community gathering" | Photo by [Name] on Pexels |
| Historical society | "museum exhibit historical" | "historical society building" | Photo by [Name] on Unsplash |
| Oral history | "interview recording elder" | "oral history interview" | Photo by [Name] on Pexels |
| Students learning | "classroom students presentation" | "students learning history" | Photo by [Name] on Unsplash |
| Community meal | "community potluck dinner" | "filipino community gathering" | Photo by [Name] on Pexels |
| Portland skyline | "Portland Oregon skyline Mount Hood" | "Portland Oregon cityscape" | Photo by [Name] on Unsplash |
| Library exterior | "public library building" | "library architecture" | Photo by [Name] on Unsplash |
| University campus | "university campus building" | "college campus" | Photo by [Name] on Pexels |
| Community center | "community center building" | "community center" | Photo by [Name] on Unsplash |
| Group portrait | "diverse group portrait" | "team group photo" | Photo by [Name] on Pexels |

---

## Image Technical Requirements

- **Format**: WebP (preferred) or JPEG
- **Hero images**: 1800px wide minimum, quality 80
- **Section images**: 800px wide minimum, quality 80
- **Card/thumbs**: 400px wide minimum, quality 80
- **Headshots**: 300x300px minimum, square crop OK for headshots only
- **Never crop or stretch people** — use object-fit: cover with appropriate aspect ratios
- **Alt text**: Descriptive, includes org name and context
- **Touch up**: Sharpen, exposure correction, color balance as needed

---

## Credit Template

For each stock photo used, add to this file:

```
### [Image filename]
**Source**: [Pexels/Unsplash]
**Photographer**: [Name]
**URL**: [Direct photo URL]
**License**: [Pexels License / Unsplash License]
**Search terms used**: [Terms]
**Date downloaded**: [YYYY-MM-DD]
```

---

## Replacement Workflow

1. Source real photos from primary sources
2. If unavailable, download from Pexels/Unsplash using search terms above
3. Process images: resize, sharpen, exposure adjust, export WebP + JPEG fallback
4. Replace placeholder SVGs with real images (keep same filenames)
5. Update this file with actual credits
6. Test all pages for visual quality and loading performance