// Shared facts used by every page. Change them here once, not in each page.
export default {
  name: "Heartlines International",
  url: "https://www.heartlinesinternational.com",
  email: "heartlinesinternational@gmail.com",
  donateUrl: "https://www.zeffy.com/en-US/donation-form/support-heartlines-international",
  instagramUrl: "https://www.instagram.com/heartlinesinternational/",
  // Instagram's own profile card, shown in a plain frame on the home page (no JavaScript). styles.css works out its height from the rows below.
  instagramEmbedUrl: "https://www.instagram.com/heartlinesinternational/embed/",
  instagramPostRows: 1, // rows of photos in the Instagram card: 1 shows the newest three; set to 2 at 6 or more posts (at 4 or 5 the second row has blank squares)
  // HINT Volunteer Information Form (Google Form; Dec 2, 2026, Jason): one form for new members and for card writers, who fill it out each time they take new cards.
  // It replaced the Member Sign-Up Form (Nov 29) and the Nov 26 volunteer form. Every volunteer button points here.
  volunteerFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfemqaa_Wo46r31JPaUs9vHPNzmOIYB_ozrw_F15LiSXa1nqw/viewform",
  // Contact form: FormSubmit emails each message to the address below (no account, no JavaScript).
  // After the first test message, FormSubmit sends an activation email to this inbox; click it once.
  formAction: "https://formsubmit.co/heartlinesinternational@gmail.com",
  // Home page search description (each other page sets its own "description" at the top of its file). Keep under about 155 characters.
  description: "Student-led 501(c)(3) public charity in San Jose. Our first program sends iron tablets, health guides and handwritten cards to mothers in the Philippines.",
  // Link previews (texts, Instagram, Facebook): images/share-card.png, 1200x630: the logo, the name, and the home page's "Student-led nonprofit · 501(c)(3) public charity · San Jose, California" line.
  shareImageAlt: "Heartlines International: student-led nonprofit, 501(c)(3) public charity, San Jose, California.",
  nav: [
    { href: "/", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "photos.html", label: "Photos" },
    { href: "get-involved.html", label: "Get Involved" },
  ],
};
