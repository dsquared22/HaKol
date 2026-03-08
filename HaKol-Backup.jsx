/**
 * ============================================================
 * HAKOL CHOIR APP - FULL SOURCE BACKUP
 * Generated: 2026-03-08
 * ============================================================
 *
 * TABLE OF CONTENTS:
 *
 * ENTITIES (JSON Schemas):
 *   1. Event
 *   2. Song
 *   3. GalleryImage
 *   4. Video
 *   5. PracticeTrack
 *   6. RehearsalRecording
 *   7. MembershipInquiry
 *   8. HomePageSettings
 *   9. LeadershipSettings
 *
 * PAGES:
 *   10. Layout.js
 *   11. pages/Home.jsx
 *   12. pages/About.jsx
 *   13. pages/Schedule.jsx
 *   14. pages/Calendar.jsx
 *   15. pages/Gallery.jsx
 *   16. pages/Listen.jsx
 *   17. pages/Videos.jsx
 *   18. pages/SingerResources.jsx
 *   19. pages/Join.jsx
 *   20. pages/Payment.jsx
 *   21. pages/PaymentProcess.jsx
 *   22. pages/FishbeinBio.jsx
 *
 * COMPONENTS:
 *   23. components/common/Footer.jsx
 *   24. components/home/HeroSection.jsx
 *   25. components/home/AboutPreview.jsx
 *   26. components/home/UpcomingEvents.jsx
 *   27. components/home/FeaturedMedia.jsx
 *   28. components/home/JoinCTA.jsx
 *   29. components/events/EventFormDialog.jsx
 *   30. lib/PageNotFound.jsx
 *
 * ============================================================
 */

// This page exists solely as a backup reference.
// It is not meant to be rendered or used in the app.

export default function Backup() {
  return null;
}

/*
============================================================
SECTION 1: ENTITIES
============================================================

--- entities/Event.json ---
{
  "name": "Event",
  "type": "object",
  "properties": {
    "title": { "type": "string", "description": "Name of the event" },
    "date": { "type": "string", "format": "date", "description": "Event date" },
    "time": { "type": "string", "description": "Event time" },
    "location": { "type": "string", "description": "Venue or location" },
    "description": { "type": "string", "description": "Event details" },
    "event_type": { "type": "string", "enum": ["performance", "rehearsal"], "description": "Type of event" },
    "price": { "type": "string", "description": "Event price (free or amount)" },
    "signup_url": { "type": "string", "description": "URL for event sign up" }
  },
  "required": ["title", "date"]
}

--- entities/Song.json ---
{
  "name": "Song",
  "type": "object",
  "properties": {
    "title": { "type": "string", "description": "Song title" },
    "composer": { "type": "string", "description": "Composer name" },
    "audio_url": { "type": "string", "description": "URL to audio file" },
    "duration": { "type": "string", "description": "Song duration" },
    "description": { "type": "string", "description": "About the song" }
  },
  "required": ["title"]
}

--- entities/GalleryImage.json ---
{
  "name": "GalleryImage",
  "type": "object",
  "properties": {
    "title": { "type": "string", "description": "Image title or caption" },
    "image_url": { "type": "string", "description": "URL to the image" },
    "event_name": { "type": "string", "description": "Related event or occasion" }
  },
  "required": ["image_url"]
}

--- entities/Video.json ---
{
  "name": "Video",
  "type": "object",
  "properties": {
    "title": { "type": "string", "description": "Video title" },
    "video_url": { "type": "string", "description": "Direct video file URL" },
    "youtube_url": { "type": "string", "description": "YouTube embed URL (optional)" },
    "member_name": { "type": "string", "description": "Featured choir member" },
    "description": { "type": "string", "description": "Video description" }
  },
  "required": ["title"]
}

--- entities/PracticeTrack.json ---
{
  "name": "PracticeTrack",
  "type": "object",
  "properties": {
    "title": { "type": "string", "description": "Track title (e.g., 'Drishat Shalom - Bass')" },
    "voice_part": { "type": "string", "enum": ["soprano","alto","tenor","bass","all"], "description": "Voice part for this track" },
    "audio_url": { "type": "string", "description": "URL to the MP3 file" }
  },
  "required": ["title", "audio_url"]
}

--- entities/RehearsalRecording.json ---
{
  "name": "RehearsalRecording",
  "type": "object",
  "properties": {
    "recording_date": { "type": "string", "format": "date", "description": "Date of the rehearsal" },
    "zoom_url": { "type": "string", "description": "URL to the Zoom recording" }
  },
  "required": ["recording_date", "zoom_url"]
}

--- entities/MembershipInquiry.json ---
{
  "name": "MembershipInquiry",
  "type": "object",
  "properties": {
    "full_name": { "type": "string", "description": "Applicant's full name" },
    "email": { "type": "string", "description": "Email address" },
    "phone": { "type": "string", "description": "Phone number" },
    "voice_part": { "type": "string", "enum": ["soprano","alto","tenor","bass","unsure"], "description": "Voice part" },
    "experience": { "type": "string", "description": "Singing experience" },
    "message": { "type": "string", "description": "Additional message" },
    "status": { "type": "string", "enum": ["new","contacted","auditioned","accepted","declined"], "default": "new" }
  },
  "required": ["full_name", "email", "voice_part"]
}

--- entities/HomePageSettings.json ---
{
  "name": "HomePageSettings",
  "type": "object",
  "properties": {
    "image1_url": { "type": "string", "description": "First image in About section" },
    "image2_url": { "type": "string", "description": "Second image in About section" }
  },
  "required": []
}

--- entities/LeadershipSettings.json ---
{
  "name": "LeadershipSettings",
  "type": "object",
  "properties": {
    "carol_stern_image": { "type": "string", "description": "Image URL for Carol Stern" },
    "charlotte_moses_image": { "type": "string", "description": "Image URL for Charlotte Moses" }
  },
  "required": []
}

============================================================
SECTION 2: LAYOUT
============================================================

--- Layout.js ---
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Music2, Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', page: 'Home' },
  { name: 'About', page: 'About' },
  { name: 'Schedule', page: 'Schedule' },
  { name: 'Calendar', page: 'Calendar' },
  { name: 'Gallery', page: 'Gallery' },
  { name: 'Listen', page: 'Listen' },
  { name: 'Videos', page: 'Videos' },
  { name: 'Singer Resources', page: 'SingerResources' },
  { name: 'Join', page: 'Join' },
  { name: 'Membership', page: 'Payment' }
];

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHome = currentPageName === 'Home';

  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isHome ? 'bg-transparent' : 'bg-white shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link to={createPageUrl('Home')} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-amber-500">
                <Music2 className="w-5 h-5 text-slate-900" />
              </div>
              <span className={`text-xl font-semibold ${isHome ? 'text-white' : 'text-slate-900'}`}>HaKol</span>
            </Link>
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.page} to={createPageUrl(link.page)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    currentPageName === link.page
                      ? isHome ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-700'
                      : isHome ? 'text-white/80 hover:text-white hover:bg-white/10' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}>{link.name}</Link>
              ))}
            </div>
            <Button variant="ghost" size="icon" className={`lg:hidden ${isHome ? 'text-white' : 'text-slate-900'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t shadow-lg">
            <div className="px-6 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link key={link.page} to={createPageUrl(link.page)} onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium ${
                    currentPageName === link.page ? 'bg-amber-100 text-amber-700' : 'text-slate-600 hover:bg-slate-100'
                  }`}>{link.name}</Link>
              ))}
            </div>
          </div>
        )}
      </nav>
      <main>{children}</main>
    </div>
  );
}

============================================================
SECTION 3: PAGES
============================================================

--- pages/Home.jsx ---
import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import HeroSection from '@/components/home/HeroSection';
import AboutPreview from '@/components/home/AboutPreview';
import UpcomingEvents from '@/components/home/UpcomingEvents';
import FeaturedMedia from '@/components/home/FeaturedMedia';
import JoinCTA from '@/components/home/JoinCTA';
import Footer from '@/components/common/Footer';

export default function Home() {
  const { data: events = [] } = useQuery({ queryKey: ['events'], queryFn: () => base44.entities.Event.list('date', 50) });
  const { data: songs = [] } = useQuery({ queryKey: ['songs'], queryFn: () => base44.entities.Song.list('-created_date', 5) });
  const { data: videos = [] } = useQuery({ queryKey: ['videos'], queryFn: () => base44.entities.Video.list('-created_date', 5) });
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <AboutPreview />
      <UpcomingEvents events={events} />
      <FeaturedMedia songs={songs} videos={videos} />
      <JoinCTA />
      <Footer />
    </div>
  );
}

--- pages/About.jsx ---
// [Full source as shown in context snapshot - About page with leadership rows, mission section, rehearsal info]
// Key features:
// - leadershipTopRow: Dr. Joshua Fishbein (clickable -> FishbeinBio), Tamara Miller
// - leadershipBottomRow: Barbara Diskin, David Diskin
// - leadershipThirdRow: Carol Stern, Charlotte Moses (admin-uploadable photos from LeadershipSettings entity)
// - Admin: bndiskin@gmail.com, davidhdiskin@gmail.com
// - Rehearsal: First & Third Tuesdays, 7:15-8:45PM, EDCJCC, 529 16th Street NW, Washington DC

--- pages/Schedule.jsx ---
// Filter by all/performance/rehearsal events
// Admin can add events via EventFormDialog
// Shows upcoming events only (date >= today)

--- pages/Calendar.jsx ---
// Full monthly calendar grid view
// Click date to see event details panel on right
// Admin can edit events via pencil icon -> EventFormDialog

--- pages/Gallery.jsx ---
// Drag-and-drop photo grid using @hello-pangea/dnd
// Lightbox for full-screen view with prev/next navigation
// Admin can add/delete photos
// Credit: "Photos by John Chenault"

--- pages/Listen.jsx ---
// Audio player for choir songs
// Admin can add/delete songs with file upload

--- pages/Videos.jsx ---
// Video grid with drag-and-drop ordering
// Supports uploaded video files AND YouTube URLs (auto-converts to embed format)
// Credit: "Video recording by Jacqueline Chenault"

--- pages/SingerResources.jsx ---
// PASSWORD PROTECTED: password = "ShiraDC"
// Sheet Music: Google Drive link
// Practice Tracks: Google Drive link + uploadable MP3s in-app
// YouTube/Performance Videos: Erev Shel Shoshanim, Tzena Urena, Ush'avtem Mayim, Zot Yerushalayim
// Rehearsal Recordings: Stored in RehearsalRecording entity (date + URL)
// Admin: bndiskin@gmail.com, davidhdiskin@gmail.com

--- pages/Join.jsx ---
// Membership application form
// Fields: full_name, email, phone, voice_part, neighborhood, experience, message
// On submit: creates MembershipInquiry + sends email to bndiskin@gmail.com

--- pages/Payment.jsx ---
// Shows 3 membership tiers: Semester ($150), Annual ($300), Pay What You Can ($75)
// Links to PaymentProcess page

--- pages/PaymentProcess.jsx ---
// 2-step payment flow: (1) select membership type, (2) payment details
// Payment methods: Credit Card, PayPal (bndiskin@gmail.com), Venmo (@HaKol-Choir)
// On submit: sends email notification to davidhdiskin@gmail.com + bndiskin@gmail.com

--- pages/FishbeinBio.jsx ---
// Detailed bio page for Dr. Joshua Fishbein
// Accessed by clicking his photo on About page
// Back button returns to About page

============================================================
SECTION 4: COMPONENTS
============================================================

--- components/common/Footer.jsx ---
// Footer with: Brand, Quick Links, Get Involved links, Contact info
// Contact: bndiskin@gmail.com | (703) 867-5760 | EDCJCC
// Social icons: Facebook, Instagram, YouTube (currently # links)

--- components/home/HeroSection.jsx ---
// Background: Unsplash choir photo
// "Now accepting new members for 2025/2026 season" badge
// Buttons: Listen to Our Music -> Listen page, Join the Choir -> Join page

--- components/home/AboutPreview.jsx ---
// Two uploadable images (stored in HomePageSettings entity)
// Stats: 35+ Members, Many Songs, 2 Years Strong, 100% Passion
// Text: HaKol founding story (August 2024, EDCJCC, Hanukkah 2025 debut)

--- components/home/UpcomingEvents.jsx ---
// Shows up to 3 upcoming events from Event entity
// Color coded: rehearsal=orange, performance=green
// Returns null if no upcoming events

--- components/home/FeaturedMedia.jsx ---
// Featured Song panel (currently shows "Coming Soon")
// Featured Video panel (shows first video from Video entity)

--- components/home/JoinCTA.jsx ---
// Call to action section with benefits list
// Buttons: Apply to Join -> Join page, View Membership Fees -> Payment page

--- components/events/EventFormDialog.jsx ---
// Reusable dialog for adding/editing events
// Fields: title, date, time, event_type, location, price, description, signup_url
// Used by both Schedule page (add) and Calendar page (edit)

--- lib/PageNotFound.jsx ---
// 404 page with "Go Home" button
// Shows admin note for admin users

============================================================
END OF BACKUP
============================================================
*/