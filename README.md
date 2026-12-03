# TigerPath

TigerPath helps FHSU students find campus resources and keep track of a follow-up. It’s a student class prototype. Confirm current hours, requirements, and availability with the office listed on the official page.

## Open the app

Run `git clone ` and open `index.html` in a current browser. HTML, CSS, scripts, fonts, and Bootstrap CSS are included. You can browse the directory and manage tasks offline. Official resource pages require an internet connection.

For a consistent local address and storage origin, run `python3 -m http.server 8000` from the extracted folder. Then open [http://localhost:8000](http://localhost:8000). Browsers handle storage for files opened directly differently, so use the local server if bookmarks or tasks don’t survive a refresh.

## Features

- Explore 15 resources in eight categories. Search names and descriptions, combine filters, sort alphabetically, and open official FHSU pages.
- Choose **On campus** or **Online** to include resources available in that format. Choose **Both formats** to show only resources available in both.
- Bookmark resources and revisit them in **Saved resources**.
- Add, edit, complete, reopen, and delete a task. Linking a resource and entering a date are optional. The app puts the earliest dated tasks first in each list, followed by undated tasks.
- Bookmarks and tasks stay in the current browser using localStorage. The app displays a message if it can only keep a change for the current session. Clearing browser data or switching browsers can remove access to saved items.

## JavaScript and files

- `index.html` contains the page structure, labeled forms, and native dialogs.
- `styles.css` contains the custom CSS, including responsive layouts, keyboard focus styles, and reduced-motion support. Bootstrap CSS is in `./assets`.
- `resources.js` contains an array of resource objects and a category lookup.
- `app.js` uses functions, event listeners, array methods such as `filter`, `map`, and `sort`, DOM updates, form validation, and JSON with `localStorage`.

## Live demo

1. Search for **writing**, choose **Academics**, then choose **Online**. Open **Writing Center** to show the location, next step, and official page.
2. Bookmark **Writing Center** and open **Saved resources**. Refresh to show the bookmark is still there.
3. Open the Writing Center details again and select **Add a task**. Enter **Book a writing consultation**, choose a date, and save. The resource is already selected.
4. Open **My next steps**. Edit the task to **Book an online writing consultation** and change its due date.
5. Mark it complete. Show it in **Completed**, then delete it and confirm the removal.
6. Mention the limitation. Tasks and bookmarks stay in the browser used to create them.

## Official sources

| Resource | Official FHSU page | Checked |
| --- | --- | --- |
| Writing Center | [Face-to-Face and Online Appointments](https://www.fhsu.edu/writingcenter/make-an-appointment/) | 2026-11-30 |
| Tiger Pantry | [Food and Hunger Initiatives](https://www.fhsu.edu/food-and-hunger/) | 2026-11-30 |
| Financial Assistance Office | [Financial Aid](https://www.fhsu.edu/finaid/) | 2026-11-30 |
| Tiger Transport | [Tiger Transport](https://www.fhsu.edu/international/international-services/tiger-transport/) | 2026-11-30 |
| TigerTech | [Technology Support for Students](https://www.fhsu.edu/technology/support-students) | 2026-11-30 |
| Counseling Services | [Counseling Services](https://www.fhsu.edu/health-and-wellness/counseling/) and [Telehealth](https://www.fhsu.edu/health-and-wellness/counseling/telehealth-informed-consent) | 2026-11-30 |
| Peer Tutoring | [Academic Success Programs Tutoring](https://www.fhsu.edu/success/asp/free-tutoring/) | 2026-11-30 |
| Career Development | [Career Development](https://www.fhsu.edu/career/) and [Online Students](https://www.fhsu.edu/career/online-students/) | 2026-11-30 |
| Student Accessibility Services | [Student Accessibility Services](https://www.fhsu.edu/health-and-wellness/accessibility/) and [Health and Wellness Contact Information](https://www.fhsu.edu/health-and-wellness/contact-us) | 2026-11-30 |
| Online Tutoring | [Online Tutoring](https://www.fhsu.edu/success/online/tutoring/) | 2026-11-30 |
| Care Team | [Care Team](https://www.fhsu.edu/success/care/) | 2026-11-30 |
| Student Fiscal Services | [Student Fiscal Services](https://www.fhsu.edu/sfs/) | 2026-11-30 |
| Tebo Library | [Tebo Library](https://www.fhsu.edu/library/) | 2026-11-30 |
| Student Emergency Assistance Fund | [Student Government Association Services](https://www.fhsu.edu/sga/student-emergency-fund) | 2026-11-30 |
| Case Management Services | [Additional Resources](https://www.fhsu.edu/health-and-wellness/counseling/additional-resources) and [Health and Wellness Contact Information](https://www.fhsu.edu/health-and-wellness/contact-us) | 2026-11-30 |

- [FHSU Student Resources](https://www.fhsu.edu/student-affairs/students), checked 2026-11-30.
- [The Hope Center’s 2023–2024 Student Basic Needs Survey Report](https://hope.temple.edu/research/hope-center-basic-needs-survey/2023-2024-student-basic-needs-survey-report), checked 2026-11-30. The statistics cover the survey’s participating institutions.
- [Campus photograph](https://www.fhsu.edu/_files/images/homepage-2022/03-24-studentswalktoclass.jpg) from [FHSU’s homepage](https://www.fhsu.edu/), checked 2026-11-30. The app uses a compressed copy.
- Bootstrap 5.3.8 (MIT), Manrope (SIL OFL), and Barlow Semi Condensed (SIL OFL). Licenses are in `./assets`.
