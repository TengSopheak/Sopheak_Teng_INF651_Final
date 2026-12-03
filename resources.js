// Availability describes how the resource is delivered. A web page or email
// address alone does not turn an in-person service into an online service.
const categories = {
    academics: { name: "Academics", icon: "book" },
    basic: { name: "Basic needs", icon: "basket" },
    finances: { name: "Finances", icon: "wallet" },
    transportation: { name: "Transportation", icon: "bus" },
    technology: { name: "Technology", icon: "laptop" },
    wellness: { name: "Wellness", icon: "heart" },
    accessibility: { name: "Accessibility", icon: "access" },
    careers: { name: "Careers", icon: "briefcase" },
};

const resources = [
    {
        id: "writing-center",
        name: "Writing Center",
        category: "academics",
        mode: "both",
        description:
            "Get feedback on a draft, plan a paper, or talk through how to get started on a writing assignment.",
        audience: "FHSU students, faculty, and staff.",
        location: "Tebo Library and live online consultations.",
        next: "Use the WCOnline link on the FHSU page to book a consultation. Choose an in-person or online appointment.",
        url: "https://www.fhsu.edu/writingcenter/make-an-appointment/",
    },
    {
        id: "tiger-pantry",
        name: "Tiger Pantry",
        category: "basic",
        mode: "campus",
        description:
            "Pick up groceries at the campus food pantry, along with a limited supply of toiletries and cleaning items.",
        audience: "FHSU students, faculty, and staff.",
        location: "Chestnut Room, first floor of the Memorial Union.",
        next: "Check the Food and Hunger Initiatives page for pantry details before visiting the Chestnut Room.",
        url: "https://www.fhsu.edu/food-and-hunger/",
    },
    {
        id: "financial-aid",
        name: "Financial Assistance Office",
        category: "finances",
        mode: "both",
        description:
            "Find help with the FAFSA, grants, scholarships, and financial aid steps in Workday.",
        audience:
            "New and continuing FHSU students looking for financial aid information.",
        location:
            "Picken Hall, Room 202. Checklists and Workday guides are available online.",
        next: "Start with the new or continuing student checklist, or email finaid@fhsu.edu with a question.",
        url: "https://www.fhsu.edu/finaid/",
    },
    {
        id: "tiger-transport",
        name: "Tiger Transport",
        category: "transportation",
        mode: "campus",
        description:
            "Find the campus van route to shopping stops in Hays, including Walmart and Big Creek Crossing on listed routes.",
        audience: "FHSU students and the general public.",
        location:
            "Campus pickup is at the kiosk behind McMindes Hall, across from Victor E. Village.",
        next: "Check the official route and schedule for your travel day before heading to the stop.",
        url: "https://www.fhsu.edu/international/international-services/tiger-transport/",
    },
    {
        id: "tigertech",
        name: "TigerTech",
        category: "technology",
        mode: "both",
        description:
            "Get help signing in to TigerNetID, setting up multi-factor authentication, or using Blackboard and Workday.",
        audience:
            "The FHSU support page lists separate guides for future, current, and affiliate students.",
        location:
            "Tomanek Hall, Room 127. Online guides and live chat are also available.",
        next: "Choose your student group on the support page, start a live chat, or call 785-628-3478.",
        url: "https://www.fhsu.edu/technology/support-students",
    },
    {
        id: "counseling",
        name: "Counseling Services",
        category: "wellness",
        mode: "both",
        description:
            "Connect with a counselor for support with stress, adjusting to college, relationships, or other concerns.",
        audience:
            "Students seeking counseling. FHSU lists Kansas location rules for telehealth and referral options for online students outside Kansas.",
        location:
            "Fischli-Wills Center for Student Success, Room 301. Phone or telehealth appointments may be available.",
        next: "Call Health and Wellness Services at 785-628-4401 to ask about an appointment and current telehealth requirements.",
        url: "https://www.fhsu.edu/health-and-wellness/counseling/",
    },
    {
        id: "peer-tutoring",
        name: "Peer Tutoring",
        category: "academics",
        mode: "campus",
        description:
            "Work through course concepts with a peer tutor for most FHSU Core and general education courses.",
        audience:
            "FHSU students seeking help in supported courses. Check the current subject list.",
        location:
            "Fischli-Wills Center for Student Success, first floor, Area 142.",
        next: "Book through Navigate360 or email success@fhsu.edu to ask about your course.",
        url: "https://www.fhsu.edu/success/asp/free-tutoring/",
    },
    {
        id: "career-development",
        name: "Career Development",
        category: "careers",
        mode: "both",
        description:
            "Get help with your résumé or interview prep, or look for internships and jobs through Handshake.",
        audience:
            "FHSU students and alumni. The office also lists resources for online students.",
        location:
            "Fischli-Wills Center for Student Success, Room 142. Online resources are linked from the official page.",
        next: "Email careers@fhsu.edu to ask about next steps or use the Handshake link on the official page.",
        url: "https://www.fhsu.edu/career/",
    },
    {
        id: "accessibility",
        name: "Student Accessibility Services",
        category: "accessibility",
        mode: "campus",
        description:
            "Learn how to request accommodations and get guidance on removing barriers to classes or campus programs.",
        audience:
            "FHSU describes support for students with documented disabilities and other accommodation needs, including temporary injuries.",
        location:
            "Fischli-Wills Center for Student Success, Room 301. The official page also links to online registration guidance.",
        next: "Follow the registration guidance on the official page or contact the office at 785-628-4401.",
        url: "https://www.fhsu.edu/health-and-wellness/accessibility/",
    },
    {
        id: "online-tutoring",
        name: "Online Tutoring",
        category: "academics",
        mode: "online",
        description:
            "Connect with a live tutor or use study tools for subjects like math, writing, science, or computer science.",
        audience:
            "FHSU says this service is available to students currently registered in all online courses.",
        location: "Online through myFHSU in Workday.",
        next: "Open myFHSU in Workday and select Online Tutoring under Academics. Email success@fhsu.edu with questions.",
        url: "https://www.fhsu.edu/success/online/tutoring/",
    },
    {
        id: "care-team",
        name: "Care Team",
        category: "basic",
        mode: "campus",
        description:
            "Find a starting point when you’re unsure who to ask about food, coursework, counseling, or emergency assistance.",
        audience: "FHSU students.",
        location:
            "Academic Success, Fischli-Wills Center for Student Success, Room 113.",
        next: "Email the Office of Retention at earlytigeralert@fhsu.edu or browse the Care Team’s resource list.",
        url: "https://www.fhsu.edu/success/care/",
    },
    {
        id: "student-fiscal",
        name: "Student Fiscal Services",
        category: "finances",
        mode: "both",
        description:
            "Find out where to check your tuition bill, review payment options, or ask about refunds.",
        audience:
            "FHSU students and parents looking for information about student accounts.",
        location:
            "Picken Hall, Room 317. Billing information and payments are available in Workday.",
        next: "Check your Workday account for billing updates or call Student Fiscal Services at 785-628-5251.",
        url: "https://www.fhsu.edu/sfs/",
    },
    {
        id: "tebo-library",
        name: "Tebo Library",
        category: "academics",
        mode: "both",
        description:
            "Find books and articles, ask a librarian for research help, or use the library’s online research tools.",
        audience:
            "On-campus and online FHSU students. The library also lists services for other campus groups and the community.",
        location:
            "Tebo Library on campus; databases, research guides, and other library tools are online.",
        next: "Use Ask A Librarian or search for your topic from the official library page.",
        url: "https://www.fhsu.edu/library/",
    },
    {
        id: "emergency-fund",
        name: "Student Emergency Assistance Fund",
        category: "finances",
        mode: "campus",
        description:
            "Learn about temporary financial assistance for urgent, unexpected situations.",
        audience:
            "FHSU lists registered students with an urgent need who have exhausted other financial assistance. Ask the office about current requirements.",
        location:
            "Contact Health and Wellness Services in the Fischli-Wills Center for Student Success, Room 301.",
        next: "Use the Health and Wellness Services contact link on the official page to ask about the process.",
        url: "https://www.fhsu.edu/sga/student-emergency-fund",
    },
    {
        id: "case-management",
        name: "Case Management Services",
        category: "basic",
        mode: "campus",
        description:
            "Talk through housing, food, or financial difficulties and get help finding campus and community resources.",
        audience:
            "FHSU students who could use individual support navigating a difficult situation.",
        location:
            "Health and Wellness Services, Fischli-Wills Center for Student Success, Room 301.",
        next: "Use the Health and Wellness Services contact link on the official page to ask about working with a case manager.",
        url: "https://www.fhsu.edu/health-and-wellness/counseling/additional-resources",
    },
];
