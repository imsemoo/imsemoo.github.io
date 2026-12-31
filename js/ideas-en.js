const topics = {
  "store": {
    "color": "#ffc2bf",
    "question": "Where do orders fall through?",
    "options": [
      {
        "slug": "dar",
        "name": "At checkout",
        "title": "Show the full price early",
        "description": "Put delivery and the total before the address form. Then try checking out as a guest on a phone.",
        "steps": [
          {
            "title": "One item in the cart",
            "detail": "Item price EGP 450",
            "action": "Check delivery",
            "icon": "sketch"
          },
          {
            "title": "Delivery to Cairo",
            "detail": "Delivery EGP 50 · Total EGP 500",
            "action": "Continue as a guest",
            "icon": "delivery"
          },
          {
            "title": "Review your order",
            "detail": "All costs are visible before you enter payment details.",
            "action": "Replay",
            "icon": "ticks"
          }
        ]
      },
      {
        "slug": "results",
        "name": "After they leave",
        "title": "Bring back the same cart",
        "description": "For customers who opt in, test one reminder linked to the saved cart. Stop reminders when they buy.",
        "steps": [
          {
            "title": "An unfinished order",
            "detail": "The cart keeps the product and size.",
            "action": "Preview reminder",
            "icon": "saved-cart"
          },
          {
            "title": "Your items are still here",
            "detail": "Pick up where you left off, with your size already selected.",
            "action": "Restore cart",
            "icon": "message"
          },
          {
            "title": "Same order",
            "detail": "One click takes the customer back to checkout.",
            "action": "Replay",
            "icon": "ticks"
          }
        ]
      },
      {
        "slug": "netto",
        "name": "After the first sale",
        "title": "Find the right repeat buyers",
        "description": "Group customers by their last order. Check the margin before offering a discount, then track repeat purchases.",
        "steps": [
          {
            "title": "First purchase",
            "detail": "Select customers who bought once.",
            "action": "Check margin",
            "icon": "idea-mobile"
          },
          {
            "title": "Before the offer",
            "detail": "EGP 90 margin less a EGP 30 gift leaves EGP 60.",
            "action": "Preview offer",
            "icon": "give"
          },
          {
            "title": "A gift with your next order",
            "detail": "Only the selected customers qualify.",
            "action": "Replay",
            "icon": "coupon"
          }
        ]
      }
    ]
  },
  "app": {
    "color": "#bcd7ff",
    "question": "What should the app do first?",
    "options": [
      {
        "slug": "freightzone",
        "name": "Booking & delivery",
        "title": "Let people compare first",
        "description": "Start with a price and arrival comparison. People can make the trade-off before committing to a booking.",
        "steps": [
          {
            "title": "Cairo to Alexandria",
            "detail": "Pick a collection window to see the cost.",
            "action": "Compare offers",
            "icon": "idea-mobile"
          },
          {
            "title": "Faster or cheaper?",
            "detail": "Today for EGP 180 or tomorrow for EGP 120.",
            "action": "Choose tomorrow",
            "icon": "delivery"
          },
          {
            "title": "Tomorrow’s delivery",
            "detail": "Review the EGP 120 total before confirming.",
            "action": "Replay",
            "icon": "verify"
          }
        ]
      },
      {
        "slug": "habbaya",
        "name": "Camera search",
        "title": "Start with a photo",
        "description": "In Habbaya, people can scan a package or search by name, then show the result to a pharmacist in large type.",
        "steps": [
          {
            "title": "Find a package",
            "detail": "Use the camera or enter the name.",
            "action": "Scan package",
            "icon": "idea-mobile"
          },
          {
            "title": "Check the match",
            "detail": "Compare the name and photo with the package.",
            "action": "Open details",
            "icon": "sketch"
          },
          {
            "title": "Show the pharmacist",
            "detail": "The name and package photo fill the screen.",
            "action": "Replay",
            "icon": "idea-mobile"
          }
        ]
      },
      {
        "slug": "nuqta",
        "name": "Everyday tool",
        "title": "Try the main action offline",
        "description": "Prototype one entry and retrieval on the device before asking anyone to create an account.",
        "steps": [
          {
            "title": "New ledger",
            "detail": "Add an entry without signing in.",
            "action": "Add an entry",
            "icon": "idea-mobile"
          },
          {
            "title": "Today’s expense",
            "detail": "EGP 60 for transport.",
            "action": "Save locally",
            "icon": "copy"
          },
          {
            "title": "Daily report",
            "detail": "The entry appears under the correct day, even offline.",
            "action": "Replay",
            "icon": "verify"
          }
        ]
      }
    ]
  },
  "web": {
    "color": "#c9df85",
    "question": "What should the site achieve?",
    "options": [
      {
        "slug": "besa",
        "name": "More inquiries",
        "title": "Shorten the path to an inquiry",
        "description": "When a visitor faces too many options, try two questions that narrow the list before showing a contact form.",
        "steps": [
          {
            "title": "What are you looking for?",
            "detail": "A course finder example.",
            "action": "Choose business",
            "icon": "idea-website"
          },
          {
            "title": "Set your budget",
            "detail": "See only courses within your budget.",
            "action": "View options",
            "icon": "graduate"
          },
          {
            "title": "Course inquiry",
            "detail": "The inquiry form already knows which course you picked.",
            "action": "Replay",
            "icon": "send"
          }
        ]
      },
      {
        "slug": "rouh",
        "name": "WordPress",
        "title": "Make editing easier",
        "description": "Start with the page your team edits most. Give editors a way to update the copy and preview it on mobile.",
        "steps": [
          {
            "title": "Article draft",
            "detail": "Separate fields for the title, image and text.",
            "action": "Preview on mobile",
            "icon": "idea-wordpress"
          },
          {
            "title": "Mobile preview",
            "detail": "Check headline wrapping and image cropping.",
            "action": "View page",
            "icon": "copy"
          },
          {
            "title": "Ready for review",
            "detail": "The editor can check the page before publication.",
            "action": "Replay",
            "icon": "idea-mobile"
          }
        ]
      },
      {
        "slug": "tarjuman",
        "name": "Explain a service",
        "title": "Let visitors try it",
        "description": "Show the benefit in a short interaction before asking for contact details, like choosing a language in Tarjuman.",
        "steps": [
          {
            "title": "A multilingual conference",
            "detail": "A guest opens the session link.",
            "action": "Select language",
            "icon": "idea-website"
          },
          {
            "title": "Session language",
            "detail": "Arabic, English or Turkish.",
            "action": "Use English",
            "icon": "listen"
          },
          {
            "title": "Translation preview",
            "detail": "Welcome to the conference.",
            "action": "Replay",
            "icon": "tarjuman-pass"
          }
        ]
      }
    ]
  },
  "system": {
    "color": "#c5d2ff",
    "question": "What slows the team down?",
    "options": [
      {
        "slug": "devlo",
        "name": "Review & publish",
        "title": "Make ownership clear",
        "description": "Map one request from draft to review and define who can act at each step.",
        "steps": [
          {
            "title": "New draft",
            "detail": "The writer has finished a story.",
            "action": "Send to review",
            "icon": "news"
          },
          {
            "title": "Waiting for review",
            "detail": "The editor can see what changed.",
            "action": "Approve draft",
            "icon": "verify"
          },
          {
            "title": "Ready to publish",
            "detail": "The publisher has the approved version.",
            "action": "Replay",
            "icon": "publish"
          }
        ]
      },
      {
        "slug": "mo3ta",
        "name": "Reports",
        "title": "Start with a decision",
        "description": "Choose one metric to track. Give each number a path to its source instead of making people search several reports.",
        "steps": [
          {
            "title": "This month",
            "detail": "120 requests across all regions.",
            "action": "Filter by region",
            "icon": "idea-system"
          },
          {
            "title": "Cairo requests",
            "detail": "45 requests, 8 still in review.",
            "action": "See pending",
            "icon": "measure"
          },
          {
            "title": "Review queue",
            "detail": "Each request shows its date and owner.",
            "action": "Replay",
            "icon": "news"
          }
        ]
      },
      {
        "slug": "connect",
        "name": "Repetitive tasks",
        "title": "Write once and review each version",
        "description": "Pick a daily task. Prepare its variations automatically and keep a human approval step before release.",
        "steps": [
          {
            "title": "One post",
            "detail": "A new product announcement.",
            "action": "Prepare versions",
            "icon": "copy"
          },
          {
            "title": "A version per channel",
            "detail": "Short copy and a correctly sized image.",
            "action": "Check schedule",
            "icon": "idea-system"
          },
          {
            "title": "Publishing time",
            "detail": "Review accounts and times before you confirm.",
            "action": "Replay",
            "icon": "publish"
          }
        ]
      }
    ]
  },
  "brand": {
    "color": "#ffc2cf",
    "question": "Where will your brand live?",
    "options": [
      {
        "slug": "taktek",
        "name": "Product family",
        "title": "Connect the products",
        "description": "Try a single element from the company name across several products, as I did with TakTek’s letters.",
        "steps": [
          {
            "title": "One name",
            "detail": "Start with one letterform.",
            "action": "Try a mark",
            "icon": "sketch"
          },
          {
            "title": "Distinctive mark",
            "detail": "Check the silhouette in a single color.",
            "action": "Try the family",
            "icon": "idea-brand"
          },
          {
            "title": "A product family",
            "detail": "A shared shape and one color per product.",
            "action": "Replay",
            "icon": "company"
          }
        ]
      },
      {
        "slug": "toolora",
        "name": "Logo & uses",
        "title": "Test it at the smallest size",
        "description": "Try a monochrome mark as both a favicon and a sign before choosing the palette.",
        "steps": [
          {
            "title": "One shape",
            "detail": "Start with a simple symbol.",
            "action": "Scale it up",
            "icon": "idea-brand"
          },
          {
            "title": "On a sign",
            "detail": "Check it from a distance.",
            "action": "Shrink it",
            "icon": "signpost"
          },
          {
            "title": "Browser icon",
            "detail": "Is the mark still recognizable?",
            "action": "Replay",
            "icon": "idea-website"
          }
        ]
      },
      {
        "slug": "mursil",
        "name": "Social & motion",
        "title": "Make motion explain the product",
        "description": "Take one product event, such as a message arriving, and turn it into a short silent sequence.",
        "steps": [
          {
            "title": "Storyboard",
            "detail": "A message on its way.",
            "action": "Start sequence",
            "icon": "storyboard"
          },
          {
            "title": "Delivered",
            "detail": "The delivery mark appears.",
            "action": "See the ending",
            "icon": "mursil-mail"
          },
          {
            "title": "Read",
            "detail": "The read receipt completes the story.",
            "action": "Replay",
            "icon": "ticks"
          }
        ]
      }
    ]
  },
  "book": {
    "color": "#a7e0d3",
    "question": "Where do bookings get stuck?",
    "options": [
      {
        "slug": "skillsbeyond",
        "name": "Finding a time",
        "title": "Show availability first",
        "description": "Let visitors check times before asking for a phone number. If nothing fits, they can try another day without filling in a form.",
        "steps": [
          {
            "title": "Next opening",
            "detail": "Tuesday at 4 pm",
            "action": "Pick this time",
            "icon": "appointment"
          },
          {
            "title": "Booking details",
            "detail": "We’ll send confirmation to the number on file.",
            "action": "Confirm",
            "icon": "idea-mobile"
          },
          {
            "title": "You’re booked",
            "detail": "Tuesday at 4 pm. Use the confirmation link to make changes.",
            "action": "Replay",
            "icon": "ticks"
          }
        ]
      },
      {
        "slug": "mursil",
        "name": "Reminders",
        "title": "Make reminders actionable",
        "description": "Send a reminder to people who opted in. Let them confirm or change the time straight from the message.",
        "steps": [
          {
            "title": "One day before",
            "detail": "Your appointment is tomorrow at 4 pm.",
            "action": "Check the time",
            "icon": "message"
          },
          {
            "title": "Does that still work?",
            "detail": "Confirm from your phone without calling.",
            "action": "I’ll be there",
            "icon": "appointment"
          },
          {
            "title": "Attendance confirmed",
            "detail": "The team can see your reply on the calendar.",
            "action": "Replay",
            "icon": "ticks"
          }
        ]
      },
      {
        "slug": "couriernow",
        "name": "Rescheduling",
        "title": "Keep the original slot",
        "description": "Keep the existing appointment until the new one is confirmed. Let the visitor do it all from one link.",
        "steps": [
          {
            "title": "Tuesday won’t work",
            "detail": "Your original booking is safe while you look.",
            "action": "See other times",
            "icon": "appointment"
          },
          {
            "title": "Thursday at 6 pm",
            "detail": "Only the time will change. We’ll keep the other details.",
            "action": "Confirm change",
            "icon": "sketch"
          },
          {
            "title": "Time updated",
            "detail": "Your booking moved from Tuesday to Thursday.",
            "action": "Replay",
            "icon": "ticks"
          }
        ]
      }
    ]
  },
  "hire": {
    "color": "#cbdf86",
    "question": "What are you hiring for?",
    "options": [
      {
        "slug": "freightzone",
        "name": "Product design",
        "title": "From flow to interface",
        "description": "For FreightZone I designed shipper and driver journeys and a system covering over 70 screens and states.",
        "steps": [],
        "filter": "mobile"
      },
      {
        "slug": "besa",
        "name": "Front end",
        "title": "From design files to a live site",
        "description": "For BESA I implemented over 30 pages from supplied designs, including a course finder.",
        "steps": [],
        "filter": "front"
      },
      {
        "slug": "muwathaq",
        "name": "Full stack",
        "title": "From interface to back end",
        "description": "For Muwathaq I designed and built evidence submission, editorial review and archive search using Laravel and Livewire.",
        "steps": [],
        "filter": "full"
      }
    ]
  }
};
