/* SEASON — everything on the Fall Season page comes from this one file.
   Change something here, and the page (and the "next up" card on the home page) updates.

   Dates are always written "YYYY-MM-DD". Anything you leave out is simply not shown.
   A section with nothing in it shows a friendly "coming soon" note instead. */
window.SEASON = {

  year: 2027,

  /* One line under the big title on the Fall Season page. */
  tagline: "Everything athletes and families need for the season, in one place.",

  /* First official practice. Drives the countdown before the season starts. */
  firstPractice: "",            // e.g. "2027-08-16"

  /* Regular practice details, shown near the top. */
  practice: {
    when: "",                   // e.g. "Monday to Friday, 3:30 to 5:15 pm"
    where: "",                  // e.g. "Meet at the track"
    note: ""                    // e.g. "Saturday long runs at 8:00 am when there is no meet."
  },

  /* Short announcements, newest first.
     { date:"2027-08-10", title:"Parent meeting", body:"Thursday at 6:30 pm in the commons." } */
  announcements: [
  ],

  /* Meets. These also appear on the calendar automatically.
     {
       date:"2027-09-04", name:"Mustang Invitational", host:"Little Chute",
       location:"Doyle Park", address:"100 Van Buren St, Little Chute, WI",
       times:"Girls 9:00 am, Boys 9:40 am", bus:"Leaves 7:15 am, back about 12:30 pm",
       levels:"Varsity and JV", note:"Home meet. Parents needed for the finish chute.",
       resultsUrl:"https://..."
     } */
  meets: [
  ],

  /* Everything else on the calendar. type is one of: practice, team, fundraiser, deadline.
     { date:"2027-08-16", title:"First practice", type:"practice", time:"8:00 am", where:"Track", note:"Bring water and running shoes." }
     { date:"2027-08-20", end:"2027-08-22", title:"Team camp", type:"team" } */
  calendar: [
  ],

  /* Fundraisers. goal and raised are optional; with both, a progress bar is shown.
     { title:"Mustang Mile-a-thon", when:"September 12 to 26", goal:3000, raised:1250,
       body:"Athletes collect pledges per mile. Funds cover meet entries and team gear.", url:"https://..." } */
  fundraising: [
  ],

  /* Optional photo at the top of the fundraising section. Clear src ("") to hide it. */
  fundraisingPhoto: {
    src: "img/photos/volunteering-team.jpg",
    alt: "Athletes, coaches and families in yellow volunteer shirts lined up along the curb at the Fox Cities Marathon",
    caption: "Athletes, coaches and families volunteering at the Fox Cities Marathon, September 2026"
  },

  /* Coaches. Everything but name is optional. bio is plain text, a few sentences.
     photo is a square picture in img/coaches/.
     { name:"Coach Name", role:"Coach", photo:"img/coaches/name.jpg", email:"name@school.org",
       phone:"920-555-0100", bio:"A sentence or two about them." } */
  contacts: [
    {
      name: "Nicholas Rankin",
      role: "Coach",
      photo: "img/coaches/coach-rankin.jpg",
      bio: "Teaches biology, human anatomy and physiology, ecology, and food and exercise science at Little Chute High School, and has coached youth soccer since 2021. He sees running as a lifelong adventure, one of the few sports people keep competing in long after high school, and he hasn't missed a day of running since 2018. For him it is a mental and emotional journey as much as a physical one: time to think, reflect, and plan. He wants every athlete to become a better runner on their own terms by setting challenging but achievable goals, and then to bring that talent back to the team so it makes everyone better."
    },
    {
      name: "Jake Krause",
      role: "Coach",
      photo: "img/coaches/coach-krause.jpg",
      bio: "Won the 2019 WIAA Division 1 state cross country title for Hortonville High School and was named Wisconsin's Gatorade Boys Cross Country Player of the Year for 2019–20. He went on to run for the Wisconsin Badgers and the UW–Oshkosh Titans, where he ran 25:06 for 8K at the 2023 NCAA Division III North Regional. Away from the team, he works as an artificial intelligence solutions analyst at Bassett Mechanical."
    }
  ],

  /* sportsYou, the app the team uses to stay in touch. Shown as a "join us" card
     under the coaches. Clear the code ("") to hide the card. */
  sportsyou: {
    team: "LC Cross Country",
    code: "W2DJ-J3X2",
    url: "https://sportsyou.com"
  },

  /* Forms and handy links.
     { label:"WIAA physical card", note:"Due before the first practice", url:"https://..." } */
  links: [
  ]
};
