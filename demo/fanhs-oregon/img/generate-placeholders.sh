#!/bin/bash
# Generate placeholder SVGs for FANHS Oregon site

create_svg() {
  local filename="$1"
  local title="$2"
  local subtitle="$3"
  local width="${4:-800}"
  local height="${5:-600}"
  local bg="${6:-#f2ebe3}"
  local fg="${7:-#1b2a4a}"
  
  cat > "/home/runner/work/netclicks-runner/netclicks-runner/j/work/filipino10b/free-filipino-business-sites/demo/fanhs-oregon/img/${filename}.svg" << EOF
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="${bg}"/>
  <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui" font-size="32" fill="${fg}" opacity="0.4">${title}</text>
  <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui" font-size="18" fill="${fg}" opacity="0.3">${subtitle}</text>
</svg>
EOF
}

# Hero images (wider)
create_svg "hero" "FANHS Oregon" "Hero - Community gathering at Oregon Historical Society" 1800 1200 "#1b2a4a" "#c8a951"
create_svg "events-hero" "Events" "FANHS Oregon event at Oregon Historical Society" 1800 900 "#1b2a4a" "#c8a951"
create_svg "about-hero" "About FANHS Oregon" "Founding members at Oregon Historical Society" 1800 900 "#1b2a4a" "#c8a951"
create_svg "visit-hero" "Visit Us" "Portland cityscape with Mount Hood" 1800 900 "#1b2a4a" "#c8a951"
create_svg "membership-hero" "Join Us" "FANHS Oregon members at annual gathering" 1800 900 "#1b2a4a" "#c8a951"

# Timeline images
create_svg "oral-history" "Oral History" "Elder sharing stories during recording session" 800 600 "#f2ebe3" "#1b2a4a"
create_svg "exhibit" "Exhibit" "Community exhibit display with historical photographs" 800 600 "#f2ebe3" "#1b2a4a"
create_svg "school-partnership" "School Partnership" "Students engaged in Filipino American history presentation" 800 600 "#f2ebe3" "#1b2a4a"
create_svg "community-gathering" "Community Gathering" "FANHS Oregon members at community event" 600 800 "#f2ebe3" "#1b2a4a"

# Event cards
create_svg "event-monthly" "Monthly Meeting" "Chapter meeting at community center" 400 280 "#f2ebe3" "#1b2a4a"
create_svg "event-workshop" "Oral History Workshop" "Participants recording family stories" 400 280 "#f2ebe3" "#1b2a4a"
create_svg "event-lecture" "Guest Lecture" "Historian presenting on Filipino American history" 400 280 "#f2ebe3" "#1b2a4a"
create_svg "event-school" "School Partnership" "Students presenting history projects" 400 280 "#f2ebe3" "#1b2a4a"

# Gallery
create_svg "gallery-1" "Gallery 1" "Exhibit opening: Manongs of the Pacific Northwest" 500 400 "#f2ebe3" "#1b2a4a"
create_svg "gallery-2" "Gallery 2" "Oral history day with community elders" 500 400 "#f2ebe3" "#1b2a4a"
create_svg "gallery-3" "Gallery 3" "Student showcase at Filipino American History Month" 500 400 "#f2ebe3" "#1b2a4a"
create_svg "gallery-4" "Gallery 4" "Annual chapter gathering and potluck" 500 400 "#f2ebe3" "#1b2a4a"

# About page
create_svg "founding-members" "Founding Members" "FANHS Oregon founders at Oregon Historical Society 1990" 600 800 "#f2ebe3" "#1b2a4a"
create_svg "board-1" "Maria Santos" "Chapter President" 300 300 "#f2ebe3" "#1b2a4a"
create_svg "board-2" "Dr. Carlos Reyes" "Vice President" 300 300 "#f2ebe3" "#1b2a4a"
create_svg "board-3" "Linda Cruz" "Secretary" 300 300 "#f2ebe3" "#1b2a4a"
create_svg "board-4" "James Tan" "Treasurer" 300 300 "#f2ebe3" "#1b2a4a"

# Visit page venues
create_svg "venue-ohs" "Oregon Historical Society" "Building exterior" 400 280 "#f2ebe3" "#1b2a4a"
create_svg "venue-multco" "Multnomah County Library" "Central branch" 400 280 "#f2ebe3" "#1b2a4a"
create_svg "venue-psu" "Portland State University" "Campus" 400 280 "#f2ebe3" "#1b2a4a"
create_svg "venue-community" "Beaverton Community Center" "Westside venue" 400 280 "#f2ebe3" "#1b2a4a"

echo "All placeholders created"
