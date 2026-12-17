window.PROJECTS = [
 {
  "id": "ilytica",
  "g": "clinical",
  "tile": "ily1",
  "size": "xl",
  "kind": "At-home blood testing",
  "line": "At-home blood tests fail at the moments people get stuck. I designed the flow around those moments.",
  "link": [
   "View demo",
   "https://isp-repo.vercel.app/"
  ],
  "title": "Ilytica",
  "headline": "At-home blood tests fail at the moments people get stuck. I designed the flow around those moments, and wrote the PRD that decides what ships first.",
  "sub": "Patient, caretaker and doctor apps for serial at-home blood monitoring in a clinical study. Escalating reminders, camera-guided collection, an AI troubleshooting layer that hands off to a person, and doctor-reviewed results. Design and PRD stage, with an interactive demo on synthetic data.",
  "detail": {
   "title": "Ilytica",
   "eyebrow": "Healthcare · At-home blood testing · Design + Product Management",
   "what": "An app system for <strong>serial at-home blood monitoring</strong>: the patient tests at home, and the doctor reviews every result.",
   "problem": "How do you get a patient, sometimes with a caretaker, to <strong>complete every scheduled test correctly at home</strong>, and catch failures before the doctor sees a bad sample?",
   "tldr": "I mapped the workflow into steps where a test can fail, then <strong>designed each failure point</strong>: a reminder ladder, a guided camera flow, specific error messages, a quality check that triggers a redo, and a doctor who decides on every result. I wrote the <strong>PRD</strong> with scope for v1 and <strong>14 open questions</strong> to close before build. This is design and PRD stage work. <strong>No user testing has been run yet.</strong>",
   "meta": [
    {
     "label": "Role",
     "value": "Design and product management: flows, screens, PRD"
    },
    {
     "label": "Partner",
     "value": "Ilytica, an at-home blood testing company"
    },
    {
     "label": "Status",
     "value": "Design and PRD stage. Interactive demo built on synthetic data. Usability testing planned, not yet run."
    },
    {
     "label": "Project site",
     "value": "<a href=\"https://isp-repo.vercel.app/\" target=\"_blank\" rel=\"noopener\">isp-repo.vercel.app</a>"
    }
   ],
   "stats": [
    {
     "num": "49",
     "label": "Patient populations scored to pick the first use"
    },
    {
     "num": "42",
     "label": "States in the model of where a home test can fail"
    },
    {
     "num": "34",
     "label": "Screens across patient, caretaker and doctor"
    }
   ],
   "slides": [
    {
     "label": "01 · The Problem",
     "heading": "A Test Is Only Useful If It Gets Done Right",
     "body": "<p><strong>Serial monitoring only works if the sample arrives on schedule and is usable.</strong> Moving the draw from a clinic to the kitchen table removes travel, and adds new ways to fail: a missed reminder, a fingerstick that does not bleed enough, a cartridge put in backwards, no signal. The question I kept asking: where exactly does a patient get stuck, and what should the app do at that moment?</p>"
    },
    {
     "label": "02 · Users",
     "heading": "Three People, Three Apps",
     "body": "<p><strong>The patient is not the only person who touches a test.</strong> I designed for each of them and kept the PRD's study coordinator in view for later.</p>",
     "bullets": [
      "<strong>Patient:</strong> needs one clear next step. A simple view by default, with a detailed view (calendar, past tests, history) one switch away.",
      "<strong>Caretaker:</strong> a family member who can get reminders, see results the doctor releases, and start a test with the patient. A short quiz sets how involved they are.",
      "<strong>Doctor:</strong> needs a review queue, an individual baseline for each patient, and control over reminder thresholds."
     ]
    },
    {
     "label": "03 · Sign-in and Setup",
     "heading": "Private, But Not A Wall",
     "body": "<p><strong>Face ID with a passcode fallback, and a way for the caretaker to sign in.</strong> Setup pairs the reader by matching a number on the device, lets the patient pick a simple or detailed view, and links a caretaker with a plain list of what they can and cannot see. Whether Face ID beats texting a code for this audience is an open question I planned to compare in testing.</p>",
     "images": [
      {
       "src": "images/21-ily-signin.webp",
       "placeholder": "Onboarding",
       "caption": "Face ID, passcode fallback, pair the reader, choose a view, link a caretaker."
      }
     ]
    },
    {
     "label": "04 · Reminders",
     "heading": "A Ladder, Not A Nag",
     "body": "<p><strong>Reminders escalate from push to text to an automated phone call, and the caretaker is looped in.</strong> The reader's light blinks so the patient can find it. The urgency stage starts around 3 to 4 days overdue by default, and the doctor can change that. After about a week late, the app asks for a reason, with quick choices instead of a form.</p>",
     "images": [
      {
       "src": "images/19-ily-home.webp",
       "placeholder": "Home and reminders",
       "caption": "Simple and detailed home, routine reminder, escalation call, overdue instruction, reason required."
      }
     ]
    },
    {
     "label": "05 · Guided Collection",
     "heading": "Show Them, Do Not Tell Them",
     "body": "<p><strong>The test is a five-step flow with the camera on one half of the screen and the animation on the other.</strong> A circle shows where to press the finger. A fill-line check says when enough blood is collected, and the cartridge is keyed so it only goes in one way. People who find video busy can switch to a diagram-only mode. The first few tests get a full video walkthrough.</p>",
     "images": [
      {
       "src": "images/18-ily-guided.webp",
       "placeholder": "Guided collection",
       "caption": "Split screen, diagram mode, fill line, enough blood reached, cartridge insertion."
      }
     ]
    },
    {
     "label": "06 · Troubleshooting",
     "heading": "Specific Errors, And A Person When It Matters",
     "body": "<p><strong>Two failures are the big ones: not enough blood, and a cartridge in the wrong way.</strong> So the app never says &ldquo;error, try again.&rdquo; It names the problem, says what to do, and counts what is left in the kit. Ilytica Assist uses the camera to check the setup, never to read the result. If it cannot fix the problem, it hands off to a support person who already knows what was tried.</p>",
     "images": [
      {
       "src": "images/14-ily-assist.webp",
       "placeholder": "Assist",
       "caption": "Assist visual diagnosis, fixed and re-checked, hand off to a person, a specific error."
      }
     ]
    },
    {
     "label": "Feature 1 · Ilytica Assist",
     "heading": "Why Assist Exists: At Home, A Lot Can Go Wrong",
     "body": "<p><strong>Nobody is standing next to the patient, so the app has to catch mistakes the way a nurse would.</strong> The two big failure modes are not enough blood and a cartridge put in the wrong way. Assist uses the phone camera to check the setup, never to read the result, and gives one specific fix. If that does not work, a person takes over.</p>",
     "bullets": [
      "<strong>1.</strong> The camera view marks the exact problem: the notch is on the wrong side.",
      "<strong>2.</strong> One specific instruction, not &ldquo;error, retry.&rdquo;",
      "<strong>3.</strong> A short clip that jumps to just the part that matters.",
      "<strong>4.</strong> A caretaker or a person is one tap away.",
      "<strong>5.</strong> The support person already knows what was tried, so the patient does not repeat it.",
      "<strong>6.</strong> Camera sharing is opt-in and can be turned off any time."
     ],
     "images": [
      {
       "src": "images/2-feat-assist.webp",
       "placeholder": "Feature 1 · Ilytica Assist",
       "caption": "Assist: visual diagnosis, then hand-off to a person. Annotated from the Figma design."
      }
     ]
    },
    {
     "label": "Feature 2 · Doctor Recommendations",
     "heading": "The Doctor Reviews, Then Decides",
     "body": "<p><strong>The doctor sees each result against that patient's own baseline, not a population range, and chooses what happens next.</strong> A labeled AI summary is optional help, and nothing goes out until the doctor signs and releases it.</p>",
     "bullets": [
      "<strong>1.</strong> Individual baseline and threshold line on the chart, with late draws flagged.",
      "<strong>2.</strong> AI review summary, labeled simulated, with its limits stated: not a diagnosis, no treatment advice.",
      "<strong>3.</strong> Five outcomes: no action, keep monitoring, repeat test, schedule visit, needs attention. Required before release.",
      "<strong>4.</strong> The doctor writes the patient message and chooses whether the patient and caretaker see it."
     ],
     "images": [
      {
       "src": "images/3-feat-doctor.webp",
       "placeholder": "Feature 2 · Doctor Recommendations",
       "caption": "Doctor review in the interactive demo. Synthetic data."
      }
     ]
    },
    {
     "label": "Feature 3 · Device Pairing",
     "heading": "Pairing The Reader, Like Setting Up An Alexa",
     "body": "<p><strong>Setup connects the patient, the reader and a caretaker in four short steps.</strong> The reader shows a number, the app asks the patient to confirm the same number, and one tap pairs them. How results travel from the reader to the phone (Bluetooth, a wired connection, or a tap) is still an open design question, so the screens do not promise one.</p>",
     "bullets": [
      "<strong>1.</strong> The reader shows a four-digit number on its own screen.",
      "<strong>2.</strong> The app asks the patient to check the same number.",
      "<strong>3.</strong> One tap confirms it is their reader.",
      "<strong>4.</strong> Linking a caretaker spells out exactly what they can see and do."
     ],
     "images": [
      {
       "src": "images/6-feat-pair.webp",
       "placeholder": "Feature 3 · Device Pairing",
       "caption": "Setup steps 2 and 4: pair the reader, link a caretaker."
      }
     ]
    },
    {
     "label": "Feature 4 · Escalation",
     "heading": "When A Test Is Late, The Ladder Climbs",
     "body": "<p><strong>Missed notifications are a known risk, so the app keeps going until the test is done.</strong> Push first, then text, then an automated call, and the caretaker is called if the patient does not answer. The urgency stage starts around 3 to 4 days overdue, and the doctor can change it.</p>",
     "bullets": [
      "<strong>1.</strong> The automated call says what to press: start now, or have the app guide you.",
      "<strong>2.</strong> No answer by a set time, and the caretaker gets the call.",
      "<strong>3.</strong> The overdue screen leads with how late it is and a live instruction.",
      "<strong>4.</strong> The reader's light blinks so the patient can find it."
     ],
     "images": [
      {
       "src": "images/4-feat-escalate.webp",
       "placeholder": "Feature 4 · Escalation",
       "caption": "Escalation phone call and overdue live-instruction screen."
      }
     ]
    },
    {
     "label": "Feature 5 · Fill Line",
     "heading": "Knowing When There Is Enough Blood",
     "body": "<p><strong>The most common failure gets its own feedback loop.</strong> The camera overlays a fill line, the card says in plain words what to do next, and the reader buzzes when the line is reached. Haptics and a green sensor state are ideas I wanted to test for feasibility.</p>",
     "bullets": [
      "<strong>1.</strong> Camera overlay with a target fill line.",
      "<strong>2.</strong> Plain-language prompt: a little more blood, squeeze gently.",
      "<strong>3.</strong> The reader buzzes when it is full.",
      "<strong>4.</strong> Green state: filled to the line, stop.",
      "<strong>5.</strong> The next step unlocks only when the line is reached."
     ],
     "images": [
      {
       "src": "images/5-feat-fill.webp",
       "placeholder": "Feature 5 · Fill Line",
       "caption": "Fill line: needs more, then reached."
      }
     ]
    },
    {
     "label": "07 · Key Decisions",
     "heading": "Where I Had To Choose",
     "body": "<p><strong>Each decision traded ease for the patient against data quality or load on the clinic.</strong></p>",
     "table": {
      "head": [
       "Decision",
       "Option chosen",
       "What it costs"
      ],
      "rows": [
       {
        "chosen": true,
        "cells": [
         "Sign-in",
         "Face ID, passcode fallback",
         "Needs testing against a texted code for this age group"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "Interface",
         "Simple view by default, detailed view on request",
         "Two views to design and maintain"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "Overdue tests",
         "Escalate push, text, call, then ask why",
         "Risk of annoying patients; thresholds must be adjustable"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "Help",
         "Specific errors first, then AI Assist, then a person",
         "Assist needs a clear limit: it checks setup, never results"
        ]
       },
       {
        "cells": [
         "Instant result to patient",
         "Not chosen: the doctor reviews first",
         "Patients wait longer, but nobody sees a result without context"
        ]
       }
      ]
     }
    },
    {
     "label": "08 · Doctor In The Loop",
     "heading": "The Doctor Decides",
     "body": "<p><strong>A cloud quality check runs first. If it fails, the patient gets a redo request that says what went wrong.</strong> If it passes, the doctor sees the result against that patient's own baseline and picks one outcome: no action, keep monitoring, repeat test, schedule visit, or needs attention. The patient sees a big icon first and the detail behind it. An optional AI summary is clearly labeled as simulated and as not a diagnosis.</p>",
     "images": [
      {
       "src": "images/15-ily-boards-doctor.webp",
       "placeholder": "Doctor screens",
       "caption": "Design boards: clinical dashboard and patient review."
      },
      {
       "src": "images/17-ily-doctor.webp",
       "placeholder": "Dashboard",
       "caption": "Demo: review queue, overdue patients and escalation stages. Synthetic data."
      },
      {
       "src": "images/20-ily-review.webp",
       "placeholder": "Review",
       "caption": "Demo: individual baseline chart and the doctor's decision options. Synthetic data."
      }
     ]
    },
    {
     "label": "09 · The PM Plan",
     "heading": "A PRD With Its Gaps Showing",
     "body": "<p><strong>I wrote the PRD as a draft for the Ilytica team, with the unknowns written down.</strong> Success metrics are listed but still to be set.</p>",
     "bullets": [
      "<strong>v1 scope:</strong> device sample checks, sample analysis, a quality check, and results delivery.",
      "<strong>Later:</strong> test-due notifications, secure sign-in, step-by-step instructions, the AI helper, a study coordinator line, redo requests, and a foolproof pump.",
      "<strong>14 open questions</strong> to close with clinicians before build, plus privacy (HIPAA) and the regulatory path noted as constraints.",
      "<strong>Also designed:</strong> offline handling that warns on a bad connection and stores the result until it can send."
     ]
    },
    {
     "label": "10 · Full Project",
     "heading": "See The Whole Project",
     "body": "<p><strong>The project site shows the work behind the screens.</strong> It covers how I scored 49 patient populations down to one first use, a reliability model of where a home test can fail, and the patient, caretaker and doctor interfaces. The model puts session success at 88.5% (95% interval 73.3 to 94.5%). It has not been checked against real users yet.</p><p><a href=\"https://isp-repo.vercel.app/\" target=\"_blank\" rel=\"noopener\">Open the project site</a></p>",
     "images": [
      {
       "src": "images/16-ily-demo-patient.webp",
       "placeholder": "Demo",
       "caption": "Demo: Face ID unlock, today's test, guided step 1."
      }
     ]
    },
    {
     "label": "11 · What's Next",
     "heading": "Talk To Clinicians, Then Test",
     "body": "<p><strong>The next steps are interviews and usability testing, not more screens.</strong> Interview clinicians, close the open PRD questions, run usability testing on the flows above, build v1, then pilot. Testing results will decide which of the choices in the table stay.</p>"
    }
   ]
  }
 },
 {
  "id": "kyron",
  "g": "clinical",
  "tile": "ky1",
  "size": "m",
  "kind": "Healthcare AI",
  "line": "Operators were drowning in denial data. I cut 20 pages down to 5 views that show what to do next.",
  "title": "Kyron Medical",
  "headline": "Healthcare operators were drowning in denial data. The problem wasn't the data. It was that nobody had decided what mattered.",
  "sub": "Redesigned an AI-powered denial intelligence dashboard for a Fortune 500 healthcare client and built a physician-facing ROI calculator from scratch. Condensed 20 pages of raw analytics into 5 priority-driven views that showed operators where they were losing money and what to do next.",
  "detail": {
   "title": "Kyron Medical",
   "eyebrow": "Healthcare AI · Enterprise Software",
   "what": "A <strong>Fortune 500</strong> company needed help with managing over <strong>$823M in denied claims</strong>.",
   "problem": "<strong>What matters</strong>, and what <strong>specific actions</strong> do we take based on the data?",
   "tldr": "A Fortune 500 healthcare client had a denial dashboard with <strong>so much information that nobody knew where to start</strong>. I <strong>condensed 20 pages into 5 views</strong> focused on <strong>where they were losing the most money</strong> and what they could do about it. I also set up the startup's <strong>voice AI agent to automatically call on the most costly claim areas</strong>. I built an <strong>ROI calculator</strong> that let physicians see their potential savings immediately, which drove <strong>47+ engagements and 4 demo bookings</strong>.",
   "meta": [
    {
     "label": "Role",
     "value": "Director of Sales & Product Strategy (I wore many hats: sales lead and main product contributor)"
    },
    {
     "label": "Timeline",
     "value": "10 months, March 2025 to January 2026"
    },
    {
     "label": "Team",
     "value": "Kyron's product and engineering team; I led sales and presented product changes in product meetings twice a week"
    },
    {
     "label": "Tools",
     "value": "Claude Code (calculator), Cursor, a no-code builder plus small code edits (dashboard)"
    }
   ],
   "stats": [
    {
     "num": "47+",
     "label": "Calculator engagements",
     "style": "accent"
    },
    {
     "num": "4",
     "label": "Demo conversions",
     "style": "red"
    },
    {
     "num": "12+",
     "label": "Physician discovery interviews",
     "style": "accent"
    }
   ],
   "slides": [
    {
     "label": "01 · Context",
     "heading": "So Much Information, No Place To Start",
     "body": "<p><strong>Kyron is a startup whose voice AI agent calls insurers to recover denied claims.</strong> Our client wanted a denial intelligence dashboard, but the ask was vague, and because it's such a large company there was so much information. The dashboard already surfaced $823M in unworked revenue across 109K claims. The question was how to package it so their team would actually use it.</p>",
     "images": [
      {
       "src": "images/kyron-original-dashboard.webp",
       "placeholder": "Original denial analysis dashboard",
       "caption": "The starting point. All the data was there, but there was no clear place to start."
      }
     ]
    },
    {
     "label": "02 · Discovery",
     "heading": "No Access To Users, So I Found The Closest Proxy",
     "body": "<p><strong>I couldn't get direct access to the end users, so I found the closest proxy.</strong> The client's operations team was hard to get on the phone, so most feedback came secondhand. To fill the gap, I worked with a partner revenue cycle company that served similar users and treated them as a proxy user group. I combined that qualitative feedback with the quantitative side: which denial categories were costing the most money.</p><p><strong>What I heard, in their words:</strong> it was a lot of information.</p>"
    },
    {
     "label": "03 · Insight",
     "heading": "They Needed Fewer Decisions, Not More Data",
     "quote": "&ldquo;They wanted quick synthesis of information, with the OPTION to dig deep, but only if they wanted to.&rdquo;",
     "body": "<p><strong>Users didn't need more data. They needed fewer decisions.</strong> That reframed the product from &ldquo;show everything&rdquo; to &ldquo;tell me what's on fire and how to fix it.&rdquo;</p>"
    },
    {
     "label": "04 · Options and Tradeoffs",
     "heading": "Three Ways To Package It",
     "body": "<p><strong>We had three ways to package it, and each one gave up something.</strong></p>",
     "table": {
      "head": [
       "Option",
       "What it gives users",
       "What it costs"
      ],
      "rows": [
       {
        "cells": [
         "Keep all 20 pages, improve navigation",
         "Full control for power users",
         "Doesn't fix &ldquo;where do I start&rdquo;"
        ]
       },
       {
        "cells": [
         "4 separate analytics tabs (partner's suggestion)",
         "Cleaner organization",
         "Users still do the analysis themselves"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "Priority actions + 5 core views",
         "Answers &ldquo;where am I losing money and what do I do&rdquo;",
         "Hides accurate data by default"
        ]
       }
      ]
     },
     "images": [
      {
       "svg": "<svg viewBox=\"0 0 760 300\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Before: 20 analytics pages. After: 5 decision-first views.\"><text x=\"20\" y=\"28\" style=\"font-family:'DM Mono',monospace;font-size:11px;letter-spacing:2px;fill:var(--mid)\">BEFORE</text><text x=\"20\" y=\"50\" style=\"font-size:15px;fill:var(--black)\">20 pages of analytics</text><rect x=\"20\" y=\"70\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"82\" y=\"70\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"144\" y=\"70\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"206\" y=\"70\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"20\" y=\"114\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"82\" y=\"114\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"144\" y=\"114\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"206\" y=\"114\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"20\" y=\"158\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"82\" y=\"158\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"144\" y=\"158\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"206\" y=\"158\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"20\" y=\"202\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"82\" y=\"202\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"144\" y=\"202\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"206\" y=\"202\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"20\" y=\"246\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"82\" y=\"246\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"144\" y=\"246\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><rect x=\"206\" y=\"246\" width=\"52\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1\"/><path d=\"M 300 175 L 400 175\" style=\"stroke:var(--black);stroke-width:1.5;fill:none\"/><path d=\"M 392 168 L 402 175 L 392 182\" style=\"stroke:var(--black);stroke-width:1.5;fill:none\"/><text x=\"440\" y=\"28\" style=\"font-family:'DM Mono',monospace;font-size:11px;letter-spacing:2px;fill:var(--mid)\">AFTER</text><text x=\"440\" y=\"50\" style=\"font-size:15px;fill:var(--black)\">5 views, ordered by money at risk</text><rect x=\"440\" y=\"70\" width=\"300\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--black);stroke-width:1.2\"/><text x=\"456\" y=\"92\" style=\"font-size:13px;fill:var(--black)\">Overview</text><rect x=\"440\" y=\"114\" width=\"300\" height=\"34\" rx=\"3\" style=\"fill:var(--accent-red);stroke:var(--accent-red);stroke-width:1.2\"/><text x=\"456\" y=\"136\" style=\"font-size:13px;fill:#fff\">Priority Actions: money at risk now</text><rect x=\"440\" y=\"158\" width=\"300\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--black);stroke-width:1.2\"/><text x=\"456\" y=\"180\" style=\"font-size:13px;fill:var(--black)\">Denial Causes</text><rect x=\"440\" y=\"202\" width=\"300\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--black);stroke-width:1.2\"/><text x=\"456\" y=\"224\" style=\"font-size:13px;fill:var(--black)\">Hot Spots</text><rect x=\"440\" y=\"246\" width=\"300\" height=\"34\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--black);stroke-width:1.2\"/><text x=\"456\" y=\"268\" style=\"font-size:13px;fill:var(--black)\">Investigate: root cause + recommendations</text></svg>",
       "caption": "I proposed consolidating, then took it a step further, from 20 pages to 5 views led by where the money was."
      }
     ]
    },
    {
     "label": "05 · Decision",
     "heading": "Condense To Where The Money Is",
     "body": "<p><strong>I chose to highlight and condense to the parts where they were losing the most money, and to attach a recommendation to each one.</strong> The success metric we kept coming back to was time and money saved. Every alert had to show a dollar amount, not just a claim count, because dollars are what operators get measured on. The full denial list stayed one click away through &ldquo;View all,&rdquo; so power users kept their option to dig deep.</p>",
     "images": [
      {
       "src": "images/kyron-priority-actions.webp",
       "placeholder": "Priority actions view",
       "caption": "Priority actions: each card leads with the dollar amount at risk, and View all keeps the full list one click away."
      }
     ]
    },
    {
     "label": "06 · The Spec",
     "heading": "Writing The Logic Engineers Built From",
     "body": "<p><strong>To make priority actions trustworthy, I wrote the logic as a spec engineers could build from directly.</strong> A big part of my role was translating between technical and non-technical stakeholders. Sales and the client talked in &ldquo;we're losing money on prior auths.&rdquo; Engineering needed exact columns, filters, and formulas. The spec bridged the two:</p>",
     "bullets": [
      "<strong>4 KPIs, each with defined inputs and formulas:</strong> net collection rate, denial rate, write-off rate, and average resolution time.",
      "<strong>Pattern detection:</strong> group denials by payer and denial type, then compare this period to the last.",
      "<strong>Severity levels (Critical, High, Medium)</strong> based on dollar loss and trend, with small changes suppressed so users only see what matters.",
      "<strong>A redesigned Investigate flow:</strong> it used to open a generic tab. Now it opens a page for that specific spike, with the root cause and recommendations."
     ],
     "images": [
      {
       "src": "images/kyron-spec-kpis.webp",
       "placeholder": "Annotated KPI spec",
       "caption": "Every KPI on the dashboard traced back to specific data columns and a written formula."
      },
      {
       "src": "images/kyron-spec-severity.webp",
       "placeholder": "Annotated severity logic",
       "caption": "The severity rules that decide which alerts turn red, orange, or yellow."
      },
      {
       "src": "images/kyron-investigate-wireframe.webp",
       "placeholder": "Investigate flow wireframe",
       "caption": "My wireframe for the new Investigate flow: the spike, its cause, recommendations, then the claims underneath."
      }
     ]
    },
    {
     "label": "07 · Scope",
     "heading": "Point The Agent At The Costliest Claims",
     "body": "<p><strong>I set up the startup's voice AI agent to automatically call on the claims with the largest denied amounts.</strong> The agent already existed. My part was deciding where it should work first, so the most expensive problems got handled before anything else. The dashboard then reports what the agent did and how much money it saved.</p><p>For everything else, I scoped the dashboard to recommend actions instead of taking them. Recommendations earn trust before automation does, and one-click actions were planned for later.</p>",
     "images": [
      {
       "src": "images/kyron-ai-recommendations.webp",
       "placeholder": "AI analysis and recommended action plan",
       "caption": "My note on the spec: eventually users press a button to take these actions, but for now the AI recommends."
      }
     ]
    },
    {
     "label": "08 · ROI Calculator",
     "heading": "How Much Would This Save My Practice?",
     "body": "<p><strong>In discovery interviews with 12+ physicians, the same question kept coming up: how much would this save <em>my</em> practice?</strong> A generic number in a pitch deck wasn't landing. Denial rates vary a lot by specialty, location, and practice size. It was my idea to build a calculator tailored to each practice's own attributes, so physicians could immediately see how much money they would save.</p><p><strong>What I learned presenting it:</strong> my first demo led with how the model worked, and it landed flat. When I led with the physician's own number instead, the conversation changed.</p><p><strong>Grounding the numbers:</strong> physicians would only trust a number they could poke at, so I benchmarked the denial rates against industry and public data before building the model.</p>",
     "bullets": [
      "<strong>The pivot:</strong> from one generic savings estimate to individualized estimates by specialty, state, practice size, and revenue.",
      "<strong>The conversion KPI:</strong> I put the full results behind an email capture, so every engagement became a lead.",
      "<strong>Output range:</strong> $79K to $261K a year, depending on the practice."
     ],
     "table": {
      "head": [
       "Source",
       "What it showed",
       "What it told me about the calculator"
      ],
      "rows": [
       {
        "cells": [
         "<a href=\"https://www.mgma.com/mgma-stat/strategic-improvements-in-your-rcm-to-reduce-your-practices-claim-denials\" target=\"_blank\" rel=\"noopener\">MGMA DataDive 2023</a>",
         "~8% first-submission denial rate for single-specialty practices",
         "Lower bound for smaller practices"
        ]
       },
       {
        "cells": [
         "<a href=\"https://media.bitpipe.com/io_16x/io_164605/item_2612841/2022-revenue-cycle-denials-index.pdf\" target=\"_blank\" rel=\"noopener\">Change Healthcare Denials Index 2022</a>",
         "12% initial denial rate, up to 17% in the Pacific region",
         "Why state is an input"
        ]
       },
       {
        "cells": [
         "<a href=\"https://www.kff.org/private-insurance/issue-brief/claims-denials-and-appeals-in-aca-marketplace-plans-in-2023/\" target=\"_blank\" rel=\"noopener\">KFF, ACA plans 2023</a>",
         "19% in-network denials, 37% out-of-network, varying by state",
         "Why state is an input"
        ]
       },
       {
        "cells": [
         "<a href=\"https://premierinc.com/newsroom/blog/trend-alert-private-payers-retain-profits-by-refusing-or-delaying-legitimate-medical-claims\" target=\"_blank\" rel=\"noopener\">Premier survey</a>",
         "~15% initial denial rate; ~54% of private payer denials overturned on appeal",
         "Recovery is realistic if someone follows up"
        ]
       },
       {
        "cells": [
         "<a href=\"https://journal.ahima.org/page/claims-denials-a-step-by-step-approach-to-resolution\" target=\"_blank\" rel=\"noopener\">AHIMA</a>",
         "~60% of returned claims never resubmitted; ~$25 per appeal",
         "The real problem is follow-through, which is what Kyron's agent automates"
        ]
       }
      ]
     },
     "images": [
      {
       "src": "images/kyron-calculator-inputs.webp",
       "placeholder": "ROI calculator inputs",
       "caption": "Four inputs: practice size, annual revenue, specialty, and state. The long specialty list is what made the estimate feel like it was about <em>their</em> practice."
      },
      {
       "src": "images/kyron-calculator.webp",
       "placeholder": "ROI calculator results",
       "caption": "A sample result for a 6 to 10 provider hematology practice in Connecticut. The full breakdown sits right above the email capture and demo request."
      }
     ]
    },
    {
     "label": "09 · Results",
     "heading": "What Shipped",
     "bullets": [
      "The calculator became live acquisition infrastructure on Kyron's site: <strong>47+ engagements, 4 demo conversions.</strong>",
      "The dashboard redesign shipped, with the voice agent pointed at the costliest claims.",
      "The enterprise deal ultimately didn't close."
     ],
     "images": [
      {
       "svg": "<svg viewBox=\"0 0 760 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Calculator funnel: 47+ engagements, email capture, 4 demos booked.\"><rect x=\"20\" y=\"20\" width=\"720\" height=\"44\" rx=\"3\" style=\"fill:var(--accent)\"/><text x=\"380\" y=\"48\" text-anchor=\"middle\" style=\"font-size:15px;fill:#fff\">47+ physician engagements with the calculator</text><rect x=\"140\" y=\"78\" width=\"480\" height=\"44\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--black);stroke-width:1.2\"/><text x=\"380\" y=\"106\" text-anchor=\"middle\" style=\"font-size:15px;fill:var(--black)\">Email capture to see full results</text><rect x=\"280\" y=\"136\" width=\"200\" height=\"44\" rx=\"3\" style=\"fill:var(--accent-red)\"/><text x=\"380\" y=\"164\" text-anchor=\"middle\" style=\"font-size:15px;fill:#fff\">4 demos booked</text></svg>",
       "caption": "Every engagement went through the email capture, which made it a lead."
      }
     ]
    },
    {
     "label": "10 · Reflection",
     "heading": "What I'd Do Differently",
     "body": "<p><strong>Proxy research got us the right direction, but I'd push harder for direct user sessions.</strong> Even two conversations with the actual operations team before locking the severity thresholds would have made the logic stronger. I'd also simplify the severity model into one system that's easy to explain, because operators need to understand why something is Critical in order to trust it.</p>"
    }
   ]
  }
 },
 {
  "id": "ppg",
  "g": "clinical",
  "tile": "ppg",
  "size": "m",
  "kind": "Wearable sensor",
  "line": "Users preferred comfort over raw signal quality, so we engineered for both.",
  "title": "PPG Wearable",
  "headline": "Users preferred comfort over raw signal quality, so we engineered for both.",
  "sub": "Redesigned a wrist-worn PPG enclosure: 38% faster signal acquisition, stable ~55 mmHg contact pressure, and 5 prototypes from cardboard to TPU/PLA.",
  "detail": {
   "title": "PPG Wearable",
   "eyebrow": "Wearable Hardware · Human Factors · Validation",
   "what": "A redesigned <strong>wrist-worn PPG enclosure</strong> for the PROBE Lab that keeps the sensor pressed <strong>evenly against the skin</strong> so it can read a clean pulse signal.",
   "problem": "How do you keep <strong>stable sensor contact</strong> for a good signal while making the device <strong>comfortable enough to actually wear</strong>, without breaking the flex PCB inside?",
   "tldr": "PPG sensors need <strong>consistent skin contact</strong> to get a clean signal, but tight devices are uncomfortable and folding the flex PCB can damage it. We turned client feedback into <strong>five design requirements</strong>, used a <strong>weighted decision matrix</strong> to choose a watch form (4.42 out of 5), and went through <strong>5 prototypes from cardboard to TPU/PLA</strong>. The final enclosure held contact pressure stable at <strong>~55 mmHg</strong> and <strong>cut signal acquisition time 38%</strong>, from 7m 28s to 4m 37s.",
   "meta": [
    {
     "label": "Role",
     "value": "Design Engineer. I developed the initial enclosure concepts around controlled PCB bending and pressure distribution"
    },
    {
     "label": "Timeline",
     "value": "8 weeks"
    },
    {
     "label": "Team",
     "value": "Mira Bhandari and Yuki Zhang, with TA Evy Hwangbo; client: the PROBE Lab"
    },
    {
     "label": "Tools",
     "value": "CAD, resin and FDM 3D printing (TPU, PLA)"
    }
   ],
   "stats": [
    {
     "num": "38%",
     "label": "Faster signal acquisition",
     "style": "accent"
    },
    {
     "num": "55 mmHg",
     "label": "Stable contact pressure",
     "style": "red"
    },
    {
     "num": "5",
     "label": "Prototype iterations",
     "style": "accent"
    }
   ],
   "slides": [
    {
     "label": "01 · Context",
     "heading": "Signal Quality Versus Wearability",
     "body": "<p><strong>A PPG sensor reads your pulse by shining light into the skin, and it only works well with steady, even contact.</strong> The PROBE Lab's original device struggled to hold that contact, and its flex PCB was at risk of damage every time it folded. The device also had to be comfortable enough for outpatient use, which pulls in the opposite direction from pressing a sensor hard into someone's wrist.</p>",
     "images": [
      {
       "src": "images/ppg-hero.webp",
       "placeholder": "Final PPG wearable",
       "caption": "The final enclosure on the wrist, and the waveform improvement from more consistent skin contact."
      }
     ]
    },
    {
     "label": "02 · Requirements",
     "heading": "From Client Feedback To Five Requirements",
     "body": "<p><strong>We synthesized early client feedback and user observations through affinity mapping and a difficulty versus importance analysis.</strong> Five requirements came out of it: contact pressure, wearable stability, modularity, manufacturability, and long-term comfort.</p>",
     "images": [
      {
       "src": "images/ppg-requirements.webp",
       "placeholder": "Requirements and decision matrix",
       "caption": "Affinity mapping and difficulty versus importance, turned into requirements and a weighted decision matrix."
      }
     ]
    },
    {
     "label": "03 · Choosing The Form",
     "heading": "Why A Watch Beat A Cuff",
     "body": "<p><strong>We weighted comfort and contact pressure highest (0.20 each),</strong> because the device had to keep signal quality while staying wearable for outpatient use. Then we scored four form factors from 1 to 5.</p>",
     "table": {
      "head": [
       "Form factor",
       "Where it won",
       "Where it lost",
       "Weighted score"
      ],
      "rows": [
       {
        "chosen": true,
        "cells": [
         "Watch",
         "Comfort, aesthetics, usability (5 each)",
         "Contact pressure was a 4, not a 5",
         "4.42"
        ]
       },
       {
        "cells": [
         "Cuff",
         "Best contact pressure and stability (5 each)",
         "Comfort, aesthetics, usability (2 each)",
         "3.26"
        ]
       },
       {
        "cells": [
         "Finger",
         "Solid contact pressure and stability",
         "Modularity (2)",
         "3.22"
        ]
       },
       {
        "cells": [
         "External brace",
         "Good contact pressure and stability",
         "Comfort, manufacturability, usability (2 each)",
         "2.80"
        ]
       }
      ]
     }
    },
    {
     "label": "04 · Flex PCB",
     "heading": "Designing Around A 0.43 mm Bend",
     "body": "<p><strong>To keep the flex PCB from breaking during movement and folding, I developed the first enclosure concepts around controlled bending and pressure distribution.</strong> The minimum bend radius was calculated at 0.43 mm, and we designed the enclosure around a safer 2.5 mm rod radius that PLA could actually print. A bend-bar mechanism kept the fold safe while letting the enclosure stay compact and wrist-conforming. Yuki specialized in turning these concepts into CAD models.</p>",
     "images": [
      {
       "src": "images/ppg-flex-pcb.webp",
       "placeholder": "Flex PCB engineering",
       "caption": "Bend radius math, fold diagrams, and the first CAD with the bend-radius rod."
      }
     ]
    },
    {
     "label": "05 · Iteration",
     "heading": "Cardboard To TPU/PLA",
     "body": "<p><strong>Each prototype answered one question and raised the next.</strong> Our resin prototypes introduced a dual-encapsulation system and a hinge closure, but they were too bulky and hard to manufacture reliably. We moved to a single enclosure with internal extrusions that press the PCB down toward the skin, then refined the CAD to shrink the battery compartment, clean up wire routing, strengthen the strap attachment, and conform better to the wrist.</p>",
     "images": [
      {
       "src": "images/ppg-iterations.webp",
       "placeholder": "Prototype progression",
       "caption": "Cardboard form factor, resin double encapsulation, single encapsulation, TPU, and the final TPU/PLA design."
      }
     ]
    },
    {
     "label": "06 · Validation",
     "heading": "55 mmHg Contact, 38% Faster Acquisition",
     "body": "<p><strong>We benchmarked the new enclosure against the PROBE Lab's original device using infrared channel C21.</strong> It held contact pressure stable at about 55 mmHg and cut signal acquisition time from 7m 28s to 4m 37s. Feedback from the PROBE Lab team throughout made the direct comparison possible.</p>",
     "images": [
      {
       "src": "images/ppg-validation.webp",
       "placeholder": "Engineering validation",
       "caption": "Original versus new waveforms, compared against a literature reference, with the force measurement points."
      }
     ]
    },
    {
     "label": "07 · User Testing",
     "heading": "Testing What People Would Actually Wear",
     "body": "<p><strong>We ran two usability tests on comfort, stability, and pressure.</strong> The standard watch strap beat the fine-adjustment strap on every measure. The pad test was closer: hydrogel scored slightly higher on stability, but participants preferred silicone for comfort and a more familiar wearable feel.</p>",
     "images": [
      {
       "src": "images/ppg-user-testing.webp",
       "placeholder": "Usability testing",
       "caption": "Hydrogel versus silicone pads, and fine-adjustment versus standard watch strap."
      }
     ]
    },
    {
     "label": "08 · Reflection",
     "heading": "What I'd Do Differently",
     "body": "<p><strong>The biggest lesson was that comfort and signal quality aren't a tradeoff you pick once.</strong> The cuff had the best contact pressure on paper, but nobody would wear it for long. Next time I'd test with more participants and for longer wear sessions that look like real outpatient use, since a few minutes on the wrist doesn't show whether it stays comfortable all day.</p>"
    }
   ]
  }
 },
 {
  "id": "hip",
  "g": "engineering",
  "tile": "hip1",
  "size": "s",
  "kind": "Implant design, CAD and FEA",
  "line": "Hip implants are built for older patients. This one is for a 20-year-old athlete.",
  "title": "Hip Replacement",
  "headline": "Hip implants are built for older, less active patients. A 20-year-old athlete needs something different.",
  "sub": "A hip joint replacement designed around a college athlete: personas, journey mapping, 4 rounds of sketches and prototypes per person, CAD, FEA load testing, and a redesign from user feedback.",
  "detail": {
   "title": "Hip Joint Replacement",
   "eyebrow": "Biomedical Design · CAD / FEA · Human-Centered Design",
   "what": "A <strong>hip joint replacement</strong> designed for <strong>young, athletic patients</strong>, a group most implants aren't built for.",
   "problem": "How do you design a hip that handles <strong>high-intensity training</strong> and long days of sitting and walking, while helping the patient <strong>recover fast</strong>, physically and emotionally?",
   "tldr": "We evaluated <strong>8 personas</strong> and chose Yammy, a <strong>20-year-old college soccer player</strong> with post-traumatic arthritis. Her journey map showed pain in everyday moments, not just on the field. We narrowed ideas to <strong>four needs</strong>: quick recovery, enhanced mobility, durability, and emotional recovery. The final design pairs a <strong>dual mobility system</strong> and a porous cementless stem with <strong>Bluetooth sensors and a recovery app</strong>. We validated it with <strong>FEA load testing</strong> and <strong>revised the CAD</strong> based on user feedback.",
   "meta": [
    {
     "label": "Role",
     "value": "Design engineer on a team of 4"
    },
    {
     "label": "Team",
     "value": "Momo, Brandon, Orson, and me"
    },
    {
     "label": "Process",
     "value": "Discover, Define, Ideate, Prototype, Test, Evolve"
    },
    {
     "label": "Tools",
     "value": "Fusion 360 (CAD and FEA), MATLAB, Uizard"
    }
   ],
   "stats": [
    {
     "num": "8",
     "label": "Personas evaluated",
     "style": "accent"
    },
    {
     "num": "4",
     "label": "Core user needs",
     "style": "red"
    },
    {
     "num": "$11,200",
     "label": "Bill of materials",
     "style": "accent"
    }
   ],
   "slides": [
    {
     "label": "01 · Context",
     "heading": "An Unmet Need In Hip Replacements",
     "body": "<p><strong>Most hip replacements are designed for older, less active patients.</strong> Young athletes need a joint that restores full range of motion, holds up to high-intensity activity, lasts long enough to avoid re-surgery, recovers fast, and doesn't squeak.</p>"
    },
    {
     "label": "02 · Choosing A User",
     "heading": "Meet Yammy",
     "body": "<p><strong>We mapped 4 given personas and created 4 of our own, then used a weighted decision matrix to choose.</strong> We picked Yammy, a 20-year-old college soccer player with post-traumatic arthritis from a hip injury. She needs to train at high intensity but also sit through long classes and walk across campus. She's flat-footed, so one hip sits higher than the other, and she doesn't want reminders of her injury like squeaking or scarring.</p>",
     "images": [
      {
       "src": "images/hip-personas.webp",
       "placeholder": "Personas",
       "caption": "The four personas we created, mapped by recovery speed and cost."
      },
      {
       "src": "images/hip-yammy.webp",
       "placeholder": "Yammy persona",
       "caption": "Why the team chose Yammy, in each of our words."
      }
     ]
    },
    {
     "label": "03 · Journey Map",
     "heading": "The Pain Is In The Everyday Moments",
     "body": "<p><strong>Mapping one day in Yammy's life showed the injury affects far more than soccer.</strong> Getting out of bed, walking to lunch, sitting through class, studying, and even showering were all painful. The emotional side came through too: embarrassment when people offered help, and sadness watching teammates come back from practice without her.</p>",
     "images": [
      {
       "src": "images/hip-journey.webp",
       "placeholder": "Journey map",
       "caption": "A day in Yammy's life, from 8am to 10pm."
      }
     ]
    },
    {
     "label": "04 · Ideation",
     "heading": "Worst Ideas, Biomimicry, And Systems Thinking",
     "body": "<p><strong>We used several ideation methods to get past obvious answers:</strong> a worst-ideas round, idea cards, biomimicry, and systems thinking. Then each of us sketched and built our own low-fidelity prototypes.</p>",
     "images": [
      {
       "src": "images/hip-sketches.webp",
       "placeholder": "Anika's sketches",
       "caption": "My sketches."
      },
      {
       "src": "images/hip-lofi.webp",
       "placeholder": "Low-fidelity prototypes",
       "caption": "My low-fidelity prototypes."
      }
     ]
    },
    {
     "label": "05 · Prioritizing",
     "heading": "Four Needs, Ranked By Feasibility And Function",
     "body": "<p><strong>We grouped ideas under four needs: quick recovery, enhanced mobility, durability, and emotional recovery.</strong> Then we plotted them on feasibility versus functionality for Yammy to decide what made the final design.</p>",
     "images": [
      {
       "src": "images/hip-needs.webp",
       "placeholder": "What Yammy needs",
       "caption": "Ideas grouped by Yammy's four needs."
      }
     ]
    },
    {
     "label": "06 · Final Design",
     "heading": "What Made The Cut",
     "table": {
      "head": [
       "Design choice",
       "Need it addresses"
      ],
      "rows": [
       {
        "cells": [
         "Tapered cementless stem with diamond-shaped porosity and grooves",
         "Durability and quick recovery, by encouraging bone growth"
        ]
       },
       {
        "cells": [
         "Bone growth serum on the cup",
         "Quick recovery"
        ]
       },
       {
        "cells": [
         "Larger ball head and a dual mobility system",
         "Enhanced mobility, with extra stability against dislocation"
        ]
       },
       {
        "cells": [
         "Metal components with a titanium nitride coating",
         "Durability"
        ]
       },
       {
        "cells": [
         "Bluetooth sensors and an app connected to parents, coaches, and doctors",
         "Emotional recovery and personalized recovery plans"
        ]
       }
      ]
     },
     "body": "<p><strong>Before designing, we used MATLAB to analyze the forces acting on an existing prosthetic,</strong> then built our CAD and a high-fidelity prototype. The bill of materials came to $11,200 across six components.</p>",
     "images": [
      {
       "src": "images/hip-matlab.webp",
       "placeholder": "MATLAB analysis",
       "caption": "MATLAB analysis of forces on a known prosthetic."
      },
      {
       "src": "images/hip-final-cad.webp",
       "placeholder": "Final CAD",
       "caption": "The final CAD."
      },
      {
       "src": "images/hip-prototype.webp",
       "placeholder": "High-fidelity prototype",
       "caption": "The high-fidelity prototype."
      }
     ]
    },
    {
     "label": "07 · Testing",
     "heading": "FEA Load Testing",
     "body": "<p><strong>We ran finite element analysis in Fusion 360 to see how the design handled load</strong> and where stress concentrated in the stem and cup.</p>",
     "images": [
      {
       "src": "images/hip-fea-setup.webp",
       "placeholder": "FEA setup",
       "caption": "The load test setup."
      },
      {
       "src": "images/hip-fea-results.webp",
       "placeholder": "FEA results",
       "caption": "FEA results across load cases."
      }
     ]
    },
    {
     "label": "08 · Evolve",
     "heading": "Redesigning From User Feedback",
     "body": "<p><strong>User testing surfaced concerns we hadn't designed for.</strong></p>",
     "bullets": [
      "<strong>Bone growth:</strong> make the top of the cup more porous, which we did in the revised CAD.",
      "<strong>Sensors:</strong> the Bluetooth sensors needed to be bigger and more visible to actually work, so we added them around the cup's surface and rim.",
      "<strong>Emotional recovery:</strong> use the app for the mental side of recovery, not just the physical.",
      "<strong>Other users:</strong> make the head adjustable for patients who aren't Yammy."
     ],
     "images": [
      {
       "src": "images/hip-revised-cad.webp",
       "placeholder": "Revised CAD",
       "caption": "The revised CAD: a porous cup top and visible sensors."
      },
      {
       "src": "images/hip-revised-model.webp",
       "placeholder": "Revised model",
       "caption": "The revised physical model."
      }
     ]
    },
    {
     "label": "09 · The Bigger System",
     "heading": "An App For Patients, Doctors, And Manufacturers",
     "body": "<p><strong>The sensors only matter if the data goes somewhere useful.</strong> We designed HippyHappy, an app that takes data from the implant and serves patients, healthcare providers, and manufacturers. It builds a community of patients supporting each other, improves communication between patients and doctors, and gives manufacturers real feedback to shorten the design cycle for future implants.</p>",
     "images": [
      {
       "src": "images/hip-app.webp",
       "placeholder": "App concept",
       "caption": "The app concept, visualized with Uizard."
      }
     ]
    },
    {
     "label": "10 · Reflection",
     "heading": "What I'd Do Differently",
     "body": "<p><strong>Designing for one specific person made every decision sharper,</strong> but user testing showed the tradeoff: a design built for Yammy may not fit other patients. Next time I'd test with a second persona earlier, and I'd validate the sensor and app idea with clinicians before adding it, since it drove a lot of the design.</p>"
    }
   ]
  }
 },
 {
  "id": "happyheels",
  "g": "engineering",
  "tile": "heels",
  "size": "s",
  "kind": "Sports medicine hardware",
  "line": "83% of fencers reported heel pain. I designed a custom heel cup they can fit at home.",
  "title": "HappyHeels",
  "headline": "83% of fencers reported heel pain. Most products optimized for cushioning, not at home, affordable and customized heel confinement.",
  "sub": "Built through athlete interviews, podiatrist consultations, biomechanical literature review, retailer analysis, Amazon competitor review, and iterative prototyping.",
  "detail": {
   "title": "HappyHeels",
   "eyebrow": "Consumer Hardware · Sports Medicine · Athlete Research",
   "desc": "HappyHeels started with a clear user contradiction: fencers needed heel support, but existing products either fit poorly, felt bulky, or cost too much. The final direction moved away from generic cushioning and toward individualized heel confinement.",
   "stats": [
    {
     "num": "16",
     "label": "Fencers interviewed",
     "style": "accent"
    },
    {
     "num": "67-94%",
     "label": "Estimated pain reduction",
     "style": "red"
    },
    {
     "num": "4",
     "label": "Athlete practice testers",
     "style": ""
    },
    {
     "num": "6",
     "label": "Podiatrists consulted",
     "style": ""
    }
   ],
   "slides": [
    {
     "label": "Slide 01 · Research",
     "heading": "The Research Was Bigger Than the Prototype",
     "body": "Interviewed competitive fencers experiencing plantar fasciitis and chronic heel pain. Consulted six podiatrists about orthotics, heel confinement, sizing, and athlete-specific loading patterns. Analyzed retailer demand, Amazon review velocity, and biomechanical literature comparing gel heel pads against contoured heel cups. The core finding was clear: athletes were not rejecting heel support. They were rejecting bulky, poorly fitted support that disrupted movement.",
     "bullets": [
      "83% of fencers reported some degree of heel pain.",
      "100% of fencers who switched to gel heel cups reported bulk or discomfort.",
      "One athlete physically cut a gel heel cup so it would fit inside a fencing shoe.",
      "Plastic heel cups reduced heel pad stiffness by 55.5% in literature reviewed.",
      "Custom-molded confinement repeatedly outperformed generic cushioning."
     ],
     "image": "images/happyheelsimage1.webp",
     "img": "HappyHeels research synthesis board"
    },
    {
     "label": "Slide 02 · Prototyping",
     "heading": "From Heel Scan to Physical Prototype",
     "body": "Scanned athlete heels using iOS 3D scanning workflows, translated scans into Blender CAD geometry, and tested PLA, TPU, nylon, EVA, polyethylene, and molded thermoplastics. Early prototypes failed because adding soft cushioning made the cup bulkier, reduced confinement, and created instability during fencing lunges.",
     "bullets": [
      "Prototype 1 failed after 10 minutes of fencing because it was too bulky to move in.",
      "Heel sliding created instability during quick directional movement.",
      "Nylon prototypes were accurate but too stiff for comfortable sport use.",
      "Molded thermoplastic versions fit better but curled at the edges.",
      "Final direction focused on moldable rigid confinement rather than soft cushioning."
     ],
     "image": "images/happyheelimage3.webp",
     "img": "HappyHeels prototype timeline"
    },
    {
     "label": "Slide 03 · Strategy",
     "heading": "The Market Gap Became the Strategy",
     "body": "The strongest clinical products were expensive custom orthotics. The most accessible products were generic gel inserts that athletes found bulky and unreliable. HappyHeels positioned itself between those extremes through individualized fit, athlete-specific geometry, and moldable materials that could be customized at home.",
     "bullets": [
      "Most heel cup products marketed shock absorption without explaining the biomechanics.",
      "Retailer research showed low differentiation across current heel cup products.",
      "Tuli's and Dr. Scholl's dominated visibility despite limited customization.",
      "The product concept used hot water molding for direct-to-athlete customization.",
      "Future roadmap included multiple stiffnesses, heights, and sport-specific variants."
     ],
     "image": "images/happyheelsimage4.webp",
     "img": "HappyHeels market positioning map"
    }
   ]
  }
 },
 {
  "id": "digicam",
  "g": "engineering",
  "tile": "cam",
  "size": "s",
  "kind": "Camera hardware to software",
  "line": "Every filter app does disposable cameras. This one recreates a specific digital camera.",
  "title": "Digicam Filter App",
  "headline": "Every filter app does disposable cameras. No one owns a specific digital camera model.",
  "sub": "Started as a phone case with a built-in camera lens, pivoted to software after reviewing 10 competing products, and built a 5-stage pipeline that recreates the Canon G7X Mark II look.",
  "detail": {
   "title": "Digicam Filter App",
   "eyebrow": "Consumer Product · Market Research · Pivot",
   "what": "A way to get the <strong>Canon G7X Mark II look</strong> from the phone you already carry.",
   "problem": "People want the <strong>digicam aesthetic</strong> without carrying a camera, and existing filter apps copy <strong>disposable film</strong>, not a specific digital camera.",
   "tldr": "I started with <strong>hardware</strong>: a phone case with a camera lens built in. Reviewing existing attachments showed users hated the <strong>lag, Wi-Fi pairing, fragility, and bulk</strong>, and that if you have to carry something camera-sized, you might as well carry a camera. So I <strong>pivoted to software</strong>: a filter built around one specific camera, which no app was doing. I built a <strong>5-stage editing pipeline</strong> tuned against real G7X photos, with a plan to sell it for <strong>$2.99 a month</strong>.",
   "meta": [
    {
     "label": "Role",
     "value": "Founder. I did the market research, concept design, and data strategy, and built the editing pipeline"
    },
    {
     "label": "Timeline",
     "value": "Summer 2025 (hardware concept) to spring 2026 (software pipeline)"
    },
    {
     "label": "Target user",
     "value": "College students, mostly women 18 to 24, who want the Y2K digicam look"
    }
   ],
   "stats": [
    {
     "num": "10",
     "label": "Competing products reviewed",
     "style": "accent"
    },
    {
     "num": "5",
     "label": "Pipeline stages",
     "style": "red"
    },
    {
     "num": "$2.99",
     "label": "Target monthly price",
     "style": "accent"
    }
   ],
   "slides": [
    {
     "label": "01 · Context",
     "heading": "Everyone Wants The G7X Look",
     "body": "<p><strong>The Canon G7X Mark II has a recognizable Y2K look that's all over TikTok and Instagram.</strong> People constantly ask &ldquo;what camera did you use?&rdquo; under photos, but most college students don't want to buy and carry a separate camera just to get it.</p>"
    },
    {
     "label": "02 · First Idea",
     "heading": "A Phone Case That's Also A Camera",
     "body": "<p><strong>My first concept was hardware:</strong> a phone case with a real camera lens built in, so your phone would look and feel like a digicam. I sketched it, mocked it up, and made rough 3D renders. One early idea was to sell the case and the camera module separately.</p>",
     "images": [
      {
       "src": "images/digicam-sketches.webp",
       "placeholder": "Concept sketches",
       "caption": "Early sketches of the camera case."
      },
      {
       "src": "images/digicam-case-mockup.webp",
       "placeholder": "Case mockup",
       "caption": "A mockup of the case on a phone."
      },
      {
       "src": "images/digicam-case-renders.webp",
       "placeholder": "3D concept renders",
       "caption": "Rough 3D renders of the concept."
      }
     ]
    },
    {
     "label": "03 · Research",
     "heading": "What Users Said About Camera Attachments",
     "body": "<p><strong>Before building anything, I reviewed what already existed and read hundreds of reviews.</strong></p>",
     "table": {
      "head": [
       "Product",
       "What it does",
       "What users said"
      ],
      "rows": [
       {
        "cells": [
         "Clip-on lens kits (Neewer, $39.99; Apexel)",
         "Wider angle or macro",
         "Easy and cheap, but doesn't change the color or image quality"
        ]
       },
       {
        "cells": [
         "Ulanzi MagSafe grip",
         "Bluetooth shutter and grip",
         "Feels like a camera, but the phone is still the camera"
        ]
       },
       {
        "cells": [
         "Sony QX100 ($323) and QX10 ($178)",
         "A real camera that attaches to your phone",
         "Wi-Fi pairing failures, lag, fragile, no flash, drains the phone battery"
        ]
       },
       {
        "cells": [
         "Camera-body concept (Reddit)",
         "A camera body you mount your phone into",
         "Nearly the size and price of a real camera, and less reliable"
        ]
       }
      ]
     },
     "quote": "&ldquo;By the time I get the camera ready, the opportunity is gone.&rdquo; Sony QX10 reviewer"
    },
    {
     "label": "04 · The Pivot",
     "heading": "People Wanted The Look, Not The Hardware",
     "body": "<p><strong>The reviews all pointed the same way: people wanted the look and the convenience of their phone, and hardware kept getting in the way.</strong> So I dropped the case and moved to software.</p>",
     "table": {
      "head": [
       "Option",
       "What it gives users",
       "What it costs"
      ],
      "rows": [
       {
        "cells": [
         "Camera case (hardware)",
         "The feel of a real camera",
         "Bulk, cost, manufacturing, and breaks every time phones change shape"
        ]
       },
       {
        "cells": [
         "Generic retro filter",
         "Easy to build",
         "Crowded market with a clear leader already"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "A filter for one specific camera",
         "The exact look people are asking for, on the phone they already have",
         "Only as good as how closely it matches the real camera"
        ]
       }
      ]
     }
    },
    {
     "label": "05 · Market Gap",
     "heading": "Crowded Category, One Open Niche",
     "body": "<p><strong>Filter apps are popular, but they compete on disposable film.</strong> Dazz Cam is well liked because it's easy and affordable ($20 to unlock everything), and Tezza and Huji are close behind. Lightroom works too, but you have to pay and edit every photo yourself. None of them credibly recreate one specific digital camera model, and that's the positioning.</p>"
    },
    {
     "label": "06 · Data Strategy",
     "heading": "Two Ways To Get Reference Photos",
     "body": "<p><strong>Matching a specific camera takes real photos from that camera.</strong> I planned two approaches and started with the faster one.</p>",
     "table": {
      "head": [
       "Approach",
       "How",
       "Tradeoff"
      ],
      "rows": [
       {
        "chosen": true,
        "cells": [
         "Unpaired (used for the prototype)",
         "Collect G7X photos from Flickr and photo-sharing apps, plus my own",
         "Fast and free, but the photos don't match iPhone shots of the same scene"
        ]
       },
       {
        "cells": [
         "Paired (next step)",
         "Rig a rented G7X to an iPhone, and pay 5 to 10 photographers $25 per 100 photos",
         "Much more accurate, but costs money and time"
        ]
       }
      ]
     }
    },
    {
     "label": "07 · The Pipeline",
     "heading": "5 Tunable Editing Stages",
     "body": "<p><strong>An iPhone photo goes through five stages that undo what makes phone photos look like phone photos:</strong> reverse sharpening, reverse HDR, color grading, focal length compression, and flash simulation. Each stage is tunable, and I compared the output against real G7X photos to get the look right.</p>",
     "images": [
      {
       "src": "images/digicam-compare.webp",
       "placeholder": "Three-way comparison",
       "caption": "iPhone original, the G7X filter, and a real G7X photo for reference."
      },
      {
       "src": "images/digicam-daylight-1.webp",
       "placeholder": "Daylight comparison",
       "caption": "Daylight test: original on the left, filter on the right."
      },
      {
       "src": "images/digicam-daylight-2.webp",
       "placeholder": "Daylight comparison",
       "caption": "The same look holding up across a second shot."
      }
     ]
    },
    {
     "label": "08 · Business Model",
     "heading": "The Look Is The Moat",
     "bullets": [
      "<strong>Pricing:</strong> $2.99 a month, below Prequel's $3.99.",
      "<strong>Moat:</strong> a curated reference set for one specific camera is hard for competitors to copy.",
      "<strong>Branding:</strong> Canon owns the G7X trademark, so the app describes the look without using Canon's name.",
      "<strong>Long term:</strong> possible acquirers include Adobe (Lightroom), VSCO, and Snap."
     ]
    },
    {
     "label": "09 · Reflection",
     "heading": "What I'd Do Differently",
     "body": "<p><strong>The research saved me from building the wrong thing.</strong> The hardware concept looked great in sketches, but reviews of real products showed the problems I would have run into. Next, I'd test willingness to pay with a small group of target users before building more, and collect paired photos to make the match closer.</p>"
    }
   ]
  }
 },
 {
  "id": "fitted",
  "g": "startups",
  "tile": "fit1",
  "size": "m",
  "kind": "Consumer AI app",
  "line": "Closet apps feel like a chore. I made logging a side effect of posting your outfit.",
  "link": [
   "View demo",
   "https://fitted-taupe.vercel.app/"
  ],
  "title": "Fitted",
  "headline": "Closet apps die because logging clothes feels like a chore. I made logging a side effect of posting your outfit.",
  "sub": "A full-stack social closet app I designed, scoped and built solo. Post an outfit and AI finds every piece, links you to where to buy it, and tracks what you actually wear. Mockups, a testing plan with defined metrics, and a live deployed app.",
  "detail": {
   "title": "Fitted",
   "eyebrow": "Consumer AI · Social · Design + Product Management",
   "what": "A <strong>social closet app</strong>: post your outfit, and <strong>AI finds each piece, links where to buy it, and tracks wears</strong>.",
   "problem": "How do you get people to build a digital closet when <strong>photographing every item feels like homework</strong>, and keep them coming back?",
   "tldr": "I started with a <strong>cartoon-avatar closet game</strong>, stress-tested it on retention, and moved to a simpler bet: <strong>make the OOTD post the logging step</strong>. I designed the screens, wrote the product plan, defined <strong>two experiments with metrics</strong>, and built and deployed the app. A walkthrough of the first prototype fed straight back into the design. <strong>User testing hasn't run yet</strong>, so this page shows decisions and a plan, not results.",
   "meta": [
    {
     "label": "Role",
     "value": "Solo: product, design and build"
    },
    {
     "label": "Stack",
     "value": "Supabase backend, Gemini and OpenAI image APIs, deployed on Vercel. Built with Claude Code and Cursor."
    },
    {
     "label": "Status",
     "value": "Live app deployed. Testing planned, not yet run."
    },
    {
     "label": "Live",
     "value": "<a href=\"https://fitted-taupe.vercel.app/\" target=\"_blank\" rel=\"noopener\">fitted-taupe.vercel.app</a>"
    }
   ],
   "stats": [
    {
     "num": "1",
     "label": "Person: design, PM and build",
     "style": "accent"
    },
    {
     "num": "2",
     "label": "Experiments designed, with metrics",
     "style": "red"
    },
    {
     "num": "3",
     "label": "Planned rollout stages",
     "style": "accent"
    }
   ],
   "slides": [
    {
     "label": "01 · The Problem",
     "heading": "Getting Dressed Has No Memory",
     "body": "<p><strong>Every morning is the same decision, and nothing remembers the last one.</strong> Digital closet apps try to fix that, but they ask for the one thing nobody wants to do: photograph every item you own. The question I kept asking: how do you get a useful closet without a chore?</p>"
    },
    {
     "label": "02 · First Idea",
     "heading": "A Closet That Is A Game",
     "body": "<p><strong>My first concept turned your closet into a cartoon-avatar game.</strong> Fortnite-style rotating shop, a seasonal pass for logging outfits, and unlocks for uploading items. It was fun on paper. Then I tested it against my own hardest question: <em>at some point someone is going to get annoyed checking an app.</em> Novelty alone doesn't hold people for weeks.</p>"
    },
    {
     "label": "03 · The Pivot",
     "heading": "Make Logging A Side Effect",
     "quote": "&ldquo;Is the social part or the outfit part more important?&rdquo;",
     "body": "<p><strong>I narrowed to one bet: people already post outfits, so let the post build the closet.</strong> Post your OOTD, and the app does the rest: it finds each piece, adds it to your closet, and tracks cost per wear. Friends, recommendations and borrowing sit on top of that loop instead of replacing it.</p>"
    },
    {
     "label": "04 · Design",
     "heading": "Mockups Before Code",
     "body": "<p><strong>I mocked every core screen first and marked them up before building.</strong> The feed shows the outfit and every piece in it, each with a link and price. The closet is a rack you can scan, with wears and cost per wear on the stats tab. Outfit maker lets you swap pieces and layer.</p>",
     "images": [
      {
       "src": "images/10-fitted-s2.webp",
       "placeholder": "Feed",
       "caption": "Feed: the outfit, then each piece, one tap from buying it."
      },
      {
       "src": "images/11-fitted-s7.webp",
       "placeholder": "Closet",
       "caption": "Closet and stats: your most-worn pieces and cost per wear."
      },
      {
       "src": "images/12-fitted-s8.webp",
       "placeholder": "Outfit maker",
       "caption": "Outfit maker: swap tops and bottoms, shuffle, or style it."
      }
     ]
    },
    {
     "label": "05 · Walkthrough Feedback",
     "heading": "What The First Prototype Taught Me",
     "body": "<p><strong>I walked through the first prototype and wrote down every friction point.</strong> These are observations from that walkthrough, not formal test results.</p>",
     "bullets": [
      "<strong>Size onboarding:</strong> make it a quick quiz with multi-select sizes, not a form. Fun, not a chore.",
      "<strong>Waiting:</strong> processing has to feel short, and the wording should say we're working on your outfit. Let people leave and notify them (think Strava kudos).",
      "<strong>Consistency:</strong> generated images had different heights, and hanger images were not aligned or facing the same way.",
      "<strong>Accuracy:</strong> an item shot off-body got included, and a two-piece set was read as one dress."
     ],
     "images": [
      {
       "src": "images/9-fitted-s14.webp",
       "placeholder": "Post a fit",
       "caption": "Post a fit: the flow after the feedback. Caption, pieces found, confirm, done."
      }
     ]
    },
    {
     "label": "06 · Key Decision",
     "heading": "Match To The Real Product, Then Generate",
     "body": "<p><strong>Generating a clothing image straight from the user's photo produced the errors above.</strong> My fix: run an image search first, match the piece to a real product listing, ask the user to confirm, then generate from the listing. That swaps hallucinated pieces for real ones and attaches a link and price.</p>",
     "table": {
      "head": [
       "Option",
       "What it gives users",
       "What it costs"
      ],
      "rows": [
       {
        "cells": [
         "Generate from the user's photo",
         "Fast, no extra steps",
         "Wrong lengths, off-body items, sets read as dresses"
        ]
       },
       {
        "cells": [
         "Ask for every size and detail up front",
         "Better fit data",
         "Back to the chore I was removing"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "Match to a real listing, confirm, then generate",
         "Accurate piece, link and price",
         "Extra confirm step and a fallback for thrifted items"
        ]
       }
      ]
     }
    },
    {
     "label": "07 · The PM Plan",
     "heading": "Two Experiments, Defined Before Launch",
     "body": "<p><strong>I wrote the test plan before inviting anyone.</strong> Each experiment has its own behavior metrics, so I can tell which half of the product matters.</p>",
     "bullets": [
      "<strong>Experiment A, social:</strong> post and follow friends. Measure post frequency, views of others' outfits, friends invited, and return rate.",
      "<strong>Experiment B, closet:</strong> automatic closet building. Measure outfits uploaded, closet checks, suggestion requests, and how useful people find them.",
      "<strong>Rollout, planned in three stages:</strong> a private alpha (10 to 20 people) to see if anyone wants it, a campus beta (50 to 100) to see if it spreads, then a broader beta. Challenge users who post for a week are separated from those who keep posting after.",
      "<strong>Interview and test questions written:</strong> what made you open it, what almost stopped you from posting, and what you would miss if it disappeared."
     ]
    },
    {
     "label": "08 · Business",
     "heading": "How It Could Make Money",
     "body": "<p><strong>Money comes from the thing that already makes the app useful: links to buy.</strong> Matched listings carry affiliate links. Small-business highlights and limited-time boutique drops are a second path, and creators are a way in. None of this is live yet.</p>"
    },
    {
     "label": "09 · Build",
     "heading": "Shipped It Myself",
     "body": "<p><strong>I built the full stack and deployed it.</strong> Supabase for the backend, Gemini and OpenAI image APIs for identifying and illustrating each piece, and Vercel for hosting, built with Claude Code and Cursor.</p>",
     "images": [
      {
       "src": "images/8-fitted-s12.webp",
       "placeholder": "Closet",
       "caption": "The closet screen the build is based on."
      }
     ]
    },
    {
     "label": "10 · What's Next",
     "heading": "Run The Alpha, Then Decide",
     "body": "<p><strong>Next is the private alpha, and the metrics decide what gets built.</strong> If Experiment A wins, I double down on social. If B wins, I invest in recommendations and the matching model. Because I'm studying abroad in Madrid in spring 2027, the plan leans on remote testing and server-side tracking rather than in-person sessions.</p>"
    }
   ]
  }
 },
 {
  "id": "round1",
  "g": "startups",
  "tile": "r1",
  "size": "m",
  "kind": "AI interview practice",
  "line": "Students didn't need another script. They needed to sound like themselves.",
  "title": "Round1",
  "headline": "Students didn't need another rehearsed script. They needed to sound like themselves.",
  "sub": "Built through 21 student interviews on campus, expert conversations, a mid-project pivot, and a full Figma prototype. Won Innovation Dojo, Brown's startup incubator competition.",
  "detail": {
   "title": "Round1",
   "eyebrow": "Consumer AI · User Research · 0→1 Product",
   "what": "An <strong>AI behavioral interview prep tool</strong> that helps students present their <strong>authentic self</strong> through a <strong>resume drop</strong>, <strong>tailoring to the jobs they want</strong>, and a <strong>personality-style communication test</strong>.",
   "problem": "Qualified students were losing interviews on <strong>how they said it</strong>, not what they had done, and existing tools only trained <strong>rehearsed answers</strong>.",
   "tldr": "Our first Figma prototype tracked tone and eye contact against an AI interviewer, but <strong>tools like that already existed</strong>. I sat outside the Nelson Center for Entrepreneurship and interviewed <strong>21 students</strong> about how they actually prepared, and almost everyone did the same thing: <strong>wrote their answers in a Google Doc in their own words</strong>. We redesigned the product around that with a <strong>resume drop, job tailoring, a personality-style communication test, and one feedback screen</strong> that combined how you said it with what you said. We won <strong>Innovation Dojo, Brown's startup incubator competition</strong>.",
   "meta": [
    {
     "label": "Role",
     "value": "Co-founder. I led customer research, worked on the product flow and Figma prototype, and designed the logo"
    },
    {
     "label": "Timeline",
     "value": "Freshman year at Brown"
    },
    {
     "label": "Team",
     "value": "4 Brown students: Mira Bhandari, Taari Chandaria, Jack Connolly, and me"
    },
    {
     "label": "Tools",
     "value": "Figma"
    }
   ],
   "stats": [
    {
     "num": "21",
     "label": "Student discovery interviews",
     "style": "accent"
    },
    {
     "num": "1st",
     "label": "Startup incubator competition",
     "style": "red"
    },
    {
     "num": "3",
     "label": "Expert interviews",
     "style": "accent"
    }
   ],
   "slides": [
    {
     "label": "01 · Context",
     "heading": "Qualified On Paper, Lost In The Room",
     "body": "<p><strong>A lot of students are exceptionally qualified on paper but can't match it when they speak.</strong> Intonation, eye contact, all the ums and ahs. A mock interview gives you a general sense of how you did, but not the specific feedback you need to get better, and it's never on demand. Online tools are on demand, but they don't help you speak with more confidence.</p>",
     "images": [
      {
       "src": "images/round1-competition.webp",
       "placeholder": "Competitive landscape",
       "caption": "No existing option was authentic, on demand, intuitive, and effective at the same time."
      }
     ]
    },
    {
     "label": "02 · First Version",
     "heading": "We Started With The Tech",
     "body": "<p><strong>Our first Figma prototype was an AI interviewer that tracked your tone, eye contact, and facial expressions.</strong> The plan was to combine three models: a language model to adapt follow-up questions, computer vision for facial expression and eye contact, and a model for vocal tone and enunciation.</p><p>The problem: tools like BigInterview already did versions of this, and they trained people into rehearsed, habitual answers. We had a technical idea, but we hadn't proven it solved the real problem.</p>"
    },
    {
     "label": "03 · Discovery",
     "heading": "Stopping Students On Campus",
     "body": "<p><strong>So I went and asked.</strong> I sat outside Brown's Nelson Center for Entrepreneurship and literally called out to students walking by to ask if they had ever done a behavioral interview and how they prepared. Most people had. Over 21 interviews, I asked questions like:</p>",
     "bullets": [
      "How are you preparing for your behavioral interviews?",
      "What are you the most worried about when interviewing?",
      "What resources have you used, and what do you wish they had?",
      "If you had no limits on money or time, what would you do to ace your interview?"
     ],
     "images": [
      {
       "src": "images/round1-quotes.webp",
       "placeholder": "Student quotes",
       "caption": "What students told us, in their words."
      }
     ]
    },
    {
     "label": "04 · Insight",
     "heading": "Everyone Was Already Doing The Same Thing",
     "quote": "&ldquo;Surprisingly, almost everyone did the same thing: wrote out what they were going to say in a Google Doc, in the way they felt comfortable saying it.&rdquo;",
     "body": "<p><strong>Students weren't missing practice. They were missing a way to turn their own experiences into stories that sounded like them.</strong> The Google Doc was the workaround. That told us the product had to start from their experiences and their way of talking, not from a generic question bank.</p><p><strong>Expert conversations backed it up.</strong> We talked to a Performance Studies professor, an interviewer at Yale, and Brown's Career Center, and read research on self-confidence and motivation. All of them came back to authenticity: interviewers want to know who you really are, and it's hard to land between over-rehearsed and unprepared.</p>",
     "images": [
      {
       "src": "images/round1-research-stats.webp",
       "placeholder": "Research stats",
       "caption": "Patterns from the student interviews."
      }
     ]
    },
    {
     "label": "05 · The Pivot",
     "heading": "Rebuilding Around The Workaround",
     "body": "<p><strong>We had three ways forward, and the research made the choice pretty clear.</strong></p>",
     "table": {
      "head": [
       "Option",
       "What it gives users",
       "What it costs"
      ],
      "rows": [
       {
        "cells": [
         "Keep v1: tone and face tracking",
         "Detailed delivery metrics",
         "Same as existing tools; still trains rehearsed answers"
        ]
       },
       {
        "cells": [
         "Generic question bank + feedback",
         "Easy to build, lots of practice",
         "Ignores the student's own experiences"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "Personalize around experience, role, and style",
         "Practice that sounds like <em>you</em>, for the job you want",
         "More setup steps before the first interview"
        ]
       }
      ]
     },
     "images": [
      {
       "svg": "<svg viewBox=\"0 0 760 330\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Round1 pivot: from AI tone tracking to Experience, Focus, and Style.\"><text x=\"20\" y=\"24\" style=\"font-family:'DM Mono',monospace;font-size:11px;letter-spacing:2px;fill:var(--mid)\">V1: FIRST FIGMA PROTOTYPE</text><rect x=\"20\" y=\"40\" width=\"250\" height=\"120\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--mid);stroke-width:1.2\"/><text x=\"145.0\" y=\"87.0\" text-anchor=\"middle\" style=\"font-size:13px;fill:var(--black)\">AI interviewer that tracks</text><text x=\"145.0\" y=\"105.0\" text-anchor=\"middle\" style=\"font-size:13px;fill:var(--black)\">tone, eye contact, and</text><text x=\"145.0\" y=\"123.0\" text-anchor=\"middle\" style=\"font-size:13px;fill:var(--black)\">facial expression</text><text x=\"145\" y=\"186\" text-anchor=\"middle\" style=\"font-size:12px;font-style:italic;fill:var(--mid)\">Tools like BigInterview already did this</text><path d=\"M 285 100 L 395 100\" style=\"stroke:var(--black);stroke-width:1.5;fill:none\"/><path d=\"M 387 93 L 397 100 L 387 107\" style=\"stroke:var(--black);stroke-width:1.5;fill:none\"/><text x=\"340\" y=\"86\" text-anchor=\"middle\" style=\"font-size:12px;fill:var(--accent-red)\">21 student</text><text x=\"340\" y=\"126\" text-anchor=\"middle\" style=\"font-size:12px;fill:var(--accent-red)\">interviews</text><text x=\"420\" y=\"24\" style=\"font-family:'DM Mono',monospace;font-size:11px;letter-spacing:2px;fill:var(--mid)\">V2: WHAT WE REBUILT AROUND</text><rect x=\"420\" y=\"40\" width=\"320\" height=\"38\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--black);stroke-width:1.2\"/><text x=\"580.0\" y=\"64.0\" text-anchor=\"middle\" style=\"font-size:13px;fill:var(--black)\">Experience: resume drop</text><rect x=\"420\" y=\"86\" width=\"320\" height=\"38\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--black);stroke-width:1.2\"/><text x=\"580.0\" y=\"110.0\" text-anchor=\"middle\" style=\"font-size:13px;fill:var(--black)\">Focus: target roles to key skills</text><rect x=\"420\" y=\"132\" width=\"320\" height=\"38\" rx=\"3\" style=\"fill:var(--cream);stroke:var(--black);stroke-width:1.2\"/><text x=\"580.0\" y=\"156.0\" text-anchor=\"middle\" style=\"font-size:13px;fill:var(--black)\">Style: communication style test</text><path d=\"M 580 180 L 580 205\" style=\"stroke:var(--black);stroke-width:1.5;fill:none\"/><path d=\"M 573 197 L 580 207 L 587 197\" style=\"stroke:var(--black);stroke-width:1.5;fill:none\"/><rect x=\"420\" y=\"212\" width=\"320\" height=\"56\" rx=\"3\" style=\"fill:var(--accent);stroke:var(--accent);stroke-width:1.2\"/><text x=\"580.0\" y=\"236.0\" text-anchor=\"middle\" style=\"font-size:13px;fill:#fff\">One feedback screen:</text><text x=\"580.0\" y=\"254.0\" text-anchor=\"middle\" style=\"font-size:13px;fill:#fff\">how you said it + what you said</text></svg>",
       "caption": "What changed after the interviews."
      }
     ]
    },
    {
     "label": "06 · The Product",
     "heading": "Experience, Focus, Style",
     "body": "<p><strong>We broke setup into three steps so it never felt like too much at once.</strong> You can make an account to save progress or skip it and go straight in.</p>",
     "bullets": [
      "<strong>Experience:</strong> upload your resume so Round1 knows which stories to expand on.",
      "<strong>Focus:</strong> enter up to three jobs you want. Round1 pulls the key skills for those roles, and you pick up to four or add your own.",
      "<strong>Style:</strong> a short quiz, inspired by personality tests, to learn how you communicate. For some people that's telling stories, for others it's the STAR method.",
      "<strong>The interview:</strong> randomized interviewers with different personalities, common questions like &ldquo;Tell me about yourself,&rdquo; and curveball follow-ups, because real interviews are unpredictable."
     ],
     "images": [
      {
       "src": "images/round1-onboarding.webp",
       "placeholder": "Onboarding flow",
       "caption": "Setup: the three steps, resume upload, picking focus skills, and a style result."
      },
      {
       "src": "images/round1-interview.webp",
       "placeholder": "Mock interview",
       "caption": "The mock interview, including a curveball follow-up based on your resume."
      }
     ]
    },
    {
     "label": "07 · Feedback Design",
     "heading": "Show The Exact Moment",
     "quote": "&ldquo;Show the exact moment where you went wrong.&rdquo; Performance Studies professor",
     "body": "<p><strong>That quote became a design requirement.</strong> The feedback screen combines everything in one place: the delivery side (tone, pitch, eye contact, pauses, filler words) and the content side (how to tailor a story to the role, what to expand on, and how to phrase it differently).</p><p>Each score in Experience, Focus, and Style expands into the elements behind it, down to 30+ micro-measurements, and you can replay the exact audio and video clip. Returning users start with their past stats and see how they improved.</p>",
     "images": [
      {
       "src": "images/round1-feedback.webp",
       "placeholder": "Feedback screens",
       "caption": "Scores expand into specifics, down to replaying the moment your pitch dropped."
      }
     ]
    },
    {
     "label": "08 · Getting Buy-In",
     "heading": "Leading With What We Heard",
     "body": "<p><strong>We had to explain to our advisors why we were scrapping the original design.</strong> They included a lecturer who teaches Persuasive Communication at Brown and a former Chief People Officer at PepsiCo who previously led global talent acquisition at LEGO.</p><p>I didn't lead with the new features. I led with the interviews and the pattern in what students said. Framing it as &ldquo;here's what we heard, here's why it changes the product&rdquo; instead of &ldquo;here's what we built&rdquo; got buy-in right away. Stakeholders trust a pivot when they can see the evidence that forced it.</p>"
    },
    {
     "label": "09 · Business Model and Metrics",
     "heading": "Designing Around The Recruiting Cycle",
     "body": "<p><strong>Job seekers churn the moment they get a job, so we had to plan for cyclical revenue.</strong></p>",
     "bullets": [
      "<strong>Pricing:</strong> $19.99 a month after 4 free practice interviews, so budget-conscious students can feel the value before paying.",
      "<strong>The tradeoff:</strong> we chose a fixed free trial over a limited free tier, because students could ride a free tier through peak recruiting season and never convert.",
      "<strong>Smoothing the cycle:</strong> different careers recruit on different timelines, discounted yearly plans, and a future university and company licensing model.",
      "<strong>Success metrics:</strong> users' scores improving over time, conversion and retention rates, and &ldquo;hireability,&rdquo; tracked through post-interview surveys and job placement, modeled off Handshake."
     ]
    },
    {
     "label": "10 · Results and Reflection",
     "heading": "What Happened, What I'd Change",
     "bullets": [
      "<strong>Won Innovation Dojo, Brown's startup incubator competition.</strong>",
      "Delivered a full Figma prototype covering onboarding, the mock interview, and feedback.",
      "Built an 18-month roadmap: research, a 200-student test across five universities, a beta, then public launch."
     ],
     "body": "<p><strong>What I'd do differently:</strong> I would have talked to students before we designed anything. Our first version was a technology looking for a problem, and 21 conversations on campus changed the whole product. Next time I'd also put a clickable prototype in front of students before the pitch, to test whether the extra setup steps actually felt worth it.</p>"
    }
   ]
  }
 },
 {
  "id": "saferide",
  "g": "startups",
  "tile": "safe",
  "size": "m",
  "kind": "Rideshare safety",
  "line": "Riders could see their driver nodding off, with no safe way to act on it.",
  "title": "Safe Ride",
  "headline": "Late-night rideshare riders could see their driver nodding off, but had no safe way to do anything about it.",
  "sub": "A rideshare safety concept for passengers and drivers: in-ride drowsiness reporting, fatigue check-ins between rides, and a rollout plan built around success metrics.",
  "detail": {
   "title": "Safe Ride",
   "eyebrow": "Mobile Product · Safety · Two-Sided Design",
   "what": "A <strong>rideshare safety feature set</strong> that helps passengers and drivers catch <strong>drowsy driving</strong> before it causes a crash.",
   "problem": "How do you let a passenger <strong>act on a drowsy driver</strong> safely, and make a tired driver <strong>want to stop</strong> instead of pushing through?",
   "tldr": "Drowsy driving caused an estimated <strong>328,000 crashes in 2022</strong>, and half of fatal crashes happen at night, when a lot of rideshare trips happen. We designed for <strong>both sides of the ride</strong>: passengers get a way to report a drowsy driver and get a replacement, and drivers get an <strong>&ldquo;I'm tired&rdquo; button</strong>, a <strong>fatigue check-in between rides</strong>, and <strong>no rating penalty</strong> for stopping. We defined <strong>four success metrics</strong> and a phased A/B rollout.",
   "meta": [
    {
     "label": "Format",
     "value": "Product hackathon"
    }
   ],
   "stats": [
    {
     "num": "2",
     "label": "Sides designed: passenger and driver",
     "style": "accent"
    },
    {
     "num": "3",
     "label": "Fatigue check-ins between rides",
     "style": "red"
    },
    {
     "num": "4",
     "label": "Success metrics defined",
     "style": "accent"
    }
   ],
   "slides": [
    {
     "label": "01 · The Problem",
     "heading": "Drowsy Driving Happens When Rideshare Is Busiest",
     "body": "<p><strong>Drowsy driving is common, deadly, and concentrated at night.</strong></p>",
     "bullets": [
      "An estimated <strong>328,000 crashes</strong> were caused by drowsy drivers in 2022 (AAA Foundation for Traffic Safety).",
      "<strong>17.6% of fatal crashes</strong> from 2017 to 2021 involved a drowsy driver (AAA Foundation).",
      "<strong>About 50% of fatal crashes happen at night</strong>, mostly between 8pm and midnight (National Safety Council analysis of NHTSA data).",
      "In 2017, NHTSA estimated <strong>91,000 police-reported crashes</strong> involving drowsy drivers, leading to about 50,000 injuries and 800 deaths."
     ],
     "images": [
      {
       "src": "images/saferide-problem.webp",
       "placeholder": "The problem",
       "caption": "The scale of drowsy driving."
      }
     ]
    },
    {
     "label": "02 · The Insight",
     "heading": "Two Users, Two Different Problems",
     "body": "<p><strong>A drowsy ride has two people in it, and each one is stuck for a different reason.</strong> The passenger can see the warning signs but has no safe, low-drama way to act on them. The driver has every reason to keep going: every canceled ride costs money and can hurt their rating. So the product had to do two things: give passengers a safe way out, and remove the incentives that make tired drivers push through.</p>"
    },
    {
     "label": "03 · Passenger Experience",
     "heading": "A Safe Way Out, Mid-Ride",
     "body": "<p><strong>Passengers swipe to open safety tools during the ride.</strong></p>",
     "bullets": [
      "<strong>Keep It Chatty:</strong> share conversation prompts with the driver, since conversation helps keep a driver alert.",
      "<strong>Drowsy Driver report:</strong> alerts the driver, ends the ride, finds a replacement driver, and notifies Safe Ride.",
      "<strong>Emergency 911</strong> always one tap away."
     ],
     "images": [
      {
       "src": "images/saferide-passenger-tools.webp",
       "placeholder": "Passenger safety tools",
       "caption": "From the ride map to a report and a replacement driver."
      }
     ]
    },
    {
     "label": "04 · Driver Experience",
     "heading": "Making It Easy To Stop",
     "body": "<p><strong>On the driver side, the goal was to make stopping easier than pushing through.</strong> Before accepting a ride, drivers swipe to confirm they're alert. During a ride, an &ldquo;I'm tired&rdquo; button opens three options: talk to an AI companion to stay awake, route to a rest stop, or call 911. If a driver chooses to end a ride because of fatigue, they get partial fare, their rating isn't affected, and the passenger is automatically rematched.</p>",
     "images": [
      {
       "src": "images/saferide-combat-fatigue.webp",
       "placeholder": "Combat fatigue",
       "caption": "The &ldquo;I'm tired&rdquo; flow: AI call, rest stop, or 911."
      },
      {
       "src": "images/saferide-driver-alert.webp",
       "placeholder": "Driver alerts",
       "caption": "What the driver sees when a passenger reports them, and when they self-report."
      }
     ]
    },
    {
     "label": "05 · Design Decisions",
     "heading": "The Tradeoffs Behind The Screens",
     "body": "<p><strong>Most of the work was in the details that decide whether people actually use a safety feature.</strong></p>",
     "table": {
      "head": [
       "Decision",
       "Why",
       "Tradeoff"
      ],
      "rows": [
       {
        "chosen": true,
        "cells": [
         "Drowsy driver reports require a 5-second hold",
         "Prevents accidental or impulsive reports that end a ride",
         "Slightly slower in a real emergency, which is why 911 stays one tap"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "Crash zone alerts only go to the driver",
         "Warns the driver without scaring the passenger",
         "The passenger doesn't know they're in a higher-risk area"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "Self-reported fatigue gets partial fare and no rating hit",
         "Removes the main reason tired drivers keep driving",
         "Riders could see more canceled rides"
        ]
       },
       {
        "chosen": true,
        "cells": [
         "A 2-hour lockout after a failed check or passenger report",
         "Makes sure the driver actually rests",
         "Lost earnings for the driver"
        ]
       }
      ]
     },
     "images": [
      {
       "src": "images/saferide-crash-zone.webp",
       "placeholder": "Frequent crash zones",
       "caption": "Crash zone alerts beep for the driver only, so passengers aren't alarmed."
      }
     ]
    },
    {
     "label": "06 · Between Rides",
     "heading": "A Fatigue Check-In",
     "body": "<p><strong>After each drop-off, drivers can take a quick fatigue check-in built from three short tests:</strong> a reaction time game, an eye movement check, and a steady hands test that uses the phone's tilt. If they pass, they can keep driving or cancel their next ride without affecting their rating. If they fail, a cooldown kicks in before they can accept new rides.</p>",
     "images": [
      {
       "src": "images/saferide-fatigue-tests.webp",
       "placeholder": "Fatigue tests",
       "caption": "Reaction time, eye tracking, and steady hands."
      },
      {
       "src": "images/saferide-test-results.webp",
       "placeholder": "Test results",
       "caption": "Pass: keep driving or cancel penalty-free. Fail: a cooldown period."
      }
     ]
    },
    {
     "label": "07 · Metrics and Rollout",
     "heading": "How We'd Know It Worked",
     "bullets": [
      "<strong>Success metrics:</strong> fewer crashes overall and in high-crash zones, the number of drivers syncing with their vehicle's safety features, driver rating scores, and ride completion rate.",
      "<strong>Local testing:</strong> A/B test in local regions with 50% of users and measure against those metrics.",
      "<strong>Full deployment:</strong> adjust based on the results, then roll out nationwide.",
      "<strong>Vehicle integration:</strong> connect directly to cars' built-in safety systems."
     ],
     "images": [
      {
       "src": "images/saferide-vehicle.webp",
       "placeholder": "Vehicle safety integration",
       "caption": "Connecting the app to a car's own safety tracking."
      }
     ]
    },
    {
     "label": "08 · Reflection",
     "heading": "What I'd Do Differently",
     "body": "<p><strong>I'd test the incentives with real drivers.</strong> Our self-report flow promised no rating hit, but it also noted the report would affect the driver's future risk factor and go on their record. Those two messages pull against each other, and I'd want to know which one drivers actually believe before launch.</p><p><strong>I'd also pair ride completion rate with a guardrail metric</strong> like false report rate, so we could catch passengers misusing the drowsy driver report.</p>"
    }
   ]
  }
 },
 {
  "id": "usa-fencing",
  "g": "startups",
  "tile": "usa",
  "size": "m",
  "kind": "User research",
  "line": "New fencers needed a clearer path to start, not more Olympic headlines.",
  "title": "USA Fencing",
  "headline": "New fencers did not need more Olympic headlines. They needed a clearer path to start fencing.",
  "sub": "Recruited a national high school focus group from scratch, synthesized what fencers said into growth and website recommendations, and presented them to USA Fencing's CEO.",
  "detail": {
   "title": "USA Fencing",
   "eyebrow": "User Research · UX Strategy · Growth",
   "what": "A <strong>national focus group</strong> with high school fencers to help <strong>USA Fencing</strong> grow the sport and improve its website.",
   "problem": "How do we get <strong>more high schoolers to try fencing</strong>, keep them engaged online, and help them <strong>continue into college</strong>?",
   "tldr": "USA Fencing wanted to reach more high school athletes. I <strong>built the recruitment pipeline from scratch</strong> (24+ club emails, an Instagram account, a QR flyer, and a sign-up form) and ran a focus group with <strong>7 fencers from 5+ states</strong>. The biggest finding: the website was built for people already in the sport, and the Olympic content on the homepage felt <strong>intimidating to beginners</strong>. I turned the findings into recommendations across growth, the website, and college, and <strong>presented them to USA Fencing's CEO</strong>. Their homepage now leads with <strong>Try Fencing, Find a Club, and Fencing 101</strong>.",
   "meta": [
    {
     "label": "Role",
     "value": "Research lead. I recruited participants, wrote the discussion guide, ran the session, synthesized findings, and presented recommendations"
    },
    {
     "label": "Timeline",
     "value": "Summer 2023; focus group held July 23 in NYC"
    },
    {
     "label": "Team",
     "value": "Worked with USA Fencing's Director of Membership, Service & Growth and Director of Communications"
    },
    {
     "label": "Tools",
     "value": "Google Forms, Instagram, Google Slides"
    }
   ],
   "stats": [
    {
     "num": "7",
     "label": "Focus group participants",
     "style": "accent"
    },
    {
     "num": "5+",
     "label": "States represented",
     "style": "red"
    },
    {
     "num": "24+",
     "label": "Club outreach emails",
     "style": "accent"
    }
   ],
   "slides": [
    {
     "label": "01 · Context",
     "heading": "Three Questions From USA Fencing",
     "body": "<p><strong>USA Fencing wanted to understand high school fencers better.</strong> I scoped the research around three questions:</p>",
     "bullets": [
      "<strong>Growth:</strong> what would get more high school athletes to try fencing?",
      "<strong>Retention and digital:</strong> how can USA Fencing's website and social media keep high schoolers engaged?",
      "<strong>College:</strong> how can USA Fencing help athletes continue fencing in college, at the varsity or club level?"
     ]
    },
    {
     "label": "02 · Recruitment",
     "heading": "Building The Pipeline From Scratch",
     "body": "<p><strong>There was no list of high school fencers to call, so I built one.</strong> I emailed 24+ fencing clubs across the country, started a dedicated Instagram account, designed a QR code flyer, and made a sign-up form that explained exactly what we'd talk about.</p><p><strong>I designed the session to lower the barrier to saying yes:</strong> an online option for people outside NYC, and an in-person session pitched as a casual hangout with lunch and a chance to meet other fencers.</p>",
     "images": [
      {
       "src": "images/usaf-instagram.webp",
       "placeholder": "Instagram recruitment account",
       "caption": "The Instagram account and recruitment posts, with the sign-up link in the bio."
      },
      {
       "src": "images/usaf-signup-form.webp",
       "placeholder": "Sign-up form",
       "caption": "The sign-up form set expectations up front: the three goals and the online and in-person options."
      }
     ]
    },
    {
     "label": "03 · The Session",
     "heading": "7 Fencers, 5+ States",
     "body": "<p><strong>The focus group ran in NYC on July 23, with 5 fencers in person and 2 online.</strong> Participants came from Pennsylvania, New York, California, Texas, New Jersey, and more, across a mix of genders and weapons.</p><p><strong>One gap I'm upfront about:</strong> I couldn't recruit a male épée fencer, so that group wasn't represented.</p>",
     "images": [
      {
       "src": "images/usaf-session.webp",
       "placeholder": "Focus group outline",
       "caption": "Who was in the room."
      }
     ]
    },
    {
     "label": "04 · What We Heard",
     "heading": "In Their Words",
     "body": "<p><strong>A few themes came up again and again:</strong></p>",
     "bullets": [
      "<strong>Elitism:</strong> the sport's elite reputation scared people away, and it wasn't as accessible as other sports.",
      "<strong>Community without the commitment:</strong> fencing let them be part of a team without the huge commitment of something like soccer.",
      "<strong>Two different channels:</strong> they used Instagram to engage with the community, and the website only for tournament info and logging in.",
      "<strong>Friction:</strong> account access and navigating the dropdown menus were hard, especially on mobile.",
      "<strong>No playbook:</strong> a college student said there were little to no resources for starting a club."
     ],
     "images": [
      {
       "src": "images/usaf-website-findings.webp",
       "placeholder": "Website findings",
       "caption": "What fencers said about the website and social media."
      }
     ]
    },
    {
     "label": "05 · Insight",
     "heading": "Prestige Over Participation",
     "quote": "&ldquo;The Olympic fencing thing on the front is really aggressive.&rdquo;",
     "body": "<p><strong>The website was built for people already in the sport.</strong> The homepage led with Olympic news and elite athletes, which is great for fans but intimidating for a high schooler deciding whether to try fencing. New fencers didn't need more headlines. They needed a clear path in: what fencing is, where to try it, and what it costs.</p>"
    },
    {
     "label": "06 · Recommendations",
     "heading": "From What We Heard To What To Build",
     "body": "<p><strong>I tied every recommendation back to something participants said,</strong> organized around the three original questions.</p>",
     "table": {
      "head": [
       "What we heard",
       "Recommendation",
       "Area"
      ],
      "rows": [
       {
        "chosen": true,
        "cells": [
         "The homepage felt aggressive and news-heavy",
         "Make the homepage welcoming for new fencers, with beginner resources and Find a Club up front",
         "Website"
        ]
       },
       {
        "cells": [
         "Account access and dropdowns were hard to use",
         "Streamline the dropdown menus and simplify mobile login",
         "Website"
        ]
       },
       {
        "cells": [
         "Elitism and cost kept people away",
         "Sponsor a Fencer program, affordable starter kits, open demos, and PE curriculum materials",
         "Growth"
        ]
       },
       {
        "cells": [
         "No resources to start a club",
         "A web guide with steps and resources for starting a club",
         "Growth"
        ]
       },
       {
        "cells": [
         "Unclear what fencing in college looks like",
         "A college directory, varsity vs. club guide, and recruitment guidance",
         "College"
        ]
       }
      ]
     },
     "images": [
      {
       "src": "images/usaf-recommendations.webp",
       "placeholder": "Recommendations slide",
       "caption": "Part of the proposed action steps I presented."
      }
     ]
    },
    {
     "label": "07 · Presenting",
     "heading": "Taking It To Leadership",
     "body": "<p><strong>I presented the findings and recommendations directly to USA Fencing's CEO,</strong> working with the Director of Membership, Service & Growth and the Director of Communications. I structured the deck the same way as the research: the three questions, what fencers said about each, and the proposed action steps, so every recommendation had evidence behind it.</p>"
    },
    {
     "label": "08 · Outcome",
     "heading": "What's On The Homepage Now",
     "body": "<p><strong>USA Fencing's homepage now leads with beginner pathways instead of headlines.</strong> The main buttons are Find a Club, Fencing 101, and Become a Member, followed by cards for Try Fencing and Find a Club, which lines up with the top recommendation from the focus group.</p>",
     "images": [
      {
       "src": "images/usaf-homepage-now.webp",
       "placeholder": "Current USA Fencing homepage",
       "caption": "The current homepage: Find a Club, Fencing 101, and Try Fencing up front."
      }
     ]
    },
    {
     "label": "09 · Reflection",
     "heading": "What I'd Do Differently",
     "body": "<p><strong>I'd prioritize instead of presenting everything.</strong> I proposed 20+ action steps, and with more experience I'd rank them by impact and effort and push hard for the top two or three.</p><p><strong>I'd define how to measure success upfront,</strong> like clicks on Find a Club, new youth memberships, or referee sign-ups, so USA Fencing could tell whether the changes worked. And I'd widen the sample beyond 7 fencers, including the male épée fencers we missed.</p>"
    }
   ]
  }
 }
];
