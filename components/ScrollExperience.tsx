"use client";

import Image from "next/image";
import { CalendarDays, Clock3, MapPin, Sparkles, Users } from "lucide-react";
import { invitation } from "@/data/invitation";
import { assets } from "@/lib/assets";
import { Countdown } from "@/components/Countdown";
import { RSVPCard } from "@/components/RSVPCard";
import { SceneSection } from "@/components/SceneSection";
import { SVGDivider } from "@/components/SVGDivider";

export function ScrollExperience() {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${invitation.venue.name}, ${invitation.venue.address}`,
  )}`;

  return (
    <div className="scroll-experience">
      <SceneSection id="couple" kicker="Bride & Groom" title="Two Families, One Promise">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            {
              name: invitation.couple.groom,
              role: "Groom",
              copy: invitation.couple.groomProfile,
            },
            {
              name: invitation.couple.bride,
              role: "Bride",
              copy: invitation.couple.brideProfile,
            },
          ].map((person) => (
            <article key={person.name} className="profile-card scene-item">
              <div className="profile-crest">
                <span>{person.name[0]}</span>
              </div>
              <p className="eyebrow">{person.role}</p>
              <h3 className="font-script text-6xl text-ivory-50">{person.name}</h3>
              <p className="mt-4 text-ivory-100/76">{person.copy}</p>
            </article>
          ))}
        </div>
      </SceneSection>

      <SceneSection id="story" kicker="Our Story" title="A Romance In Three Movements" className="scene-blue">
        <div className="story-rail">
          {invitation.story.map((chapter, index) => (
            <article key={chapter.title} className="story-card scene-item" data-depth={index % 2 === 0 ? "0.5" : "0.85"}>
              <span>{chapter.year}</span>
              <h3>{chapter.title}</h3>
              <p>{chapter.copy}</p>
            </article>
          ))}
        </div>
      </SceneSection>

      <SceneSection id="gallery" kicker="Gallery" title="Textures Of Celebration">
        <div className="gallery-grid">
          {invitation.gallery.map((item, index) => (
            <figure key={item.title} className={`gallery-card gallery-card-${index + 1} scene-item`}>
              <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 90vw, 34vw" className="object-cover" />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </SceneSection>

      <SceneSection id="events" kicker="Wedding Events" title="The Royal Timeline" className="scene-ivory">
        <div className="timeline">
          {invitation.events.map((event) => (
            <article key={event.title} className="timeline-item scene-item">
              <div className="timeline-time">
                <Clock3 size={17} />
                {event.time}
              </div>
              <div>
                <h3>{event.title}</h3>
                <p>{event.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </SceneSection>

      <SceneSection id="venue" kicker="Venue" title="A Palace Beside The Lake">
        <div className="venue-layout">
          <div className="venue-image scene-item">
            <Image src={assets.palace} alt="Palace venue" fill sizes="(max-width: 900px) 90vw, 48vw" className="object-cover" />
          </div>
          <div className="venue-copy scene-item">
            <MapPin className="text-gold-300" size={28} />
            <h3>{invitation.venue.name}</h3>
            <p>{invitation.venue.address}</p>
            <p>{invitation.venue.city}</p>
            <SVGDivider className="mt-4 max-w-sm" />
          </div>
        </div>
      </SceneSection>

      <SceneSection id="map" kicker="Map" title="Follow The Golden Route" className="scene-blue">
        <a
          className="map-panel scene-item"
          href={googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${invitation.venue.name} in Google Maps`}
        >
          <svg viewBox="0 0 900 430" role="img" aria-label="Stylized route map to the wedding venue">
            <defs>
              <linearGradient id="routeGold" x1="0" x2="1">
                <stop offset="0%" stopColor="#fff1b8" />
                <stop offset="100%" stopColor="#c99a35" />
              </linearGradient>
            </defs>
            <path d="M50 355 C170 275 198 180 326 212 C442 240 448 86 590 105 C717 121 732 246 842 176" fill="none" stroke="rgba(248,239,217,0.18)" strokeWidth="54" strokeLinecap="round" />
            <path data-draw-path d="M50 355 C170 275 198 180 326 212 C442 240 448 86 590 105 C717 121 732 246 842 176" fill="none" stroke="url(#routeGold)" strokeWidth="5" strokeLinecap="round" />
            {[["Airport", 50, 355], ["City Palace", 326, 212], ["Lake Pichola", 590, 105], ["Venue", 842, 176]].map(([label, x, y]) => (
              <g key={label as string}>
                <circle cx={x as number} cy={y as number} r="15" fill="#071225" stroke="#f1d77d" strokeWidth="3" />
                <circle cx={x as number} cy={y as number} r="5" fill="#fff1b8" />
                <text
                  x={label === "Venue" ? (x as number) - 22 : (x as number) + 22}
                  y={(y as number) - 16}
                  textAnchor={label === "Venue" ? "end" : "start"}
                  fill="#fffaf0"
                  fontSize="22"
                  fontFamily="Georgia"
                >
                  {label}
                </text>
              </g>
            ))}
          </svg>
          <span className="map-panel-link">
            <MapPin size={16} />
            Open in Google Maps
          </span>
        </a>
      </SceneSection>

      <SceneSection id="rsvp" kicker="RSVP" title="Reserve Your Blessing">
        <div className="mx-auto max-w-3xl">
          <RSVPCard />
        </div>
      </SceneSection>

      <SceneSection id="countdown" kicker="Countdown" title="Until The Palace Lights Rise" className="scene-ivory">
        <div className="mx-auto max-w-4xl">
          <Countdown />
        </div>
      </SceneSection>

      <footer className="footer-scene">
        <div className="scene-inner text-center">
          <Sparkles className="mx-auto text-gold-300" size={28} />
          <p className="mt-6 font-script text-6xl text-ivory-50">{invitation.couple.jointName}</p>
          <p className="mt-3 text-sm uppercase text-gold-100/70">
            {invitation.displayDate} · {invitation.venue.city}
          </p>
          <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-5 text-ivory-100/70">
            <CalendarDays size={18} />
            <Users size={18} />
            <MapPin size={18} />
          </div>
        </div>
      </footer>
    </div>
  );
}
