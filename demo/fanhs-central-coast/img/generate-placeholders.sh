#!/bin/bash
create_svg() {
  local filename="$1" title="$2" subtitle="$3" width="${4:-800}" height="${5:-600}" bg="${6:-#ecf2ef}" fg="${7:-#14453d}"
  cat > "/home/runner/work/netclicks-runner/netclicks-runner/j/work/filipino10b/free-filipino-business-sites/demo/fanhs-central-coast/img/${filename}.svg" << EOF
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="${bg}"/>
  <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui" font-size="32" fill="${fg}" opacity="0.4">${title}</text>
  <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui" font-size="18" fill="${fg}" opacity="0.3">${subtitle}</text>
</svg>
EOF
}

create_svg "hero" "FANHS Central Coast" "Hero - Central Coast coastline" 1800 1200 "#14453d" "#e8a13d"
create_svg "events-hero" "Events" "Event at San Luis Obispo Library" 1800 900 "#14453d" "#e8a13d"
create_svg "about-hero" "About" "Founding members" 1800 900 "#14453d" "#e8a13d"
create_svg "visit-hero" "Visit" "Central Coast landscape" 1800 900 "#14453d" "#e8a13d"
create_svg "membership-hero" "Join" "Members at gathering" 1800 900 "#14453d" "#e8a13d"
create_svg "community" "Community" "Gathering at SLO Library" 600 700 "#ecf2ef" "#14453d"
create_svg "program-talks" "Public Talks" "Talk at library" 400 280 "#ecf2ef" "#14453d"
create_svg "program-exhibits" "Exhibits" "Traveling exhibit" 400 280 "#ecf2ef" "#14453d"
create_svg "program-students" "Students" "Student project" 400 280 "#ecf2ef" "#14453d"
create_svg "program-oral" "Oral History" "Recording session" 400 280 "#ecf2ef" "#14453d"
create_svg "venue-slo" "SLO Library" "Building" 400 280 "#ecf2ef" "#14453d"
create_svg "venue-sb" "Santa Barbara Museum" "Building" 400 280 "#ecf2ef" "#14453d"
create_svg "venue-guadalupe" "Guadalupe Center" "Community center" 400 280 "#ecf2ef" "#14453d"
create_svg "venue-santamaria" "Santa Maria Library" "Building" 400 280 "#ecf2ef" "#14453d"
create_svg "board-1" "Maria Santos" "President" 300 300 "#ecf2ef" "#14453d"
create_svg "board-2" "Dr. Carlos Reyes" "VP" 300 300 "#ecf2ef" "#14453d"
create_svg "board-3" "Linda Cruz" "Secretary" 300 300 "#ecf2ef" "#14453d"
create_svg "board-4" "James Tan" "Treasurer" 300 300 "#ecf2ef" "#14453d"
create_svg "event-1" "Monthly Talk" "SLO Library" 400 280 "#ecf2ef" "#14453d"
create_svg "event-2" "Exhibit Opening" "SB Museum" 400 280 "#ecf2ef" "#14453d"
create_svg "event-3" "Student Workshop" "Guadalupe" 400 280 "#ecf2ef" "#14453d"
create_svg "event-4" "Oral History Day" "Santa Maria" 400 280 "#ecf2ef" "#14453d"
echo "Done"
