# SelfX Product Build Instructions

SelfX is a premium skincare platform that combines:

1. Survey
2. AI-style face scan
3. Skin scoring system
4. Product recommendation engine

---

## Core User Flow (MANDATORY)

Landing Page
→ Survey (step-by-step)
→ Face Scan (animated UI)
→ Results Dashboard (skin score)
→ Product Recommendations
→ Routine Builder (AM/PM)

---

## Survey System

* One question per screen
* Progress bar at top
* Store answers in JavaScript

Questions include:

* gender
* age range
* skin type
* concerns
* sensitivity
* oiliness
* dryness
* current routine

---

## Face Scan (Prototype)

This is NOT a real AI scan.

Build:

* Camera / image upload UI
* Face outline overlay
* Scanning animation
* Progress bar
* “Analyzing skin…” steps

After scan:
→ Generate skin score using survey answers

---

## Skin Score System

Generate:

* Overall score (0–100)
* Breakdown:

  * oiliness
  * dryness
  * pores
  * sensitivity

Display:

* Cards or bars
* Clean scientific UI

---

## Product Recommendation Engine

Use product-catalog PDF.

Recommend based on:

* skin type
* concerns
* score

Each product card:

* name
* description
* why recommended
* AM/PM usage
* CTA button

---

## Routine Builder

Generate:

* Morning routine
* Night routine

Based on recommended products

---

## Build Order (IMPORTANT)

1. Extract product data
2. Build survey
3. Build scan UI
4. Build results dashboard
5. Connect recommendations
6. Apply design system (CLAUDE.md rules)

---
