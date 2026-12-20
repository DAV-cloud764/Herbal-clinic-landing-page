# Natural Herbal Clinic – Website

A responsive website for Natural Herbal Clinic, designed to introduce the clinic, showcase its services, provide herbal wellness education, and make it easier for visitors to communicate with the clinic.

**Live Website:** https://naturalherbal.netlify.app/

---

## 1. Project Overview

Natural Herbal Clinic is a website developed to establish an online presence for the clinic and provide visitors with information about its services, products, and wellness-related educational resources.

The website focuses on three main goals:

- Providing information about the clinic and its services.
- Educating visitors about herbal ingredients and responsible wellness practices.
- Encouraging visitors to contact the clinic or book consultations.

## 2. Technologies Used

The project uses a simple frontend technology stack:

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Styling, layouts and responsiveness |
| JavaScript | Interactive features and form handling |
| Font Awesome | Icons and visual elements |
| Formspree | Handling website form submissions |
| Netlify | Website hosting and deployment |

No frontend framework or build tool is required.

## 3. Website Features

### Home Section
Introduces Natural Herbal Clinic, including the main welcome message and navigation.

### About Us
Provides information about the clinic, its background, approach and highlights.

### Services
Displays the healthcare and wellness services offered by the clinic.

### Products
Provides visitors with access to the clinic's product information.

### Herbal Knowledge Centre
An educational section introduced to replace the previous Product Recommender.

It contains four educational categories:

1. **Understanding Herbal Ingredients** – Introduces herbal ingredients, traditional uses and ingredient quality.
2. **Understanding Herbal Products** – Explains product labels, ingredients and product information.
3. **Everyday Wellness Habits** – Provides general educational information about nutrition, hydration, sleep and physical activity.
4. **Responsible Herbal Use** – Covers safety precautions and possible interactions between herbal products and medicines.

The Knowledge Centre includes interactive article dialogs, consultation links and WhatsApp communication.

### Wellness Enquiry Form
Allows visitors to send enquiries to the clinic using:

- Full Name
- Phone Number
- Email Address
- Enquiry Subject
- Message

Form submissions are handled through Formspree.

### Testimonials
Displays customer feedback and experiences.

### Appointment Booking
Allows visitors to submit consultation and appointment requests.

### Contact Section
Provides clinic contact information and a communication form.

### Additional Features
- Responsive desktop and mobile layouts.
- English and Swahili language switching for supported translated content.
- WhatsApp communication.
- Click-to-call functionality.
- Privacy Policy and Terms and Conditions pages.

## 4. Project Structure

```text
Herbal-Clinic-Landing-Page/
│
├── Assets/
│   ├── Images
│   ├── Logos
│   └── Other visual resources
│
├── index.html
├── style.css
├── script.js
│
├── privacy.html
├── term.html
│
└── README.md
```

### Main Files

| File | Description |
|---|---|
| index.html | Main website structure |
| style.css | Website styling and responsive layouts |
| script.js | Interactive functionality and form handling |
| privacy.html | Privacy policy page |
| term.html | Terms and conditions page |
| Assets/ | Images, logos and other resources |

## 5. Running the Project Locally

The project does not require a framework installation or compilation process.

**Step 1:** Clone the repository.

```bash
git clone https://github.com/DAV-cloud764/Herbal-clinic-landing-page.git
```

**Step 2:** Navigate into the project directory.

```bash
cd Herbal-clinic-landing-page
```

**Step 3:** Open the project in Visual Studio Code.

```bash
code .
```

**Step 4:** Run `index.html` using the VS Code Live Server extension.

You can also use another local HTTP server to preview the website.

## 6. Form Handling

The website uses Formspree to process form submissions.

The forms include:

- Appointment booking.
- General contact enquiries.
- Wellness enquiries.

The relevant Formspree endpoint is configured in the HTML form's `action` attribute.

Ensure that the endpoint is active and configured correctly before deploying changes.

## 7. Deployment

The website is hosted on Netlify.

For future updates:

1. Make changes to the project files.
2. Test the website locally.
3. Verify responsiveness and functionality.
4. Commit and push approved changes to the GitHub repository.
5. Deploy the updated version through the configured Netlify deployment workflow.

## 8. Future Improvements

Potential future development includes:

- Expanding the Herbal Knowledge Centre with more educational articles.
- Improving search engine optimization.
- Adding a dedicated blog or knowledge management system.
- Improving website accessibility.
- Integrating website analytics to measure visitor engagement and consultation conversions.
- Completing Swahili translations across all website sections.

## 9. Repository

**GitHub:** https://github.com/DAV-cloud764/Herbal-clinic-landing-page

**Deployment:** https://naturalherbal.netlify.app/

---

Developed for Natural Herbal Clinic.

**Project:** Natural Herbal Clinic Website
**Frontend:** HTML, CSS and Vanilla JavaScript
**Hosting:** Netlify
