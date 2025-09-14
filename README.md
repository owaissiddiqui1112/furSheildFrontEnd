# FurShield - Pet Care Platform

A comprehensive pet care platform built with React.js that connects pet owners, veterinarians, and animal shelters. This platform provides health management, appointment booking, product shopping, and care resources all in one place.

## 🚀 Features

### For Pet Owners
- **Pet Health Management**: Track vaccinations, health records, and medical history
- **Appointment Booking**: Schedule veterinary appointments with ease
- **Product Store**: Browse and purchase high-quality pet products
- **Care Hub**: Access expert articles, tips, and resources

### For Veterinarians
- **Patient Management**: Organize and access patient records
- **Appointment Scheduling**: Manage your daily schedule
- **Treatment Logging**: Record treatments and medical notes
- **Professional Network**: Connect with other veterinarians

### For Animal Shelters
- **Adoption Listings**: Showcase animals available for adoption
- **Care Management**: Track care activities and health records
- **Volunteer Coordination**: Manage volunteer schedules
- **Donation Tracking**: Monitor donations and support

## 🛠️ Technology Stack

- **Frontend**: React.js 18.3.1
- **Routing**: React Router DOM 7.8.2
- **Styling**: Tailwind CSS 3.4.1
- **Animations**: Framer Motion 12.23.12
- **Icons**: Lucide React 0.344.0
- **Build Tool**: Vite 5.4.2
- **Language**: JavaScript (ES6+)

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Badge.jsx
│   │   └── Modal.jsx
│   ├── Navigation.jsx      # Main navigation component
│   └── NotificationPanel.jsx
├── context/
│   └── UserContext.jsx     # Global state management
├── pages/
│   ├── dashboards/         # Role-specific dashboards
│   │   ├── PetOwnerDashboard.jsx
│   │   ├── VeterinarianDashboard.jsx
│   │   └── ShelterDashboard.jsx
│   ├── LandingPage.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ProductsPage.jsx
│   ├── CareHub.jsx
│   ├── AppointmentBooking.jsx
│   ├── FeedbackPage.jsx
│   ├── AboutContact.jsx
│   └── footer.jsx
├── image/
│   └── FurShield Logo Design.png
├── App.jsx                 # Main app component
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd furshield-pet-care-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 UI Components

The project includes a comprehensive set of reusable UI components:

### Button
```jsx
<Button variant="primary" size="lg" onClick={handleClick}>
  Click me
</Button>
```

### Card
```jsx
<Card hover padding="lg" shadow="xl">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

### Input
```jsx
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  icon={<Mail className="h-5 w-5" />}
/>
```

### Badge
```jsx
<Badge variant="success" size="md">
  Success
</Badge>
```

## 🔐 Authentication

The platform supports three user roles:
- **Pet Owner**: Manage pets and book appointments
- **Veterinarian**: Manage patients and appointments
- **Animal Shelter**: Manage adoptions and care

### Demo Accounts
- Pet Owner: `owner@furshield.com`
- Veterinarian: `vet@furshield.com`
- Animal Shelter: `shelter@furshield.com`

*Use any password for demo purposes*

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Key Features

### Health Management
- Digital health records
- Vaccination tracking
- Medication reminders
- Medical history storage

### Appointment System
- Real-time availability
- Automated reminders
- Calendar integration
- Multi-veterinarian support

### E-commerce
- Product catalog
- Shopping cart
- Order management
- Product reviews

### Knowledge Base
- Expert articles
- Video tutorials
- FAQ section
- Community support

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist/` folder to Netlify
3. Configure redirects for SPA routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Icons provided by [Lucide React](https://lucide.dev/)
- Images from [Pexels](https://www.pexels.com/)
- UI inspiration from modern pet care platforms
- Community feedback and suggestions

## 📞 Support

For support, email hello@furshield.com or join our community discussions.

---

**Made with ❤️ for pet lovers everywhere**
